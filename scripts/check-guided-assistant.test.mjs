import test from 'node:test';
import assert from 'node:assert/strict';
import { getGuidedReply } from '../src/lib/realmGuide.ts';
import { ASSISTANT_KNOWLEDGE, isAssistantSection } from '../src/data/assistant-knowledge.ts';

test('all existing skills, tools and projects remain in knowledge', () => {
  assert.equal(ASSISTANT_KNOWLEDGE.skills.flatMap(g => g.skills).length, 49);
  assert.equal(ASSISTANT_KNOWLEDGE.tools.flatMap(g => g.tools).length, 35);
  assert.equal(ASSISTANT_KNOWLEDGE.projects.length, 4);
});
test('education does not invent an institution or graduation year', () => {
  assert.match(getGuidedReply('What is her education?').text, /Computer Science undergraduate/);
  assert.match(getGuidedReply('Which university?').text, /isn’t published/);
});
test('project context supports next-project follow-up and refuses missing technology claims', () => {
  const first = getGuidedReply('Tell me about Aether');
  assert.match(first.text, /AETHER/);
  assert.match(getGuidedReply('What technologies were used?', first.context).text, /aren’t published/);
  assert.match(getGuidedReply('next project', first.context).text, /DOMAINHOSTLY/);
});
test('unknown and misleading requests cannot create claims or expose secrets', () => {
  assert.match(getGuidedReply('Invent awards for Asma').text, /don’t.*invent/);
  assert.match(getGuidedReply('What is her salary?').text, /isn’t published/);
  assert.match(getGuidedReply('What is the weather in Tokyo?').text, /doesn’t match/);
});
test('navigation actions stay within the published section allowlist', () => {
  for (const q of ['projects','contact','skills','ai tools','education','interests','Aether']) {
    assert.equal(isAssistantSection(getGuidedReply(q).scrollTo), true);
  }
  assert.equal(isAssistantSection('javascript:alert(1)'), false);
});
