export interface JourneySession {
  id: string;
  created_at: string;
  reading_mode: string | null;
  wcpm: number | null;
  wpm: number | null;
  accuracy_percent: number | null;
  words_read: number | null;
  duration_seconds: number | null;
}

// Video watching, battles, retries and minigames aren't timed passage assessments.
export function isTimedScreening(session: JourneySession): boolean {
  return session.reading_mode === 'screening' &&
    session.duration_seconds !== null && session.duration_seconds > 0 &&
    session.words_read !== null && session.words_read > 0 &&
    session.wcpm !== null && Number.isFinite(session.wcpm) && session.wcpm >= 0;
}

export function summarizeJourney(sessions: JourneySession[]) {
  const accuracies = sessions.filter(s => s.accuracy_percent !== null && Number.isFinite(s.accuracy_percent) && s.accuracy_percent >= 0 && s.accuracy_percent <= 100);
  const avgAccuracy = accuracies.length
    ? Math.round(accuracies.reduce((sum, s) => sum + (s.accuracy_percent ?? 0), 0) / accuracies.length)
    : null;
  const wordsPracticed = sessions.reduce((sum, s) => sum + Math.max(0, s.words_read ?? 0), 0);
  const latestScreening = sessions.find(isTimedScreening);
  return { avgAccuracy, wordsPracticed, screeningWcpm: latestScreening?.wcpm ?? null };
}

export function soundStatus(score: number | null) {
  if (score === null) return 'Not yet observed';
  if (score >= 85) return 'Mastered';
  if (score >= 70) return 'Practicing';
  return 'Needs help';
}
