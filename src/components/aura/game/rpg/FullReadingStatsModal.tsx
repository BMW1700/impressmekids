import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { BookOpen, Clock, Star, Swords, Volume2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useReadingJourney } from '@/hooks/useReadingJourney';
import { StudentSoundProgress } from '@/components/aura/StudentSoundProgress';
import { isTimedScreening } from '@/lib/readingJourneySummary';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface FullReadingStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentId: string;
  studentName?: string;
  gradeMode?: string;
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-md border bg-muted/40 p-3 text-center min-w-0">
    <p className="text-2xl font-semibold break-words">{value}</p>
    <p className="text-xs text-muted-foreground mt-1">{label}</p>
  </div>;
}

export const FullReadingStatsModal = ({ isOpen, onClose, studentId, studentName = 'Reader', gradeMode = 'k5' }: FullReadingStatsModalProps) => {
  const [activeTab, setActiveTab] = useState('overview');
  const { data: stats, isLoading, isError, refetch } = useReadingJourney(studentId, gradeMode, isOpen);
  const { data: campaign, isError: campaignError } = useQuery({
    queryKey: ['campaign-progress-modal', studentId, gradeMode],
    enabled: !!studentId && isOpen,
    queryFn: async () => {
      const { data, error } = await supabase.from('campaign_progress')
        .select('total_gold, total_xp_earned, grog_battles_won, books_rescued, current_world, longest_streak, login_streak, total_achievements')
        .eq('student_id', studentId).eq('grade_mode', gradeMode).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const chart = [...(stats?.sessions ?? [])].reverse()
    .filter(session => session.accuracy_percent !== null)
    .map((session, i) => ({ session: i + 1, accuracy: session.accuracy_percent }));

  return <Dialog open={isOpen} onOpenChange={open => {
    if (!open) onClose();
  }}>
    <DialogContent onClick={event => event.stopPropagation()}
      className="reading-journey-dialog flex flex-col gap-4 w-[calc(100%-2rem)] max-w-4xl h-[min(90dvh,48rem)] min-h-0 overflow-hidden rounded-lg p-4 sm:p-6">
      <header className="shrink-0 pr-8">
        <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl"><BookOpen className="h-5 w-5 shrink-0 text-primary" />{studentName}'s Reading Journey</DialogTitle>
        <DialogDescription className="mt-1">{gradeMode === '6to12' ? 'Agent' : 'Classic'} · Reading practice progress</DialogDescription>
      </header>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col flex-1 min-h-0">
        <TabsList className="grid grid-cols-4 shrink-0 mb-4 h-auto">
          <TabsTrigger value="overview" className="text-xs sm:text-sm gap-1 px-1"><Star className="hidden sm:block h-4 w-4" />Overview</TabsTrigger>
          <TabsTrigger value="sounds" className="text-xs sm:text-sm gap-1 px-1"><Volume2 className="hidden sm:block h-4 w-4" />Sounds</TabsTrigger>
          <TabsTrigger value="history" className="text-xs sm:text-sm gap-1 px-1"><Clock className="hidden sm:block h-4 w-4" />History</TabsTrigger>
          <TabsTrigger value="rpg" className="text-xs sm:text-sm gap-1 px-1"><Swords className="hidden sm:block h-4 w-4" />Quest</TabsTrigger>
        </TabsList>
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1">
          <TabsContent value="overview" className="mt-0 space-y-5">
            {isLoading ? <p role="status">Loading reading progress…</p> : isError ? <p role="alert">Reading progress couldn't be loaded. <Button variant="outline" onClick={() => refetch()}>Try again</Button></p> : <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Metric label="Practice accuracy · latest 20 sessions" value={stats?.avgAccuracy == null ? '—' : `${stats.avgAccuracy}%`} />
                <Metric label="Words read" value={stats?.totalWords.toLocaleString() ?? 0} />
                <Metric label="Practice sessions" value={stats?.totalSessions ?? 0} />
                <Metric label="Reading streak · days" value={stats?.streak ?? 0} />
              </div>
              <section className="border-t pt-4 space-y-2">
                <h3 className="font-semibold">Timed reading screening</h3>
                <p>{stats?.screeningWcpm == null ? 'No timed reading screening yet.' : `${stats.screeningWcpm} correct words per minute · latest screening`}</p>
                <p className="text-xs text-muted-foreground">Video watching and battle time are not used to assign a reading grade. Practice accuracy is speech-assisted, not a standardized assessment.</p>
              </section>
              {chart.length > 1 && <section className="space-y-3 border-t pt-4">
                <h3 className="font-semibold">Practice accuracy over time</h3>
                <div className="h-56 w-full min-w-0" aria-label="Accuracy across recent reading sessions">
                  <ResponsiveContainer width="100%" height="100%"><LineChart data={chart} margin={{ left: 0, right: 16, top: 8, bottom: 8 }}>
                    <XAxis dataKey="session" stroke="var(--journey-chart-muted)" /><YAxis domain={[0, 100]} unit="%" width={60} stroke="var(--journey-chart-muted)" />
                    <Tooltip /><Line type="monotone" dataKey="accuracy" name="Accuracy (%)" stroke="var(--journey-chart-line)" strokeWidth={2} isAnimationActive={false} />
                  </LineChart></ResponsiveContainer>
                </div>
              </section>}
            </>}
          </TabsContent>
          <TabsContent value="sounds" className="mt-0"><StudentSoundProgress studentId={studentId} gradeMode={gradeMode} /></TabsContent>
          <TabsContent value="history" className="mt-0 space-y-3">
            <h3 className="font-semibold">Recent reading sessions</h3>
            {isError ? <p role="alert">History couldn't be loaded.</p> : isLoading ? <p role="status">Loading history…</p> : stats?.sessions.length ? stats.sessions.map(session => <div key={session.id} className="border-b py-3 flex flex-wrap justify-between gap-2">
              <div><p className="font-medium">{session.reading_mode === 'prek' ? 'Benny video practice' : session.reading_mode === 'screening' ? 'Timed screening' : (session.reading_mode ?? 'Reading practice').replace(/_/g, ' ')}</p><p className="text-xs text-muted-foreground">{new Date(session.created_at).toLocaleDateString()}</p></div>
              <div className="text-sm text-right"><p>{session.words_read ?? 0} words · {session.accuracy_percent == null ? '—' : `${Math.round(session.accuracy_percent)}%`} accuracy</p>{isTimedScreening(session) && <p>{session.wcpm} WCPM</p>}</div>
            </div>) : <p className="text-muted-foreground">No reading sessions yet.</p>}
          </TabsContent>
          <TabsContent value="rpg" className="mt-0 space-y-5">
            <h3 className="font-semibold">Quest progress</h3>
            {campaignError ? <p role="alert">Quest progress couldn't be loaded.</p> : <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3"><Metric label="Gold" value={campaign?.total_gold ?? 0} /><Metric label="XP earned" value={campaign?.total_xp_earned ?? 0} /><Metric label="Battles won" value={campaign?.grog_battles_won ?? 0} /><Metric label="Books rescued" value={campaign?.books_rescued ?? 0} /></div>
              <dl className="grid grid-cols-2 gap-3 text-sm"><dt>Current world</dt><dd>{campaign?.current_world ?? 0}</dd><dt>Longest word streak</dt><dd>{campaign?.longest_streak ?? 0}</dd><dt>Login streak</dt><dd>{campaign?.login_streak ?? 0} days</dd><dt>Achievements</dt><dd>{campaign?.total_achievements ?? 0}</dd></dl>
              <p className="text-xs text-muted-foreground">Quest rewards measure engagement, not reading proficiency.</p>
            </>}
          </TabsContent>
        </div>
      </Tabs>
    </DialogContent>
  </Dialog>;
};
