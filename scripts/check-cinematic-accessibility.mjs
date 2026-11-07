import fs from 'node:fs';
import assert from 'node:assert/strict';
import { ASSISTANT_SECTIONS } from '../src/data/assistant-knowledge.ts';
const source=fs.readdirSync('src/components/portfolio').filter(file=>file.endsWith('.tsx')).map(file=>fs.readFileSync(`src/components/portfolio/${file}`,'utf8')).join('\n');
for(const id of ASSISTANT_SECTIONS) assert.ok(source.includes(`id="${id}"`) || (id==='home' && source.includes('id="home"')),`Missing ${id}`);
assert.equal((source.match(/<h1\b/g)||[]).length,1,'One post-intro primary heading');
assert.ok(source.includes('aria-modal="true"'));assert.ok(source.includes('aria-live="polite"'));
const lum=hex=>{const c=hex.match(/[a-f\d]{2}/gi).map(value=>parseInt(value,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
const pairs=[['primary','#f0f1f8','#040611'],['muted','#b0b9d2','#0a1026'],['accent','#b4bfff','#0a1026'],['action','#080e23','#b4bfff'],['assistant','#e2ecff','#13233c'],['film caption','#e0e5ff','#080d20']];
for(const [name,fg,bg]of pairs){const [a,b]=[lum(fg),lum(bg)].sort((a,b)=>b-a);const contrast=(a+.05)/(b+.05);assert.ok(contrast>=4.5);console.log(`PASS: ${name} token contrast ${contrast.toFixed(2)}:1`);}
console.log('PASS: seven navigation IDs, one portfolio h1, modal/live-region source checks. These are static checks, not a full accessibility audit or video-frame contrast test.');
