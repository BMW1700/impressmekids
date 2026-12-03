import { it } from 'node:test';
import assert from 'node:assert/strict';
import { readPresentationMode, nextPresentationMode, presentationMotionScale, shouldShowWordCue } from '../rpg/presentationPreference.ts';
it('classroom presentation is the default', () => assert.equal(readPresentationMode(), 'classroom'));
it('full effects and off remain available', () => {
  assert.equal(nextPresentationMode('classroom'), 'full');
  assert.equal(nextPresentationMode('full'), 'off');
  assert.equal(nextPresentationMode('off'), 'classroom');
});
it('off and reduced motion stop camera travel', () => {
  assert.equal(presentationMotionScale('off', false), 0);
  assert.equal(presentationMotionScale('full', true), 0);
  assert.equal(presentationMotionScale('classroom', false), 0.15);
});
it('word meaning cues show only once per word in a battle', () => {
  const seen = new Set<string>();
  assert.equal(shouldShowWordCue('Read', seen), true);
  assert.equal(shouldShowWordCue('read!', seen), false);
  assert.equal(shouldShowWordCue('eat', seen), true);
});
