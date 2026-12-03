import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { summarizeJourney } from '@/lib/readingJourneySummary';

export function useReadingJourney(studentId: string, gradeMode = 'k5', enabled = true) {
  return useQuery({
    queryKey: ['reading-journey', studentId, gradeMode],
    enabled: !!studentId && enabled,
    staleTime: 60000,
    queryFn: async () => {
      const [sessionsResult, statsResult, screeningResult] = await Promise.all([
        supabase.from('reading_sessions')
          .select('id, created_at, reading_mode, wcpm, wpm, accuracy_percent, words_read, duration_seconds')
          .eq('student_id', studentId).eq('grade_mode', gradeMode)
          .order('created_at', { ascending: false }).limit(20),
        supabase.from('student_reading_stats')
          .select('total_sessions, total_words_read, current_streak_days')
          .eq('student_id', studentId).eq('grade_mode', gradeMode).maybeSingle(),
        supabase.from('reading_sessions')
          .select('id, created_at, reading_mode, wcpm, wpm, accuracy_percent, words_read, duration_seconds')
          .eq('student_id', studentId).eq('grade_mode', gradeMode).eq('reading_mode', 'screening')
          .gt('duration_seconds', 0).gt('words_read', 0).gte('wcpm', 0)
          .order('created_at', { ascending: false }).limit(1),
      ]);
      if (sessionsResult.error) throw sessionsResult.error;
      if (statsResult.error) throw statsResult.error;
      if (screeningResult.error) throw screeningResult.error;
      const sessions = sessionsResult.data ?? [];
      return {
        ...summarizeJourney(sessions),
        screeningWcpm: summarizeJourney(screeningResult.data ?? []).screeningWcpm,
        sessions,
        totalSessions: statsResult.data?.total_sessions ?? sessions.length,
        totalWords: statsResult.data?.total_words_read ?? summarizeJourney(sessions).wordsPracticed,
        streak: statsResult.data?.current_streak_days ?? 0,
      };
    },
  });
}
