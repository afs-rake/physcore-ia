import React from 'react';
import { Award, RotateCcw, CheckCircle2, XCircle, BarChart3 } from 'lucide-react';

export interface ScoreBreakdownItem {
  id: string;
  label: string;
  category: string;
  earned: number;
  max: number;
}

interface ScoreCardProps {
  title: string;
  totalEarned: number;
  totalMax: number;
  elapsedSeconds: number;
  breakdown: ScoreBreakdownItem[];
  onRetry: () => void;
  onReview: () => void;
}

const getITBGrade = (pct: number): { letter: string; label: string; colorClass: string } => {
  if (pct >= 80) return { letter: 'A', label: 'Sangat Memuaskan (Siap UAS!)', colorClass: 'text-emerald-500' };
  if (pct >= 73) return { letter: 'AB', label: 'Baik Sekali', colorClass: 'text-cyan-500' };
  if (pct >= 65) return { letter: 'B', label: 'Baik', colorClass: 'text-indigo-500' };
  if (pct >= 57) return { letter: 'BC', label: 'Cukup Baik — Perkuat Latihan', colorClass: 'text-amber-500' };
  if (pct >= 50) return { letter: 'C', label: 'Lulus Batas — Ulangi Konsep Inti', colorClass: 'text-amber-600' };
  return { letter: 'D/E', label: 'Perlu Review Intensif Modul', colorClass: 'text-rose-500' };
};

export const ScoreCard: React.FC<ScoreCardProps> = ({
  title,
  totalEarned,
  totalMax,
  elapsedSeconds,
  breakdown,
  onRetry,
  onReview,
}) => {
  const pct = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;
  const grade = getITBGrade(pct);
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;

  return (
    <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
            <Award className="w-4 h-4" aria-hidden="true" />
            Hasil Evaluasi Simulasi
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Waktu pengerjaan: <span className="font-mono font-semibold">{mins}m {secs}s</span>
          </p>
        </div>

        <div className="flex items-center gap-5 bg-slate-100/90 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4">
          <div className="text-center">
            <div className={`text-4xl font-black font-mono ${grade.colorClass}`}>
              {grade.letter}
            </div>
            <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
              Indeks ITB
            </div>
          </div>
          <div className="h-10 w-px bg-slate-200 dark:bg-slate-800" />
          <div>
            <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white tabular-nums">
              {totalEarned} <span className="text-base font-normal text-slate-500">/ {totalMax}</span>
            </div>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {pct}% · {grade.label}
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
          <BarChart3 className="w-4 h-4" aria-hidden="true" />
          Rincian Skor per Soal & Topik
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {breakdown.map((item) => {
            const ratio = item.max > 0 ? Math.round((item.earned / item.max) * 100) : 0;
            const passed = ratio >= 70;
            return (
              <div
                key={item.id}
                className="rounded-xl p-3.5 bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 truncate">
                    {passed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="font-mono font-bold text-xs text-slate-700 dark:text-slate-200 shrink-0 tabular-nums">
                    {item.earned}/{item.max} pt
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      passed ? 'bg-emerald-500' : ratio >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${ratio}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.category}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onReview}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 transition-colors"
        >
          Tinjau Soal & Pembahasan
        </button>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-colors"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Ulangi Simulasi
        </button>
      </div>
    </section>
  );
};
