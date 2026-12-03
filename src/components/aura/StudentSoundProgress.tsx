import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { COMMON_PHONEMES } from '@/lib/phonemeInventory';
import { ipaToEnglish } from '@/lib/phonemeDisplayUtils';
import { soundStatus } from '@/lib/readingJourneySummary';
import { Button } from '@/components/ui/button';

export function StudentSoundProgress({ studentId, gradeMode = 'k5' }: { studentId: string; gradeMode?: string }) {
  const { data: scores, isLoading, isError, refetch } = useQuery({
    queryKey: ['student-sound-progress', studentId, gradeMode],
    enabled: !!studentId,
    queryFn: async () => {
      const totals: Record<string, { sum: number; count: number }> = {};
      // Read every authorized observation in pages, rather than silently truncating at 1,000.
      for (let offset = 0; ; offset += 500) {
        const { data, error } = await supabase.from('reading_sessions')
          .select('id, phoneme_accuracy').eq('student_id', studentId).eq('grade_mode', gradeMode)
          .not('phoneme_accuracy', 'is', null).order('id').range(offset, offset + 499);
        if (error) throw error;
        for (const session of data ?? []) {
          const accuracy = session.phoneme_accuracy;
          if (!accuracy || typeof accuracy !== 'object' || Array.isArray(accuracy)) continue;
          for (const [sound, value] of Object.entries(accuracy)) {
            if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100) continue;
            const total = totals[sound] ?? { sum: 0, count: 0 };
            total.sum += value; total.count += 1; totals[sound] = total;
          }
        }
        if (!data || data.length < 500) break;
      }
      return Object.fromEntries(Object.entries(totals).map(([sound, total]) => [sound, Math.round(total.sum / total.count)]));
    },
  });
  if (isLoading) return <p role="status">Loading sound progress…</p>;
  if (isError) return <div role="alert">Sound progress couldn't be loaded. <Button variant="outline" onClick={() => refetch()}>Try again</Button></div>;
  const hasObservations = scores && Object.keys(scores).length > 0;
  return <section aria-label="Individual phoneme heatmap" className="space-y-4">
    <h3 className="text-lg font-semibold">Sounds Heatmap</h3>
    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
      <span>Mastered · 85%+</span><span>Practicing · 70–84%</span><span>Needs help · below 70%</span><span>Not yet observed</span>
    </div>
    {!hasObservations && <p className="text-muted-foreground">Not enough sound observations yet. Reading practice will fill in this chart.</p>}
    <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2">
      {COMMON_PHONEMES.map(phoneme => {
        const score = scores?.[phoneme.symbol] ?? null;
        const status = soundStatus(score);
        return <div key={phoneme.symbol} title={`${phoneme.example}: ${status}${score === null ? '' : ` (${score}%)`}`} className={`rounded-md border p-2 text-center ${score === null ? 'bg-muted text-muted-foreground' : score >= 85 ? 'sound-mastered' : score >= 70 ? 'sound-practicing' : 'sound-needs-help'}`}>
          <div className="text-lg font-semibold">{ipaToEnglish(phoneme.symbol)}</div>
          <div className="text-xs">{phoneme.example}</div>
          <div className="text-xs mt-1">{score === null ? '—' : `${score}%`}</div>
          <div className="text-[10px] leading-tight mt-1">{status}</div>
        </div>;
      })}
    </div>
    <p className="text-xs text-muted-foreground">Estimates from speech-assisted reading practice, not a pronunciation diagnosis. Unobserved sounds are not scored as errors.</p>
  </section>;
}
