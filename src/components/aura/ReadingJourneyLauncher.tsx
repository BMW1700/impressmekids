import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FullReadingStatsModal } from '@/components/aura/game/rpg/FullReadingStatsModal';

export function ReadingJourneyLauncher({ studentId, studentName, gradeMode }: { studentId: string; studentName: string; gradeMode?: string }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('k5');
  return <div className="flex flex-wrap items-center gap-2">
    {!gradeMode && <Select value={mode} onValueChange={setMode}><SelectTrigger aria-label="Reading journey mode" className="w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="k5">Classic</SelectItem><SelectItem value="6to12">Agent</SelectItem></SelectContent></Select>}
    <Button variant="outline" onClick={() => setOpen(true)}><BookOpen className="h-4 w-4 mr-2" />Reading Journey</Button>
    <FullReadingStatsModal isOpen={open} onClose={() => setOpen(false)} studentId={studentId} studentName={studentName} gradeMode={gradeMode ?? mode} />
  </div>;
}
