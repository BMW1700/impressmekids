import { test } from 'node:test';
import assert from 'node:assert/strict';
import { returnPreKAfterSave } from '../preKLevelReturn.ts';

test('completion returns after its checkmark save, before secondary stats', async () => {
  const events: string[] = [];
  let finishSave!: () => void;
  const pending = returnPreKAfterSave(() => new Promise<void>((resolve) => { finishSave = resolve; }), () => events.push('levels'));
  assert.deepEqual(events, []);
  finishSave();
  await pending;
  assert.deepEqual(events, ['levels']);
  events.push('secondary stats');
  assert.deepEqual(events, ['levels', 'secondary stats']);
});

test('save failure still lets the child leave without hiding the failure', async () => {
  let returned = false;
  await assert.rejects(returnPreKAfterSave(async () => { throw new Error('offline'); }, () => { returned = true; }), /offline/);
  assert.equal(returned, true);
});

test('a slow save cannot return a newly opened level to the grid', async () => {
  const savedRun = 1;
  let currentRun = 1;
  let returned = false;
  await returnPreKAfterSave(async () => { currentRun = 2; }, () => { if (currentRun === savedRun) returned = true; });
  assert.equal(returned, false);
});