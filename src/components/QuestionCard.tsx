import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  Eye,
  Lightbulb,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { AuthenticEssayProblem, PracticeQuestion } from '../types/physics';
import { MathTex, MathText } from './MathTex';
import { PhysicsDiagram } from './PhysicsDiagrams';

interface EssayQuestionCardProps {
  problem: AuthenticEssayProblem;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  checkedRubrics: Record<string, boolean>;
  onToggleRubric: (stepId: string) => void;
  quickAnswers: Record<string, string>;
  onQuickAnswerChange: (key: string, value: string) => void;
  onOpenSolutionModal: (problem: AuthenticEssayProblem) => void;
}

export const EssayQuestionCard: React.FC<EssayQuestionCardProps> = ({
  problem,
  isBookmarked,
  onToggleBookmark,
  checkedRubrics,
  onToggleRubric,
  quickAnswers,
  onQuickAnswerChange,
  onOpenSolutionModal,
}) => {
  const [expandedPartSolutions, setExpandedPartSolutions] = useState<Record<string, boolean>>({});

  const earnedPoints = problem.parts.reduce(
    (acc, part) =>
      acc +
      part.rubricSteps.reduce((sAcc, step) => sAcc + (checkedRubrics[step.id] ? step.points : 0), 0),
    0
  );

  const checkNumeric = (raw: string, target?: { value: number; tolerance: number }) => {
    if (!target || !raw.trim()) return null;
    const normalized = raw.replace(',', '.').trim();
    const parsed = Number.parseFloat(normalized);
    if (Number.isNaN(parsed)) return false;
    return Math.abs(parsed - target.value) <= target.tolerance;
  };

  return (
    <article className="glass-card rounded-2xl p-5 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white">
              SOAL {problem.number}
            </span>
            <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              {problem.sourceLabel}
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
              {problem.category}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {problem.title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
            Skor Mandiri: {earnedPoints}/{problem.totalPoints} pt
          </div>
          <button
            type="button"
            onClick={() => onToggleBookmark(problem.id)}
            aria-label={isBookmarked ? 'Hapus bookmark soal' : 'Tandai soal untuk review'}
            aria-pressed={isBookmarked}
            className={`p-2 rounded-xl border transition-colors ${
              isBookmarked
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-amber-500'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Problem Statement & Given Data */}
      <div className="space-y-4">
        <div className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
          <MathText text={problem.statement} />
        </div>

        <div className="flex flex-wrap gap-2">
          {problem.givenData.map((datum, idx) => (
            <div
              key={idx}
              className="px-3 py-1.5 rounded-lg bg-slate-100/90 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-cyan-200"
            >
              <MathTex math={datum} />
            </div>
          ))}
        </div>

        {problem.problemDiagram && <PhysicsDiagram id={problem.problemDiagram} />}
      </div>

      {/* Subparts a, b, c */}
      <div className="space-y-4">
        {problem.parts.map((part) => {
          const partKey = `${problem.id}-${part.partLabel}`;
          const inputVal = quickAnswers[partKey] || '';
          const numericResult = checkNumeric(inputVal, part.numericAnswer);
          const isSolExpanded = !!expandedPartSolutions[partKey];

          return (
            <div
              key={part.partLabel}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 mt-0.5 rounded-md bg-indigo-600/15 text-indigo-700 dark:text-indigo-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {part.partLabel})
                  </span>
                  <div className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                    <MathText text={part.prompt} />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {part.cpmk}
                  </span>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                    {part.maxPoints} pt
                  </span>
                </div>
              </div>

              {/* Numeric Quick Check Input */}
              {part.numericAnswer && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <label
                    htmlFor={`input-${partKey}`}
                    className="text-xs font-medium text-slate-600 dark:text-slate-400"
                  >
                    Cek Jawaban Numerik ({part.quickCheckLabel}):
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id={`input-${partKey}`}
                      type="text"
                      inputMode="decimal"
                      value={inputVal}
                      onChange={(e) => onQuickAnswerChange(partKey, e.target.value)}
                      placeholder="Ketik angka..."
                      className="w-40 px-3 py-1.5 rounded-lg text-sm font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    {part.quickCheckUnit && (
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {part.quickCheckUnit}
                      </span>
                    )}
                    {numericResult === true && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        Tepat!
                      </span>
                    )}
                    {numericResult === false && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        Cek lagi
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Collapsible Solution & Rubric per Subpart */}
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedPartSolutions((prev) => ({ ...prev, [partKey]: !prev[partKey] }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-cyan-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  {isSolExpanded ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      Sembunyikan Langkah & Rubrik ({part.partLabel})
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      Buka Langkah Solusi & Rubrik ({part.partLabel})
                    </>
                  )}
                </button>
              </div>

              {isSolExpanded && (
                <div className="mt-2 pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                  <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {part.solutionSteps.map((step, idx) => (
                      <div key={idx}>
                        <MathText text={step} />
                      </div>
                    ))}
                  </div>
                  {part.alternativeSolution && (
                    <div className="rounded-lg p-2.5 bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 text-xs text-indigo-900 dark:text-indigo-200">
                      {part.alternativeSolution.map((alt, i) => (
                        <MathText key={i} text={alt} />
                      ))}
                    </div>
                  )}
                  <div className="space-y-1.5">
                    {part.rubricSteps.map((rs) => {
                      const checked = !!checkedRubrics[rs.id];
                      return (
                        <button
                          key={rs.id}
                          type="button"
                          onClick={() => onToggleRubric(rs.id)}
                          className={`w-full flex items-center justify-between gap-2 text-left px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                            checked
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            {checked ? (
                              <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                            )}
                            <span>{rs.label}</span>
                          </span>
                          <span className="font-mono font-bold shrink-0">+{rs.points} pt</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Centang setiap langkah rubrik CPMK yang berhasil Anda turunkan di kertas coretan untuk menghitung estimasi nilai UAS.
        </p>
        <button
          type="button"
          onClick={() => onOpenSolutionModal(problem)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          Lihat Solusi Lengkap & Diagram
        </button>
      </div>
    </article>
  );
};

interface PracticeQuestionCardProps {
  question: PracticeQuestion;
  userAnswer: string;
  onAnswerChange: (questionId: string, answer: string) => void;
  isSubmitted: boolean;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export const evaluatePracticeQuestion = (q: PracticeQuestion, answer: string): boolean => {
  if (!answer || !answer.trim()) return false;
  if (q.type === 'mcq') {
    return answer === q.correctOption;
  }
  if (q.type === 'short' && q.shortAnswer) {
    const parsed = Number.parseFloat(answer.replace(',', '.').trim());
    if (Number.isNaN(parsed)) return false;
    return Math.abs(parsed - q.shortAnswer.expectedValue) <= q.shortAnswer.tolerance;
  }
  return false;
};

export const PracticeQuestionCard: React.FC<PracticeQuestionCardProps> = ({
  question,
  userAnswer,
  onAnswerChange,
  isSubmitted,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [checkedInstant, setCheckedInstant] = useState(false);

  const revealFeedback = isSubmitted || checkedInstant;
  const isCorrect = evaluatePracticeQuestion(question, userAnswer);

  return (
    <article className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg bg-cyan-600 text-white">
            CBT #{question.number}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
            {question.category}
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {question.type === 'mcq' ? 'Pilihan Ganda' : 'Isian Numerik'} · {question.points} pt
          </span>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {question.cpmk}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleBookmark(question.id)}
          aria-label={isBookmarked ? 'Hapus bookmark' : 'Bookmark soal ini'}
          aria-pressed={isBookmarked}
          className={`p-2 rounded-xl border transition-colors ${
            isBookmarked
              ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
              : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-amber-500'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      {/* Prompt */}
      <div className="text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed">
        <MathText text={question.prompt} />
      </div>

      {/* Answer Input */}
      {question.type === 'mcq' && question.options ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label={`Pilihan soal ${question.number}`}>
          {question.options.map((opt) => {
            const selected = userAnswer === opt.key;
            let stateClasses =
              'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-cyan-500/60';
            if (revealFeedback) {
              if (opt.key === question.correctOption) {
                stateClasses = 'bg-emerald-500/15 border-emerald-500 text-emerald-950 dark:text-emerald-100';
              } else if (selected && opt.key !== question.correctOption) {
                stateClasses = 'bg-rose-500/15 border-rose-500 text-rose-950 dark:text-rose-100';
              }
            } else if (selected) {
              stateClasses =
                'bg-indigo-500/15 border-indigo-500 dark:border-cyan-400 ring-1 ring-indigo-500/40';
            }

            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={isSubmitted}
                onClick={() => onAnswerChange(question.id, opt.key)}
                className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${stateClasses}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="text-sm text-slate-800 dark:text-slate-100">
                  <MathText text={opt.text} />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            inputMode="decimal"
            disabled={isSubmitted}
            value={userAnswer}
            onChange={(e) => onAnswerChange(question.id, e.target.value)}
            placeholder="Masukkan nilai numerik..."
            className="w-56 px-4 py-2.5 rounded-xl font-mono text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          {question.shortAnswer && (
            <span className="font-mono text-sm font-semibold text-slate-600 dark:text-slate-300">
              {question.shortAnswer.unit}
            </span>
          )}
        </div>
      )}

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
        >
          <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
          {showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
        </button>

        {!isSubmitted && (
          <button
            type="button"
            disabled={!userAnswer.trim()}
            onClick={() => setCheckedInstant(true)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors"
          >
            Periksa Jawaban
          </button>
        )}
      </div>

      {showHint && (
        <div className="rounded-xl p-3 bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-500/30 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
          <MathText text={question.hint} />
        </div>
      )}

      {/* Feedback & Explanation */}
      {revealFeedback && (
        <div
          className={`rounded-xl p-4 border space-y-2 ${
            isCorrect
              ? 'bg-emerald-50/80 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-500/40'
              : 'bg-rose-50/80 dark:bg-rose-950/25 border-rose-300 dark:border-rose-500/40'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-sm">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-hidden="true" />
                <span className="text-emerald-800 dark:text-emerald-300">
                  Jawaban Benar! (+{question.points} Poin)
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-500" aria-hidden="true" />
                <span className="text-rose-800 dark:text-rose-300">
                  Belum Tepat — Kunci:{' '}
                  {question.type === 'mcq'
                    ? `Opsi ${question.correctOption}`
                    : question.shortAnswer?.displayAnswer}
                </span>
              </>
            )}
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed pt-1">
            {question.explanationSteps.map((step, idx) => (
              <div key={idx}>
                <MathText text={step} />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
