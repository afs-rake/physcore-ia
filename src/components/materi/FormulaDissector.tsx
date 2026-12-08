import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, AlertCircle, BookOpen, ChevronDown } from 'lucide-react';
import type { ModuleItem, SymbolAccent } from '../../types/physics';
import { MathTex, MathText } from '../MathTex';

interface FormulaDissectorProps {
  module: ModuleItem;
}

const ACCENT_PILL: Record<SymbolAccent, { bg: string; active: string; dot: string }> = {
  cyan: {
    bg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-800 dark:text-cyan-200',
    active: 'ring-2 ring-cyan-500 bg-cyan-500/20',
    dot: 'bg-cyan-500',
  },
  indigo: {
    bg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-800 dark:text-indigo-200',
    active: 'ring-2 ring-indigo-500 bg-indigo-500/20',
    dot: 'bg-indigo-500',
  },
  emerald: {
    bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200',
    active: 'ring-2 ring-emerald-500 bg-emerald-500/20',
    dot: 'bg-emerald-500',
  },
  amber: {
    bg: 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200',
    active: 'ring-2 ring-amber-500 bg-amber-500/20',
    dot: 'bg-amber-500',
  },
  rose: {
    bg: 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200',
    active: 'ring-2 ring-rose-500 bg-rose-500/20',
    dot: 'bg-rose-500',
  },
};

export const FormulaDissector: React.FC<FormulaDissectorProps> = ({ module }) => {
  const [selectedPartByFormula, setSelectedPartByFormula] = useState<Record<string, number>>({});
  const [showFullConcepts, setShowFullConcepts] = useState(false);

  return (
    <div className="space-y-5">
      {/* Anatomical Formula Dissection Cards */}
      <div className="space-y-4">
        {module.formulaDissections.map((item, fIdx) => {
          const activePartIdx = selectedPartByFormula[item.id] ?? 0;
          const activePart = item.parts[activePartIdx] ?? item.parts[0];
          const boundaryStyle =
            item.boundaryTone === 'emerald'
              ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-800 dark:text-emerald-200'
              : item.boundaryTone === 'amber'
              ? 'bg-amber-500/12 border-amber-500/35 text-amber-800 dark:text-amber-200'
              : 'bg-cyan-500/12 border-cyan-500/35 text-cyan-800 dark:text-cyan-200';

          return (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-4 sm:p-5 space-y-4 shadow-sm"
            >
              {/* Title + Index */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-mono text-xs font-bold inline-flex items-center justify-center shrink-0">
                    {fIdx + 1}
                  </span>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Ketuk simbol untuk bedah satuan
                </span>
              </div>

              {/* Derivation Flow (Hubungan Antar Rumus) */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
                <span className="font-mono uppercase tracking-wider text-[10px] font-bold text-slate-500 dark:text-slate-400 mr-1">
                  Alur:
                </span>
                {item.derivationFlow.map((step, sIdx) => (
                  <React.Fragment key={sIdx}>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80">
                      {step}
                    </span>
                    {sIdx < item.derivationFlow.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Prominent KaTeX Formula Display */}
              <div className="rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-950/90 border border-slate-200/90 dark:border-slate-800 text-indigo-950 dark:text-cyan-100 overflow-x-auto">
                <MathTex math={item.latex} display />
              </div>

              {/* Boundary Condition Badge */}
              <div className={`rounded-xl px-3.5 py-2.5 border flex items-start gap-2.5 text-xs ${boundaryStyle}`}>
                {item.boundaryTone === 'amber' ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <span className="font-mono font-bold uppercase tracking-wider text-[10px] block opacity-85">
                    Kapan Rumus Ini Berlaku (Syarat Batas)
                  </span>
                  <span className="font-medium leading-relaxed">{item.boundaryCondition}</span>
                </div>
              </div>

              {/* Color-Coded Interactive Symbol Dissector Pills */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  {item.parts.map((part, pIdx) => {
                    const palette = ACCENT_PILL[part.accent];
                    const isSelected = pIdx === activePartIdx;
                    return (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() =>
                          setSelectedPartByFormula((prev) => ({ ...prev, [item.id]: pIdx }))
                        }
                        aria-pressed={isSelected}
                        className={`touch-manipulation inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition-all text-left ${palette.bg} ${
                          isSelected ? palette.active : 'opacity-85 hover:opacity-100'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full shrink-0 ${palette.dot}`} aria-hidden="true" />
                        <span className="font-bold">
                          <MathTex math={part.symbol} />
                        </span>
                        <span className="font-mono text-[10px] opacity-75">[{part.unit}]</span>
                      </button>
                    );
                  })}
                </div>

                {/* Focused Dissector Inspector Callout */}
                {activePart && (
                  <div className="rounded-xl px-3.5 py-2.5 bg-slate-100/80 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`px-2 py-0.5 rounded-lg font-bold border ${ACCENT_PILL[activePart.accent].bg}`}
                      >
                        <MathTex math={activePart.symbol} />
                      </span>
                      <span className="text-slate-800 dark:text-slate-100 font-medium">
                        {activePart.meaning}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                      SI: {activePart.unit}
                    </span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Standard Moment of Inertia Table (Module 06) */}
      {module.inertiaTable && (
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-4 space-y-2.5">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
            Tabel Momen Inersia Benda Tegar Standar (Wajib Hafal UAS)
          </h4>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-100 dark:bg-slate-950 text-[11px] uppercase font-mono text-slate-600 dark:text-slate-400">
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

      {/* Quick Cheat Strip + Expandable Complete Notes */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Cheat Sheet Cepat ({module.keyFormulas.length} Persamaan Kunci)
          </span>
          <button
            type="button"
            onClick={() => setShowFullConcepts((v) => !v)}
            aria-expanded={showFullConcepts}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-cyan-400 hover:underline"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            {showFullConcepts ? 'Sembunyikan Ringkasan Detail' : 'Lihat Ringkasan Slide Lengkap'}
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showFullConcepts ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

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

        {showFullConcepts && (
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
            {module.coreConcepts.map((concept, idx) => (
              <div
                key={idx}
                className="rounded-xl p-3.5 bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800"
              >
                <h5 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-1">
                  {concept.heading}
                </h5>
                <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <MathText text={concept.body} />
                </div>
                {concept.formula && (
                  <div className="mt-2 px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-indigo-950 dark:text-cyan-100">
                    <MathTex math={concept.formula} display />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
