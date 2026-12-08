import React, { useEffect, useState } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  ScrollText,
  PenLine,
  Send,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  FileText,
  ListChecks,
} from 'lucide-react';
import { authenticExamProblems, practiceQuestions } from '../data/examProblemsData';
import type { AuthenticEssayProblem } from '../types/physics';
import {
  EssayQuestionCard,
  PracticeQuestionCard,
  evaluatePracticeQuestion,
} from './QuestionCard';
import { ScoreCard } from './ScoreCard';
import type { ScoreBreakdownItem } from './ScoreCard';

interface ExamSimulatorProps {
  bookmarkedQuestions: string[];
  onToggleBookmark: (id: string) => void;
  checkedRubrics: Record<string, boolean>;
  onToggleRubric: (stepId: string) => void;
  essayQuickAnswers: Record<string, string>;
  onEssayQuickAnswerChange: (key: string, value: string) => void;
  practiceAnswers: Record<string, string>;
  onPracticeAnswerChange: (id: string, value: string) => void;
  scratchpad: string;
  onScratchpadChange: (val: string) => void;
  onOpenFormulaSheet: () => void;
  onOpenSolutionModal: (problem: AuthenticEssayProblem) => void;
  onExamSubmit: (accuracyPct: number) => void;
  onResetPractice: () => void;
}

const TOTAL_EXAM_SECONDS = 120 * 60; // 120 minutes (official ITB Ujian 2 duration)

