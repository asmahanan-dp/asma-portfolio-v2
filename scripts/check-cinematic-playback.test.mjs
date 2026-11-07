import test from 'node:test';
import assert from 'node:assert/strict';
import { CinematicPlaybackController, selectMediaVariant } from '../src/lib/cinematicPlayback.ts';

const settle = async () => { await Promise.resolve(); await Promise.resolve(); await Promise.resolve(); };
function fakeVideo(play = () => Promise.resolve()) {
  return { playing: false, starts: 0, play() { this.starts++; this.playing = true; return play(); }, pause() { this.playing = false; } };
}
const visible = { eligible: true, active: true, ratio: 0.8 };

test('poster policy respects motion, data saving, small screens and known weak hardware', () => {
  const normal = { width: 1440, reducedMotion: false };
  assert.equal(selectMediaVariant(normal), 'desktop');
  assert.equal(selectMediaVariant({ ...normal, width: 390 }), 'mobile');
  for (const override of [{ reducedMotion: true }, { saveData: true }, { width: 320 }, { deviceMemory: 2 }, { hardwareConcurrency: 2 }]) {
    assert.equal(selectMediaVariant({ ...normal, ...override }), 'poster');
  }
});

test('one visible film wins and the previous film pauses', async () => {
  const controller = new CinematicPlaybackController();
  const a = fakeVideo(), b = fakeVideo();
  const first = controller.register(a), second = controller.register(b);
  first.update(visible);
  second.update({ ...visible, ratio: 1 });
  await settle();
  assert.equal(a.playing, false);
  assert.equal(b.playing, true);
  second.update({ ratio: 0 });
  await settle();
  assert.equal(a.playing, true);
  assert.equal(b.playing, false);
  first.release(); second.release();
});

test('priority only applies while the film is visible and eligible', async () => {
  const controller = new CinematicPlaybackController();
  const hero = fakeVideo(), project = fakeVideo();
  const a = controller.register(hero, { priority: 100 }), b = controller.register(project);
  a.update({ ...visible, ratio: 0.3 }); b.update({ ...visible, ratio: 1 });
  await settle(); assert.equal(hero.playing, true); assert.equal(project.playing, false);
  a.update({ eligible: false });
  await settle(); assert.equal(hero.playing, false); assert.equal(project.playing, true);
  a.release(); b.release();
});

test('hidden tab/calm suspension pauses everything and last release cleans listeners', async () => {
  let suspend; let cleanups = 0;
  const controller = new CinematicPlaybackController((notify) => { suspend = notify; return () => cleanups++; });
  const video = fakeVideo(); const handle = controller.register(video);
  handle.update(visible); await settle();
  suspend(true); assert.equal(video.playing, false);
  suspend(false); await settle(); assert.equal(video.playing, true);
  handle.release(); handle.release();
  assert.equal(video.playing, false); assert.equal(cleanups, 1);
});

test('an old play promise cannot revive an out-of-view or released film', async () => {
  let resolve;
  const delayed = fakeVideo(() => new Promise((done) => { resolve = done; }));
  const other = fakeVideo(); const controller = new CinematicPlaybackController();
  const a = controller.register(delayed), b = controller.register(other);
  a.update(visible); b.update({ ...visible, ratio: 1 });
  a.release(); resolve(); await settle();
  assert.equal(delayed.playing, false); assert.equal(other.playing, true);
  b.release();
});

test('autoplay failure falls back to another film and supports explicit retry', async () => {
  let reject = true; let errors = 0;
  const a = fakeVideo(() => reject ? Promise.reject(new Error('Autoplay blocked')) : Promise.resolve());
  const b = fakeVideo(); const controller = new CinematicPlaybackController();
  const first = controller.register(a, { priority: 100, onError: () => errors++ });
  const second = controller.register(b);
  first.update(visible); second.update(visible); await settle();
  assert.equal(errors, 1); assert.equal(a.playing, false); assert.equal(b.playing, true);
  reject = false; first.retry(); await settle();
  assert.equal(a.playing, true); assert.equal(b.playing, false);
  first.release(); second.release();
});

test('the stale promise of an earlier attempt cannot pause the current attempt of the same film', async () => {
  const resolves = [];
  const a = fakeVideo(() => new Promise((done) => resolves.push(done)));
  const controller = new CinematicPlaybackController(); const handle = controller.register(a);
  handle.update(visible); handle.update({ eligible: false }); handle.update(visible);
  resolves[0](); await settle(); assert.equal(a.playing, true);
  resolves[1](); await settle(); assert.equal(a.playing, true);
  handle.release();
});
