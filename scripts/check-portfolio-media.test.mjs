import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { HERO_MEDIA, FINAL_HERO, PROJECT_FILMS } from '../src/data/cinematicMedia.ts';

const read = file => fs.readFileSync(file, 'utf8');
test('active media registry has no intro fallback, even when independent hero footage is missing', () => {
  assert.equal(FINAL_HERO.original, '/media/cinematic/incoming/hero-source.mp4');
  for (const media of [HERO_MEDIA, ...PROJECT_FILMS].filter(Boolean)) {
    assert.doesNotMatch(JSON.stringify(media), /asma-walk|asma-cinematic|hero-prototype|eternal-realm/);
  }
  assert.doesNotMatch(read('src/data/cinematicMedia.ts'), /asma-walk|asma-cinematic|hero-prototype/);
});
test('About and Personal cannot render portrait copies or a creative-film passage', () => {
  for (const file of ['AboutSection.tsx','PersonalSection.tsx']) {
    const source = read(`src/components/portfolio/${file}`);
    assert.doesNotMatch(source, /PORTRAIT|portrait|asma-personal|CinematicVideo|CREATIVE FILM/);
    assert.match(source, /ArchitecturalAtmosphere/);
  }
  assert.match(read('src/components/portfolio/HeroSection.tsx'), /src=\{PORTRAIT_MEDIA.src\}/);
  assert.match(read('src/components/portfolio/ContactSection.tsx'), /src=\{PORTRAIT_SRC\}/);
  assert.match(read('src/components/portfolio/DisciplineExplorer.tsx'), /src=\{PROJECT_FILMS\[active\].poster\}/);
});
test('isolated compiled portfolio graph contains no intro media/audio or removed portrait crop', async () => {
  // Build in memory from Portfolio, deliberately excluding the locked intro entry.
  const result = await build({configFile:false,plugins:[react()],logLevel:'silent',build:{write:false,minify:false,lib:{entry:path.resolve('src/Portfolio.tsx'),formats:['es'],fileName:'portfolio-media-audit'},rolldownOptions:{external:['react','react/jsx-runtime','react-dom','gsap','gsap/ScrollTrigger','lenis']}}});
  const results = Array.isArray(result) ? result : [result];
  const code = results.flatMap(result=>result.output).map(item=>item.type==='chunk'?item.code:typeof item.source==='string'?item.source:'').join('\n');
  assert.doesNotMatch(code,/asma-walk|asma-cinematic|hero-prototype|eternal-realm|asma-personal/);
  // Unminified builds keep the template literal, so only the fixed prefix is contiguous.
  assert.match(code,/\/projects\//);
  assert.match(code,/redeyes/);
});
test('portfolio player stays muted, and intro cleanup remains present in locked source', () => {
  const player=read('src/components/portfolio/CinematicVideo.tsx');
  assert.match(player,/video.muted = true/); assert.match(player,/muted loop playsInline/);
  const root=read('src/Portfolio.tsx'); assert.doesNotMatch(root,/RealmAmbience|CinematicIntro|<audio/);
  const intro=read('src/components/CinematicIntro.tsx');
  for (const cleanup of ['timeline?.kill()', 'firstVideo.pause()', 'secondVideo.pause()', 'audio?.pause()', 'cancelAnimationFrame(raf)']) assert.ok(intro.includes(cleanup));
  // Static evidence only; this does not claim browser timer instrumentation.
  assert.match(read('src/RealmExperience.tsx'),/!introFinished &&/);
});
