import React, { useState } from 'react';
import { XCircle, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import type { ModuleItem } from '../../types/physics';
import { MathTex, MathText } from '../MathTex';

interface ExamTrapComparisonProps {
  module: ModuleItem;
}

export const ExamTrapComparison: React.FC<ExamTrapComparisonProps> = ({ module }) => {
  const [showMicroSolution, setShowMicroSolution] = useState(false);

  return (
    <div className="space-y-5">
      {/* Side-by-Side Salah vs. Benar Exam Trap Cards */}
      <div className="space-y-4">
        {module.examTrapPairs.map((pair, idx) => (
          <article
            key={pair.id}
            className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-4 space-y-3 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-700 dark:text-rose-300">
                JEBAKAN #{idx + 1}
              </span>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {pair.title}
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* SALAH / MISKONSEPSI Card */}
              <div className="rounded-xl p-3.5 bg-rose-50/85 dark:bg-rose-950/30 border border-rose-300/70 dark:border-rose-500/35 flex flex-col justify-between gap-2.5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />
                    SALAH · {pair.wrongLabel}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <MathText text={pair.wrongBody} />
                  </p>
                </div>
                {pair.wrongLatex && (
                  <div className="rounded-lg px-3 py-2 bg-white/90 dark:bg-slate-950/80 border border-rose-200 dark:border-rose-500/25 text-rose-900 dark:text-rose-200 overflow-x-auto">
                    <MathTex math={pair.wrongLatex} display />
                  </div>
                )}
              </div>

              {/* BENAR / KONSEP STANDAR Card */}
              <div className="rounded-xl p-3.5 bg-emerald-50/85 dark:bg-emerald-950/30 border border-emerald-300/70 dark:border-emerald-500/35 flex flex-col justify-between gap-2.5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    BENAR · {pair.rightLabel}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <MathText text={pair.rightBody} />
                  </p>
                </div>
                {pair.rightLatex && (
                  <div className="rounded-lg px-3 py-2 bg-white/90 dark:bg-slate-950/80 border border-emerald-200 dark:border-emerald-500/25 text-emerald-900 dark:text-emerald-200 overflow-x-auto">
                    <MathTex math={pair.rightLatex} display />
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* 1-Minute Quick Concept Check */}
      <div className="rounded-2xl p-4 sm:p-5 bg-cyan-50/75 dark:bg-cyan-950/25 border border-cyan-300/70 dark:border-cyan-500/30 space-y-3">
        <div className="flex items-center gap-2 text-cyan-800 dark:text-cyan-300 font-bold text-xs uppercase tracking-wider">
          <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
          Uji Cepat Konsep (1 Menit) — Cek Apakah Sudah Bebas Jebakan!
        </div>
        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
          <MathText text={module.workedMicroExample.prompt} />
        </p>
        <div>
          <button
            type="button"
            onClick={() => setShowMicroSolution((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {showMicroSolution ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Cepat'}
          </button>
          {showMicroSolution && (
            <div className="mt-3 p-3.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-cyan-200 dark:border-cyan-500/30 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
              <MathText text={module.workedMicroExample.solution} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
