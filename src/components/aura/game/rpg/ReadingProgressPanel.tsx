import { useState } from "react";
import { motion } from "framer-motion";
import { useReadingJourney } from "@/hooks/useReadingJourney";

import { BookOpen, TrendingUp, Star, Target, Zap, Award, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { FullReadingStatsModal } from "./FullReadingStatsModal";


interface ReadingProgressPanelProps {
  studentId: string;
  studentName?: string;
  gradeMode?: string;
  layout?: 'vertical' | 'horizontal';
}

export const ReadingProgressPanel = ({ studentId, studentName = "Reader", gradeMode, layout = 'vertical' }: ReadingProgressPanelProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: journey, isLoading } = useReadingJourney(studentId, gradeMode);
  const stats = journey ? {
    ...journey,
    avgWpm: journey.screeningWcpm,
    avgAccuracy: journey.avgAccuracy,
    wpmTrend: 0,
    wordsMastered: journey.wordsPracticed,
  } : null;

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gradient-to-br from-purple-900/80 to-indigo-900/80 rounded-xl p-4 border border-purple-500/30 backdrop-blur-sm"
      >
        <Skeleton className="h-4 w-32 mb-3 bg-purple-700/50" />
        <Skeleton className="h-20 w-full bg-purple-700/50" />
      </motion.div>
    );
  }

  if (!stats) return null;

  if (layout === 'horizontal') {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-purple-900/85 to-indigo-900/85 rounded-2xl p-4 border border-purple-500/30 backdrop-blur-sm w-full"
        >
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="h-5 w-5 text-purple-300" />
            <h3 className="text-sm font-bold text-white">My Reading Journey</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 items-stretch">
            <div className="md:col-span-2 bg-purple-800/50 rounded-lg p-3 flex flex-col justify-center">
              <span className="text-sm font-semibold text-primary-foreground">Reading practice</span>
              <span className="text-xs text-primary-foreground">{stats.streak} day reading streak</span>
            </div>
            <div className="bg-blue-800/40 rounded-lg p-2 text-center">
              <Zap className="h-4 w-4 mx-auto text-blue-400 mb-1" />
              <div className="text-lg font-bold text-white">{stats.avgWpm ?? '—'}</div>
              <div className="text-xs text-blue-300">Screening WCPM</div>
            </div>
            <div className="bg-green-800/40 rounded-lg p-2 text-center">
              <Target className="h-4 w-4 mx-auto text-green-400 mb-1" />
              <div className="text-lg font-bold text-white">{stats.avgAccuracy === null ? '—' : `${stats.avgAccuracy}%`}</div>
              <div className="text-xs text-green-300">Accuracy</div>
            </div>
            <div className="bg-amber-800/40 rounded-lg p-2 text-center">
              <Star className="h-4 w-4 mx-auto text-amber-400 mb-1" />
              <div className="text-lg font-bold text-white">{stats.wordsMastered.toLocaleString()}</div>
              <div className="text-xs text-amber-300">Words · latest 20</div>
            </div>
            <div className="bg-pink-800/40 rounded-lg p-2 text-center">
              <Award className="h-4 w-4 mx-auto text-pink-400 mb-1" />
              <div className="text-lg font-bold text-white">{stats.totalSessions}</div>
              <div className="text-xs text-pink-300">Practice Sessions</div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="text-xs text-purple-300">
              {stats.streak >= 3 ? "🔥 You're on fire! Keep reading!" : stats.wpmTrend > 0 ? "📈 Getting faster every day!" : "📚 Every story makes you stronger!"}
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="ghost"
              size="sm"
              className="bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30"
            >
              View Full Stats <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </motion.div>

        <FullReadingStatsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          studentId={studentId}
          studentName={studentName}
          gradeMode={gradeMode}
        />
      </>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-purple-900/80 to-indigo-900/80 rounded-xl p-4 border border-purple-500/30 backdrop-blur-sm max-w-sm"
      >
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="h-5 w-5 text-purple-300" />
          <h3 className="text-sm font-bold text-white">My Reading Journey</h3>
        </div>

        <div className="bg-purple-800/50 rounded-lg p-3 mb-3">
          <p className="text-sm font-semibold text-primary-foreground">Reading practice</p>
          <p className="text-xs text-primary-foreground">{stats.streak} day reading streak</p>
          {stats.avgAccuracy !== null && stats.avgAccuracy > 0 && (
            <div className="mt-2 flex items-center justify-center">
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                stats.avgAccuracy >= 97 ? 'bg-emerald-500/20 text-emerald-300' :
                stats.avgAccuracy >= 90 ? 'bg-amber-500/20 text-amber-300' :
                'bg-red-500/20 text-red-300'
              }`}>
                Fluency: {stats.avgAccuracy >= 97 ? 'Independent' : stats.avgAccuracy >= 90 ? 'Instructional' : 'Frustration'}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-blue-800/40 rounded-lg p-2 text-center">
            <Zap className="h-4 w-4 mx-auto text-blue-400 mb-1" />
            <div className="text-lg font-bold text-white">{stats.avgWpm ?? '—'}</div>
            <div className="text-xs text-blue-300">Screening WCPM</div>
            {stats.wpmTrend !== 0 && (
              <div className={`text-xs flex items-center justify-center gap-0.5 ${stats.wpmTrend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                <TrendingUp className={`h-3 w-3 ${stats.wpmTrend < 0 ? 'rotate-180' : ''}`} />
                {stats.wpmTrend > 0 ? '+' : ''}{stats.wpmTrend}
              </div>
            )}
          </div>
          <div className="bg-green-800/40 rounded-lg p-2 text-center">
            <Target className="h-4 w-4 mx-auto text-green-400 mb-1" />
            <div className="text-lg font-bold text-white">{stats.avgAccuracy === null ? '—' : `${stats.avgAccuracy}%`}</div>
            <div className="text-xs text-green-300">Accuracy</div>
          </div>
          <div className="bg-amber-800/40 rounded-lg p-2 text-center">
            <Star className="h-4 w-4 mx-auto text-amber-400 mb-1" />
            <div className="text-lg font-bold text-white">{stats.wordsMastered.toLocaleString()}</div>
            <div className="text-xs text-amber-300">Words · latest 20</div>
          </div>
          <div className="bg-pink-800/40 rounded-lg p-2 text-center">
            <Award className="h-4 w-4 mx-auto text-pink-400 mb-1" />
            <div className="text-lg font-bold text-white">{stats.totalSessions}</div>
            <div className="text-xs text-pink-300">Practice Sessions</div>
          </div>
        </div>

        <Button
          onClick={() => setIsModalOpen(true)}
          variant="ghost"
          size="sm"
          className="w-full bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30"
        >
          View Full Stats <ChevronRight className="w-4 h-4 ml-1" />
        </Button>

        <motion.div
          className="text-center mt-3 text-xs text-purple-300"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {stats.streak >= 3 ? "🔥 You're on fire! Keep reading!" : stats.wpmTrend > 0 ? "📈 Getting faster every day!" : "📚 Every story makes you stronger!"}
        </motion.div>
      </motion.div>

      <FullReadingStatsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        studentId={studentId}
        studentName={studentName}
        gradeMode={gradeMode}
      />
    </>
  );
};
