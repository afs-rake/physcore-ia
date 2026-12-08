import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  AlertTriangle,
  Clock,
  Lightbulb,
  Sparkles,
  CheckSquare,
  Square,
  ListChecks,
} from 'lucide-react';
import type { ModuleItem } from '../types/physics';
import { MathTex, MathText } from './MathTex';

interface ModuleCardProps {
  module: ModuleItem;
  isCompleted: boolean;
  moduleChecks: Record<string, boolean>;
  isOpen: boolean;
  onToggleOpen: () => void;
  onToggleComplete: (id: string) => void;
  onToggleSubCheck: (moduleId: string, checkKey: string) => void;
}

const SUB_CHECKS = [
  { key: 'konsep', label: 'Sudah Paham Konsep' },
  { key: 'rumus', label: 'Hafal Rumus & Syarat' },
  { key: 'hitung', label: 'Siap Hitung UAS' },
];

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  isCompleted,
  moduleChecks,
  isOpen,
  onToggleOpen,
  onToggleComplete,
  onToggleSubCheck,
}) => {
  const [showMicroSolution, setShowMicroSolution] = useState(false);
  const [showPlaybook, setShowPlaybook] = useState(true);

  const subCheckedCount = SUB_CHECKS.filter((c) => !!moduleChecks[`${module.id}_${c.key}`]).length;

  return (
    <details
      open={isOpen}
      onToggle={(e) => {
        const el = e.currentTarget;
        if (el.open !== isOpen) {
          onToggleOpen();
        }
      }}
      className={`physcore-accordion group rounded-2xl transition-all duration-200 glass-card overflow-hidden ${
        isCompleted ? 'ring-1 ring-emerald-500/40 dark:ring-emerald-500/30' : ''
      }`}
    >
      <summary className="cursor-pointer select-none px-4 py-4 sm:px-6 sm:py-5 flex items-start sm:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400">
        <div className="flex items-start gap-3 min-w-0">
          <ChevronDown
            className={`w-5 h-5 mt-1 text-slate-400 dark:text-slate-500 shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-0 text-cyan-600 dark:text-cyan-400' : '-rotate-90'
            }`}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                {module.chapterCode}
              </span>
              <span className="text-[11px] font-medium text-cyan-700 dark:text-cyan-400">
                {module.examWeight}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                <Clock className="w-3 h-3" aria-hidden="true" />
                {module.estimatedMinutes} mnt
              </span>
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {subCheckedCount}/3 siap
              </span>
            </div>
            <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              {module.number}. {module.title}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {module.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleComplete(module.id);
          }}
          className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            isCompleted
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300'
          }`}
          aria-pressed={isCompleted}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
              <span className="hidden sm:inline">Selesai</span>
            </>
          ) : (
            <>
              <Circle className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Tandai Selesai</span>
            </>
          )}
        </button>
      </summary>

      <div className="px-4 pb-6 pt-3 sm:px-6 border-t border-slate-200/70 dark:border-slate-800/80 space-y-5">
        {/* 3-Item Sub-topic Mastery Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SUB_CHECKS.map((item) => {
            const checked = !!moduleChecks[`${module.id}_${item.key}`];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onToggleSubCheck(module.id, item.key)}
                aria-pressed={checked}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors text-left ${
                  checked
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Phenomena & Topics Chips */}
        <div className="flex flex-wrap gap-1.5">
          {module.phenomena.map((p, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 border border-cyan-500/20"
            >
              {p}
            </span>
          ))}
        </div>

        {/* Overview */}
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {module.overview}
        </p>

        {/* Core Concepts */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
            Ringkasan Konsep Inti &amp; Penurunan
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {module.coreConcepts.map((concept, idx) => (
              <div
                key={idx}
                className="rounded-xl p-3.5 sm:p-4 bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/90"
              >
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 mb-1.5">
                  {concept.heading}
                </h4>
                <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <MathText text={concept.body} />
                </div>
                {concept.formula && (
                  <div className="mt-2.5 px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-indigo-950 dark:text-cyan-100">
                    <MathTex math={concept.formula} display />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Standard Moment of Inertia Table (Module 2) */}
        {module.inertiaTable && (
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
              Tabel Momen Inersia Benda Tegar Standar
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-slate-100 dark:bg-slate-900 text-[11px] uppercase font-mono text-slate-600 dark:text-slate-400">
                  <tr>
                    <th className="px-3.5 py-2.5">Bentuk Benda</th>
                    <th className="px-3.5 py-2.5">Sumbu Putar</th>
                    <th className="px-3.5 py-2.5">Momen Inersia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white/70 dark:bg-slate-950/50">
                  {module.inertiaTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
                      <td className="px-3.5 py-2.5 font-medium text-slate-800 dark:text-slate-200">
                        <MathText text={row.shape} />
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-600 dark:text-slate-400">{row.axis}</td>
                      <td className="px-3.5 py-2.5 text-indigo-700 dark:text-cyan-300 font-semibold whitespace-nowrap">
                        <MathTex math={row.formula} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick Formula Cheat Strip */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
            Cheat Sheet Rumus Kunci
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {module.keyFormulas.map((kf, idx) => (
              <div
                key={idx}
                className="rounded-xl p-3 bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-200/70 dark:border-indigo-500/20 flex flex-col justify-between gap-1.5"
              >
                <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
                  {kf.label}
                </span>
                <div className="text-slate-900 dark:text-slate-100 overflow-x-auto overflow-y-hidden py-0.5">
                  <MathTex math={kf.latex} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Variable & SI Unit Legend */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
            Legenda Variabel &amp; Satuan SI
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-100 dark:bg-slate-900 text-[11px] font-mono uppercase text-slate-600 dark:text-slate-400">
                <tr>
                  <th className="px-3.5 py-2">Simbol</th>
                  <th className="px-3.5 py-2">Makna Fisis</th>
                  <th className="px-3.5 py-2">Satuan SI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white/70 dark:bg-slate-950/50">
                {module.variables.map((v, idx) => (
                  <tr key={idx}>
                    <td className="px-3.5 py-2 font-semibold text-indigo-700 dark:text-cyan-300 whitespace-nowrap">
                      <MathTex math={v.symbol} />
                    </td>
                    <td className="px-3.5 py-2 text-slate-700 dark:text-slate-200">{v.meaning}</td>
                    <td className="px-3.5 py-2 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {v.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Toggleable Problem-Solving Playbook */}
        <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-950/20 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowPlaybook((v) => !v)}
            aria-expanded={showPlaybook}
            className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left text-xs sm:text-sm font-bold text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100/50 dark:hover:bg-indigo-900/30 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ListChecks className="w-4 h-4 shrink-0" aria-hidden="true" />
              Problem-Solving Playbook (Resep Algoritmik Esai)
            </span>
            <span className="font-mono text-[11px]">{showPlaybook ? 'Tutup' : 'Buka'}</span>
          </button>
          {showPlaybook && (
            <ol className="px-4 pb-4 pt-1 space-y-2 list-decimal list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-200 border-t border-indigo-200/60 dark:border-indigo-500/20">
              {module.playbook.map((step, i) => (
                <li
                  key={i}
                  className="p-2.5 rounded-lg bg-white/85 dark:bg-slate-900/80 border border-indigo-200/50 dark:border-indigo-500/20 leading-relaxed"
                >
                  {step}
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Common Exam Traps + Worked Micro Example */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl p-4 bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-500/25">
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-bold text-xs uppercase tracking-wider mb-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              Jebakan Khas UAS &amp; Catatan Errata
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
              {module.examTraps.map((trap, i) => (
                <li key={i} className="leading-relaxed">
                  <MathText text={trap} />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl p-4 bg-cyan-50/70 dark:bg-cyan-950/20 border border-cyan-200/80 dark:border-cyan-500/25 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-cyan-800 dark:text-cyan-300 font-bold text-xs uppercase tracking-wider mb-2">
                <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                Uji Cepat Konsep (1 Menit)
              </div>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <MathText text={module.workedMicroExample.prompt} />
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setShowMicroSolution((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {showMicroSolution ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Singkat'}
              </button>
              {showMicroSolution && (
                <div className="mt-2.5 p-3 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-cyan-200 dark:border-cyan-500/30 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <MathText text={module.workedMicroExample.solution} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </details>
  );
};
