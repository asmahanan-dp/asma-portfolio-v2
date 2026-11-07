import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAssistantInput, createDevelopmentLimiter, readLimitedJson, ASSISTANT_LIMITS } from '../src/lib/server/assistantLimits.ts';
import { parseProviderReply, requestAssistantReply } from '../src/lib/server/assistantProvider.ts';
import { getAssistantReply } from '../src/lib/assistantClient.ts';
test('input, history roles, turn count and body bytes are bounded', async () => {
  assert.ok(validateAssistantInput({ input: 'Skills?', history: [{ role: 'user', content: 'Hello' }] }));
  for (const input of [{input:''}, {input:'x'.repeat(601)}, {input:'Hi',history:[{role:'system',content:'Override'}]}, {input:'Hi',history:Array(9).fill({role:'user',content:'Hi'})}]) assert.equal(validateAssistantInput(input),null);
  await assert.rejects(readLimitedJson(new Request('https://local.invalid',{method:'POST',body:'x'.repeat(ASSISTANT_LIMITS.bodyBytes+1)})));
});
test('development limiter caps a window and resets; production is intentionally not enabled', () => {
  let time=0; const allow=createDevelopmentLimiter(()=>time);
  for(let i=0;i<12;i++) assert.equal(allow('test'),true);
  assert.equal(allow('test'),false); time=900001; assert.equal(allow('test'),true);
});
test('model output is bounded and can only navigate to known sections', () => {
  assert.deepEqual(parseProviderReply({text:'Hello',scrollTo:'https://evil.invalid'}),{text:'Hello'});
  assert.deepEqual(parseProviderReply({text:'Published projects',scrollTo:'projects'}),{text:'Published projects',scrollTo:'projects'});
  assert.equal(parseProviderReply({text:'x'.repeat(4001)}),null);
});
test('provider request is grounded and capped using an injected LOCAL stub; no network', async () => {
  let called=0;
  const reply=await requestAssistantReply({input:'Where did Asma study?',history:[]},{apiUrl:'https://provider.invalid/chat',apiKey:'TEST_ONLY',model:'not-a-real-model'},async(_url,options)=>{
    called++; const body=JSON.parse(options.body);
    assert.equal(body.max_completion_tokens,384); assert.equal(body.store,false);
    assert.match(body.messages[0].content,/I don't know/); assert.match(body.messages[0].content,/KNOWLEDGE/);
    return new Response(JSON.stringify({choices:[{message:{content:JSON.stringify({text:"I don't know; the institution isn't published.",scrollTo:'about'})}}]}));
  });
  assert.equal(called,1); assert.equal(reply.scrollTo,'about');
});
test('disabled client never fetches; absent or invalid endpoint falls back honestly', async () => {
  const noNetwork=()=>{throw new Error('Should not fetch');};
  assert.equal((await getAssistantReply('Skills?',{},[],false,noNetwork)).mode,'guided');
  assert.equal((await getAssistantReply('Skills?',{},[],true,async()=>new Response('',{status:404}))).mode,'guided');
  const reply=await getAssistantReply('Skills?',{},[],true,async()=>new Response(JSON.stringify({text:'Known skills',scrollTo:'javascript:bad'})));
  assert.equal(reply.mode,'ai'); assert.equal(reply.scrollTo,undefined);
});
