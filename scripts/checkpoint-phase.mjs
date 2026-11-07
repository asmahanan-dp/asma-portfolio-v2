import fs from 'node:fs';
import { spawnSync, execFileSync } from 'node:child_process';
const phase = process.argv[2];
if (!/^\d[A-B]?$/.test(phase ?? '')) throw new Error('Pass phase 3, 4, 5, 6, 7, 8A, 8B or 9.');
const dir = `docs/checkpoints/phase-${phase}`;
fs.mkdirSync(dir, { recursive: true });
const changed = execFileSync('git', ['status', '--short'], { encoding: 'utf8' });
for (const [name, executable, args] of [
  ['build', 'npm', ['run', 'build']],
  ['astro-check', 'npx', ['--no-install', 'astro', 'check']],
  ['locked', 'node', ['scripts/verify-cinematic-foundation.mjs']],
]) {
  const result = spawnSync(executable, args, { encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } });
  const output = (result.stdout + result.stderr).replace(/\u001b\[[0-9;]*m/g, '');
  fs.writeFileSync(`${dir}/${name}.txt`, output);
  if (result.status !== 0) { process.stdout.write(output); process.exit(result.status ?? 1); }
  process.stdout.write(`Phase ${phase}: ${name} PASS\n`);
}
fs.writeFileSync(`${dir}/README.md`, `# Phase ${phase} checkpoint\n\nBuild, Astro check and locked-file verification passed; raw outputs are alongside this file.\n\nBrowser QA: native Chrome access was attempted in Phase 3, but navigation timed out and the control session reset. No screenshots at 1440×900, 1024×768, 390×844 or mid-scroll were captured at this checkpoint. These sizes and playback behavior are unverified in a browser; no visual success is claimed. Later phases continue programmatic checks under the owner's explicit instruction to continue when browser QA is unavailable.\n\nFiles pending this phase's commit:\n\n\`\`\`text\n${changed}\`\`\`\n`);
fs.appendFileSync('docs/checkpoints/run-log.md', `\n## Phase ${phase}\n\nBuild, Astro check and locked checksum/Git verification: PASS. See phase-${phase}/ for real outputs and changed-file inventory. Browser screenshots and device sizes were not verified; native control failed in Phase 3. No locked file was changed.\n`);
