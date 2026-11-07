import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

// Only supplied assets are adopted. Never create a portrait cutout or overwrite an original.
const root = path.resolve('public/media/cinematic');
const source = 'public/media/cinematic/incoming/hero-source.mp4';
const cutout = 'public/media/cinematic/asma-cutout.png';
const dry = process.argv.includes('--dry-run');
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const mediaPath = 'src/data/cinematicMedia.ts';
const manifestPath = path.join(root, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
let media = fs.readFileSync(mediaPath, 'utf8');
function run(args) {
  const result = spawnSync(ffmpeg, args, {encoding:'utf8'});
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr);
  return result.stdout + result.stderr;
}
function encode(file, args, width, height) {
  const output = path.join(root, file);
  if (!output.startsWith(root + path.sep) || output === path.resolve(source)) throw new Error('Unsafe derivative output');
  const command = ['-hide_banner','-loglevel','error','-y',...args,output];
  process.stdout.write(`${JSON.stringify(ffmpeg)} ${command.map(arg => `'${arg.replaceAll("'", "'\\''")}'`).join(' ')}\n`);
  if (dry) return;
  run(command);
  const record = {file, original:source, originalSha256:hash(source), bytes:fs.statSync(output).size, sha256:hash(output), width,height,status:'final-environment'};
  manifest.derivatives = manifest.derivatives.filter(item => item.file !== file); manifest.derivatives.push(record);
  manifest.commands.push({executable:ffmpeg,args:command});
}
if (fs.existsSync(source)) {
  // Probe via native FFmpeg. No Python, downloads or new dependencies.
  const probe = spawnSync(ffmpeg,['-hide_banner','-i',source],{encoding:'utf8'});
  if (probe.error) throw probe.error;
  const dimensions = probe.stderr.match(/Video:.*?\b(\d{2,5})x(\d{2,5})\b/);
  if (!dimensions) throw new Error('Cannot read supplied hero dimensions');
  const sourceWidth = Number(dimensions[1]), sourceHeight = Number(dimensions[2]);
  if (sourceWidth < sourceHeight) throw new Error('Supply landscape final footage; CSS atmosphere remains active.');
  const width = Math.floor(Math.min(1920,sourceWidth)/2)*2;
  const height = Math.floor(width*9/16/2)*2;
  for (const [stem,w,h] of [['hero-desktop',width,height],['hero-mobile',404,720]]) {
    const filter = `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},fps=24`;
    for (const format of ['mp4','webm']) {
      const codec = format === 'mp4' ? ['-c:v','libx264','-crf','28','-preset','slow','-pix_fmt','yuv420p','-an','-movflags','+faststart'] : ['-c:v','libvpx-vp9','-crf','36','-b:v','0','-cpu-used','4','-row-mt','1','-pix_fmt','yuv420p','-an'];
      encode(`${stem}.${format}`,['-i',source,'-t','10','-vf',filter,...codec],w,h);
    }
    encode(stem === 'hero-desktop' ? 'hero-poster.webp' : 'hero-mobile-poster.webp',['-ss','1','-i',source,'-vf',filter.replace(',fps=24',''),'-frames:v','1','-c:v','libwebp','-quality','82'],w,h);
  }
  if (!dry) media=media.replace('export const HERO_MEDIA: CinematicMedia | null = null;', 'export const HERO_MEDIA: CinematicMedia | null = FINAL_HERO;');
} else process.stdout.write(`PENDING: ${source} — CSS atmosphere remains active.\n`);
if (fs.existsSync(cutout)) {
  const analysis=run(['-hide_banner','-i',cutout,'-vf','alphaextract,signalstats,metadata=print','-frames:v','1','-f','null','-']);
  const alphaMin=analysis.match(/lavfi.signalstats.YMIN=(\d+)/);
  if (!alphaMin || Number(alphaMin[1]) >= 255) throw new Error('Supplied portrait has no transparent pixels; original photograph remains active.');
  if (!dry) {
    media=media.replace('export const PORTRAIT_MEDIA = ORIGINAL_PORTRAIT;', 'export const PORTRAIT_MEDIA = CUTOUT_PORTRAIT;');
    manifest.derivatives=manifest.derivatives.filter(item=>item.file!=='asma-cutout.png');
    manifest.derivatives.push({file:'asma-cutout.png',original:cutout,originalSha256:hash(cutout),bytes:fs.statSync(cutout).size,sha256:hash(cutout),status:'owner-supplied-transparent-portrait'});
  }
  process.stdout.write('Supplied cutout has transparency; no processing or generation performed.\n');
} else process.stdout.write(`PENDING: ${cutout} — honest original photograph remains active.\n`);
if (!dry) { fs.writeFileSync(mediaPath,media); fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\n'); }
