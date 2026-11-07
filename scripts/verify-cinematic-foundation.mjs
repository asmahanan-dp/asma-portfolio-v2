import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const hash = (file) => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const locked = JSON.parse(fs.readFileSync('docs/checkpoints/phase-2-locked-before.json', 'utf8'));
for (const [file, expected] of Object.entries(locked)) assert.equal(hash(file), expected, `Locked file changed: ${file}`);
console.log(`PASS: all ${Object.keys(locked).length} locked files match their before-phase checksums.`);
const tracked = execFileSync('git', ['ls-tree', '-r', '--name-only', 'pre-redesign-backup'], { encoding: 'utf8' }).trim().split('\n');
const activeSources = tracked.filter((file) => file.startsWith('src/') || file.startsWith('public/'));
execFileSync('git', ['diff', '--exit-code', 'pre-redesign-backup', '--', ...activeSources], { stdio: 'pipe' });
console.log('PASS: every pre-existing source file and original asset is unchanged from the Git baseline.');
const css = fs.readFileSync('src/styles/cinematic/tokens.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
for (const rule of css.matchAll(/([^{}]+)\{/g)) {
  for (const selector of rule[1].trim().split(',')) assert.ok(selector.trim().startsWith('.portfolio--director'), `Unscoped CSS: ${selector}`);
}
console.log('PASS: all new CSS selectors are scoped under .portfolio--director.');
const manifest = JSON.parse(fs.readFileSync('public/media/cinematic/manifest.json', 'utf8'));
for (const item of manifest.derivatives) {
  const file = `public/media/cinematic/${item.file}`;
  assert.equal(hash(file), item.sha256, `Derivative mismatch: ${file}`);
  assert.equal(hash(item.original), item.originalSha256, `Original changed: ${item.original}`);
}
console.log(`PASS: ${manifest.derivatives.length} derivative hashes and their original inputs match the media manifest.`);
for (const file of ['src/Portfolio.tsx', 'src/RealmExperience.tsx', 'src/hooks/useHeroOpening.ts', 'src/entry.css', 'src/portfolio.css', 'src/realm.css']) {
  assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /intro-skip|ap-skip|SKIP OPENING|onSkip/, 'Phase 1 skip control returned');
}
console.log('PASS: Phase 1 skip-control removal remains intact.');