export const ExamSimulator: React.FC<ExamSimulatorProps> = ({
  bookmarkedQuestions,
  onToggleBookmark,
  checkedRubrics,
  onToggleRubric,
  essayQuickAnswers,
  onEssayQuickAnswerChange,
  practiceAnswers,
  onPracticeAnswerChange,
  scratchpad,
  onScratchpadChange,
  onOpenFormulaSheet,
  onOpenSolutionModal,
  onExamSubmit,
  onResetPractice,
}) => {
  const [examMode, setExamMode] = useState<'authentic-essay' | 'cbt-practice'>('authentic-essay');
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_EXAM_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<'authentic-essay' | 'cbt-practice' | null>(null);
  const [showScoreCard, setShowScoreCard] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const formatTime = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const essayList = onlyBookmarked
    ? authenticExamProblems.filter((p) => bookmarkedQuestions.includes(p.id))
    : authenticExamProblems;

  const practiceList = onlyBookmarked
    ? practiceQuestions.filter((q) => bookmarkedQuestions.includes(q.id))
    : practiceQuestions;

  const currentListLength = examMode === 'authentic-essay' ? essayList.length : practiceList.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, currentListLength - 1));

  const switchMode = (nextMode: 'authentic-essay' | 'cbt-practice') => {
    setExamMode(nextMode);
    setActiveIndex(0);
    setShowScoreCard(false);
  };

  // Compute breakdown & totals for current mode
  const computeScoreReport = (): { earned: number; max: number; breakdown: ScoreBreakdownItem[] } => {
    if (examMode === 'authentic-essay') {
      const breakdown = authenticExamProblems.map((p) => {
        const earned = p.parts.reduce(
          (acc, pt) =>
            acc +
            pt.rubricSteps.reduce((sAcc, st) => sAcc + (checkedRubrics[st.id] ? st.points : 0), 0),
          0
        );
        return {
          id: p.id,
          label: `Soal ${p.number}: ${p.title}`,
          category: p.category,
          earned,
          max: p.totalPoints,
        };
      });
      const earned = breakdown.reduce((a, b) => a + b.earned, 0);
      const max = breakdown.reduce((a, b) => a + b.max, 0);
      return { earned, max, breakdown };
    } else {
      const breakdown = practiceQuestions.map((q) => {
        const correct = evaluatePracticeQuestion(q, practiceAnswers[q.id] || '');
        return {
          id: q.id,
          label: `CBT #${q.number} (${q.type === 'mcq' ? 'PG' : 'Isian'})`,
          category: q.category,
          earned: correct ? q.points : 0,
          max: q.points,
        };
      });
      const earned = breakdown.reduce((a, b) => a + b.earned, 0);
      const max = breakdown.reduce((a, b) => a + b.max, 0);
      return { earned, max, breakdown };
    }
  };

  const handleSubmitExam = () => {
    setTimerRunning(false);
    const report = computeScoreReport();
    const pct = report.max > 0 ? Math.round((report.earned / report.max) * 100) : 0;
    onExamSubmit(pct);
    setSubmittedMode(examMode);
    setShowScoreCard(true);
  };

  const handleRetry = () => {
    if (examMode === 'cbt-practice') {
      onResetPractice();
    }
    setSubmittedMode(null);
    setShowScoreCard(false);
    setSecondsLeft(TOTAL_EXAM_SECONDS);
    setActiveIndex(0);
  };

  const report = computeScoreReport();
  const isLowTime = secondsLeft < 15 * 60;

  return (
    <div className="space-y-6">
      {/* Top Control Bar: Mode Switcher + 120-min Timer + Tools */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-mode-authentic-essay"
            type="button"
            onClick={() => switchMode('authentic-essay')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              examMode === 'authentic-essay'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            Set A: Esai Ujian 2 (5 Soal · 100 pt)
          </button>
          <button
            id="btn-mode-cbt-practice"
            type="button"
            onClick={() => switchMode('cbt-practice')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              examMode === 'cbt-practice'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <ListChecks className="w-4 h-4" aria-hidden="true" />
            Set B: Drill Minggu 5–11 (7 Soal · 100 pt)
          </button>
        </div>

        {/* Timer & Quick Tools */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* 120-Min Countdown Timer */}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border font-mono text-sm font-bold tabular-nums ${
              isLowTime
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-cyan-300'
            }`}
          >
            <Timer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{formatTime(secondsLeft)}</span>
            <div className="flex items-center gap-1 ml-1 pl-2 border-l border-slate-300 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Jeda timer ujian' : 'Mulai timer ujian'}
                className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(TOTAL_EXAM_SECONDS);
                }}
                aria-label="Reset timer 120 menit"
                className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenFormulaSheet}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <ScrollText className="w-3.5 h-3.5 text-cyan-500" aria-hidden="true" />
            Rumus
          </button>

          <button
            type="button"
            onClick={() => setShowScratchpad((s) => !s)}
            aria-pressed={showScratchpad}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
              showScratchpad
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
            Coretan
          </button>

          <button
            id="btn-submit-exam"
            type="button"
            onClick={handleSubmitExam}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            Submit & Nilai
          </button>
        </div>
      </div>

      {/* Scratchpad Drawer */}
      {showScratchpad && (
        <div className="glass-card rounded-2xl p-4 space-y-2 border-indigo-500/30">
          <div className="flex items-center justify-between">
            <label
              htmlFor="exam-scratchpad"
              className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 flex items-center gap-1.5"
            >
              <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
              Kertas Coret-Coret Digital (Tersimpan Otomatis)
            </label>
            <button
              type="button"
              onClick={() => onScratchpadChange('')}
              className="text-xs text-rose-500 hover:underline"
            >
              Bersihkan
            </button>
          </div>
          <textarea
            id="exam-scratchpad"
            rows={4}
            value={scratchpad}
            onChange={(e) => onScratchpadChange(e.target.value)}
            placeholder="Tulis persamaan sementara, konversi satuan, atau langkah penurunan di sini... (misal: tan θ = 3/4 ⇒ sin θ = 3/5, cos θ = 4/5)"
            className="w-full rounded-xl p-3 text-sm font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
      )}

      {/* ScoreCard View OR Active Question Workspace */}
      {showScoreCard ? (
        <ScoreCard
          title={
            examMode === 'authentic-essay'
              ? 'Latihan Ujian 2 FI-1101 — Set A (Penilaian Rubrik CPMK)'
              : 'Drill Minggu 5–11 FI-1101 — Set B (Evaluasi Otomatis)'
          }
          totalEarned={report.earned}
          totalMax={report.max}
          elapsedSeconds={TOTAL_EXAM_SECONDS - secondsLeft}
          breakdown={report.breakdown}
          onRetry={handleRetry}
          onReview={() => setShowScoreCard(false)}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Stepper Sidebar */}
          <aside className="lg:col-span-3 glass-card rounded-2xl p-4 space-y-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Navigasi Soal
              </h3>
              <button
                type="button"
                onClick={() => {
                  setOnlyBookmarked((b) => !b);
                  setActiveIndex(0);
                }}
                aria-pressed={onlyBookmarked}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  onlyBookmarked
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Bookmark className="w-3 h-3" aria-hidden="true" />
                Tandai ({bookmarkedQuestions.length})
              </button>
            </div>

            {currentListLength === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                Belum ada soal yang ditandai (bookmark) pada mode ini.
              </p>
            ) : (
              <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
                {examMode === 'authentic-essay'
                  ? essayList.map((p, idx) => {
                      const isCurrent = idx === safeIndex;
                      const isMarked = bookmarkedQuestions.includes(p.id);
                      const hasProgress = p.parts.some((pt) =>
                        pt.rubricSteps.some((st) => checkedRubrics[st.id])
                      );
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`relative h-10 rounded-xl font-mono text-sm font-bold border transition-all ${
                            isCurrent
                              ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                              : hasProgress
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                              : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                          }`}
                        >
                          {p.number}
                          {isMarked && (
                            <span
                              className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-slate-900"
                              aria-label="Ditandai"
                            />
                          )}
                        </button>
                      );
                    })
                  : practiceList.map((q, idx) => {
                      const isCurrent = idx === safeIndex;
                      const isMarked = bookmarkedQuestions.includes(q.id);
                      const answered = !!(practiceAnswers[q.id] || '').trim();
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`relative h-10 rounded-xl font-mono text-sm font-bold border transition-all ${
                            isCurrent
                              ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                              : answered
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                              : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                          }`}
                        >
                          {q.number}
                          {isMarked && (
                            <span
                              className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-slate-900"
                              aria-label="Ditandai"
                            />
                          )}
                        </button>
                      );
                    })}
              </div>
            )}

            {/* Mini Summary */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Estimasi Skor Saat Ini:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                  {report.earned}/{report.max} pt
                </span>
              </div>
              <div className="flex items-center gap-3 pt-1 text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Terisi
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Bookmark
                </span>
              </div>
            </div>
          </aside>

          {/* Main Active Question */}
          <div className="lg:col-span-9 space-y-4">
            {currentListLength === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center space-y-3">
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Tidak ada soal yang cocok dengan filter Bookmark saat ini.
                </p>
                <button
                  type="button"
                  onClick={() => setOnlyBookmarked(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
                >
                  Tampilkan Semua Soal
                </button>
              </div>
            ) : examMode === 'authentic-essay' ? (
              <EssayQuestionCard
                problem={essayList[safeIndex]}
                isBookmarked={bookmarkedQuestions.includes(essayList[safeIndex].id)}
                onToggleBookmark={onToggleBookmark}
                checkedRubrics={checkedRubrics}
                onToggleRubric={onToggleRubric}
                quickAnswers={essayQuickAnswers}
                onQuickAnswerChange={onEssayQuickAnswerChange}
                onOpenSolutionModal={onOpenSolutionModal}
              />
            ) : (
              <PracticeQuestionCard
                question={practiceList[safeIndex]}
                userAnswer={practiceAnswers[practiceList[safeIndex].id] || ''}
                onAnswerChange={onPracticeAnswerChange}
                isSubmitted={submittedMode === 'cbt-practice'}
                isBookmarked={bookmarkedQuestions.includes(practiceList[safeIndex].id)}
                onToggleBookmark={onToggleBookmark}
              />
            )}

            {/* Prev / Next Question Navigation */}
            {currentListLength > 1 && (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold glass-card disabled:opacity-40 disabled:cursor-not-allowed hover:border-cyan-500/50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  Soal Sebelumnya
                </button>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {safeIndex + 1} / {currentListLength}
                </span>
                <button
                  type="button"
                  disabled={safeIndex >= currentListLength - 1}
                  onClick={() => setActiveIndex((i) => Math.min(currentListLength - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Soal Berikutnya
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
