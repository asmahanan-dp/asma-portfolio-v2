import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const hash = (file) => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const locked = JSON.parse(fs.readFileSync('docs/checkpoints/locked-current.json', 'utf8'));
for (const [file, expected] of Object.entries(locked)) assert.equal(hash(file), expected, `Locked file changed: ${file}`);
execFileSync('git', ['diff', '--exit-code', '17f56cd', '--', ...Object.keys(locked)], { stdio: 'pipe' });
console.log(`PASS: ${Object.keys(locked).length} locked files match approved Phase 2.5 checksums and Git diff against 17f56cd is empty.`);
const originals = execFileSync('git', ['ls-tree', '-r', '--name-only', 'pre-redesign-backup', 'public'], { encoding: 'utf8' }).trim().split('\n');
execFileSync('git', ['diff', '--exit-code', 'pre-redesign-backup', '--', ...originals], { stdio: 'pipe' });
console.log('PASS: all original public assets remain unchanged.');
for (const file of ['src/cinema-hero.css', ...fs.readdirSync('src/styles/cinematic').filter(f => f.endsWith('.css')).map(f => `src/styles/cinematic/${f}`)]) {
  const css = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const rule of css.matchAll(/([^{}]+)\{/g)) {
    if (rule[1].trim().startsWith('@')) continue;
    for (const selector of rule[1].trim().split(',')) assert.ok(selector.trim().startsWith('.portfolio--director'), `Unscoped CSS in ${file}: ${selector}`);
  }
}
console.log('PASS: all new cinematic CSS is scoped under .portfolio--director.');
const manifest = JSON.parse(fs.readFileSync('public/media/cinematic/manifest.json', 'utf8'));
for (const item of manifest.derivatives) {
  assert.equal(hash(`public/media/cinematic/${item.file}`), item.sha256, `Derivative mismatch: ${item.file}`);
  assert.equal(hash(item.original), item.originalSha256, `Original changed: ${item.original}`);
}
console.log(`PASS: ${manifest.derivatives.length} prepared derivative hashes and their originals match.`);
for (const file of ['src/Portfolio.tsx', 'src/RealmExperience.tsx', 'src/hooks/useHeroOpening.ts']) assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /intro-skip|ap-skip|SKIP OPENING|onSkip/);
console.log('PASS: Phase 1 skip-control removal remains intact.');
