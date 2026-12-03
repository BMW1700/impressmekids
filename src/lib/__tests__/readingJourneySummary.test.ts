import { it } from 'node:test';
import assert from 'node:assert/strict';
import { isTimedScreening, summarizeJourney, soundStatus, type JourneySession } from '../readingJourneySummary.ts';
const session: JourneySession = { id: '1', created_at: '2026-12-03', reading_mode: 'screening', words_read: 3, duration_seconds: 125, wcpm: 1, wpm: 2, accuracy_percent: 100 };
it('video time never assigns a timed reading rate', () => {
  const video = { ...session, reading_mode: 'prek' };
  assert.equal(isTimedScreening(video), false);
  assert.equal(summarizeJourney([video]).screeningWcpm, null);
});
it('battle time never assigns a timed reading rate', () => {
  assert.equal(summarizeJourney([{ ...session, reading_mode: 'rpg_battle' }]).screeningWcpm, null);
});
it('preserves a measured zero correct-word rate instead of substituting WPM', () => {
  assert.equal(summarizeJourney([{ ...session, wcpm: 0, wpm: 20 }]).screeningWcpm, 0);
});
it('both reports share practice accuracy and word volume without claiming mastery', () => {
  assert.deepEqual(summarizeJourney([session, { ...session, accuracy_percent: 96 }]), { avgAccuracy: 98, wordsPracticed: 6, screeningWcpm: 1 });
});
it('unobserved sound is not an error and mastery uses the existing 85 percent threshold', () => {
  assert.equal(soundStatus(null), 'Not yet observed');
  assert.equal(soundStatus(85), 'Mastered');
  assert.equal(soundStatus(84), 'Practicing');
  assert.equal(soundStatus(69), 'Needs help');
});
