import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

// Run from the project root. Originals are inputs only; all outputs are confined here.
const outputRoot = resolve('public/media/cinematic');
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
const version = spawnSync(ffmpeg, ['-version'], { encoding: 'utf8' });
if (version.error || version.status !== 0) throw new Error('Set FFMPEG_PATH to your installed FFmpeg binary.');
mkdirSync(resolve(outputRoot, 'projects'), { recursive: true });
const commands = [];
const derivatives = [];
const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
function encode(input, name, args, details) {
  const output = resolve(outputRoot, name);
  if (!output.startsWith(outputRoot + sep)) throw new Error('Output outside derivative folder refused.');
  const command = ['-hide_banner', '-loglevel', 'error', '-y', ...args, output];
  const result = spawnSync(ffmpeg, command, { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr || result.error?.message || 'FFmpeg failed');
  commands.push({ executable: ffmpeg, args: command });
  derivatives.push({ file: name, original: input, originalSha256: sha256(input), bytes: statSync(output).size, sha256: sha256(output), ...details });
  process.stdout.write(`Prepared ${name} (${(statSync(output).size / 1e6).toFixed(2)} MB)\n`);
}
const films = [
  ['public/videos/asma-walk.mp4', 'hero-prototype-desktop', 'scale=1280:720,fps=24', 1280, 720, 'temporary-prototype'],
  ['public/videos/asma-walk.mp4', 'hero-prototype-mobile', 'crop=404:720:(iw-404)/2:0,fps=24', 404, 720, 'temporary-prototype'],
  ['public/videos/redeyes-menspot.mp4', 'projects/redeyes', 'scale=1280:720,fps=24', 1280, 720, 'existing-promotional'],
  ['public/videos/aether.mp4', 'projects/aether', 'scale=1280:720,fps=24', 1280, 720, 'existing-promotional'],
  ['public/videos/domainhostly.mp4', 'projects/domainhostly', 'scale=1280:720,fps=24', 1280, 720, 'existing-promotional'],
  ['public/videos/sentriva-fieldguard.mp4', 'projects/sentriva', 'scale=1280:720,fps=24', 1280, 720, 'existing-promotional'],
];
for (const [input, stem, filter, width, height, status] of films) {
  const details = { width, height, status };
  encode(input, `${stem}.mp4`, ['-i', input, '-vf', filter, '-c:v', 'libx264', '-crf', '28', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart'], details);
  encode(input, `${stem}.webm`, ['-i', input, '-vf', filter, '-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-cpu-used', '4', '-row-mt', '1', '-pix_fmt', 'yuv420p', '-an'], details);
  const poster = stem === 'hero-prototype-desktop' ? 'hero-prototype-poster.webp' : `${stem}-poster.webp`;
  encode(input, poster, ['-ss', '1', '-i', input, '-vf', filter.replace(',fps=24', ''), '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82'], details);
}
writeFileSync(resolve(outputRoot, 'manifest.json'), JSON.stringify({ ffmpeg: version.stdout.split('\n')[0], note: 'Hero footage is a temporary prototype, not the final V-HERO. Originals unchanged. No audio in derivatives.', derivatives, commands }, null, 2) + '\n');
