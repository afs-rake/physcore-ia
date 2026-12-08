import React, { useEffect, useRef } from 'react';
import { X, Award, CheckSquare, Square, BookMarked, ScrollText } from 'lucide-react';
import type { AuthenticEssayProblem } from '../types/physics';
import { formulaData } from '../data/formulaData';
import { MathTex, MathText } from './MathTex';
import { PhysicsDiagram } from './PhysicsDiagrams';

interface SolutionModalProps {
  open: boolean;
  mode: 'solution' | 'formula-sheet';
  problem?: AuthenticEssayProblem | null;
  checkedRubrics?: Record<string, boolean>;
  onToggleRubric?: (stepId: string) => void;
  onClose: () => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  open,
  mode,
  problem,
  checkedRubrics = {},
  onToggleRubric,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Light-dismiss fallback for browsers lacking native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  const highYieldFormulas = formulaData.filter((f) => f.highYield);
  const trigFormulas = formulaData.filter((f) => f.category === 'Trigonometri Ujian');

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="rounded-2xl shadow-2xl w-full"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl overflow-hidden flex flex-col max-h-[88dvh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {mode === 'solution' ? (
              <Award className="w-5 h-5 text-emerald-500 shrink-0" aria-hidden="true" />
            ) : (
              <ScrollText className="w-5 h-5 text-cyan-500 shrink-0" aria-hidden="true" />
            )}
            <h1
              id="modal-dialog-title"
              className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate"
            >
              {mode === 'solution' && problem
                ? `Pembahasan & Rubrik CPMK — Soal ${problem.number}`
                : 'Lembar Rumus Cepat Ujian 2 FI-1101'}
            </h1>
          </div>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Tutup jendela"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {mode === 'solution' && problem ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30">
                  {problem.sourceLabel}
                </span>
                <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Bobot Total: {problem.totalPoints} Poin
                </span>
              </div>

              {problem.solutionDiagram && (
                <div>
                  <PhysicsDiagram id={problem.solutionDiagram} />
                </div>
              )}

              <div className="space-y-5">
                {problem.parts.map((part) => (
                  <section
                    key={part.partLabel}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 sm:p-5 space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-cyan-600 text-white font-mono font-bold text-sm flex items-center justify-center">
                          {part.partLabel}
                        </span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {part.cpmk}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                        Maks. {part.maxPoints} Poin
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {part.solutionSteps.map((step, i) => (
                        <div key={i}>
                          <MathText text={step} />
                        </div>
                      ))}
                    </div>

                    {part.alternativeSolution && (
                      <div className="rounded-lg p-3 bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200 space-y-1">
                        {part.alternativeSolution.map((alt, idx) => (
                          <div key={idx}>
                            <MathText text={alt} />
                          </div>
                        ))}
                      </div>
                    )}

                    {part.rubricNote && (
                      <div className="text-xs italic text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 rounded-lg px-3 py-2">
                        {part.rubricNote}
                      </div>
                    )}

                    {/* Interactive Self-Grading Rubric */}
                    {onToggleRubric && (
                      <div className="pt-2 space-y-1.5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                          Checklist Penilaian Mandiri (Klik jika langkah Anda benar):
                        </div>
                        {part.rubricSteps.map((rs) => {
                          const checked = !!checkedRubrics[rs.id];
                          return (
                            <button
                              key={rs.id}
                              type="button"
                              onClick={() => onToggleRubric(rs.id)}
                              className={`w-full flex items-center justify-between gap-3 text-left px-3 py-2 rounded-lg text-xs sm:text-sm border transition-colors ${
                                checked
                                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
                                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-cyan-500/40'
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
                              <span className="font-mono font-bold text-xs shrink-0">
                                +{rs.points} pt
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </>
          ) : (
            /* Formula Reference Sheet Mode */
            <div className="space-y-6">
              <div className="rounded-xl p-4 bg-cyan-50/70 dark:bg-cyan-950/25 border border-cyan-200 dark:border-cyan-500/30 text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5">
                <BookMarked className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  Konstanta standar Ujian 2 FI-1101:{' '}
                  <MathTex math="g = 10\text{ m/s}^2, \; 1\text{ atm} \approx 10^5\text{ Pa}, \; \rho_{\text{air}} = 1000\text{ kg/m}^3" />
                </div>
              </div>

              {/* Exam Sheet Trig Table */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-indigo-700 dark:text-indigo-300 mb-3">
                  6 Identitas Trigonometri Referensi Ujian
                </h2>
                <div className="grid grid-cols-1 gap-2.5">
                  {trigFormulas.map((tf) => (
                    <div
                      key={tf.id}
                      className="rounded-xl p-3.5 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                        {tf.title}
                      </div>
                      <MathTex math={tf.latex} display />
                    </div>
                  ))}
                </div>
              </div>

              {/* High-Yield Equations across all 7 Modules */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-300 mb-3">
                  Persamaan Prioritas Tinggi (Bab 5 – Bab 11)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {highYieldFormulas
                    .filter((f) => f.category !== 'Trigonometri Ujian')
                    .map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl p-3.5 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 shrink-0">
                            {item.category}
                          </span>
                        </div>
                        <div className="text-sm text-slate-900 dark:text-cyan-100 overflow-x-auto">
                          <MathTex math={item.latex} />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};
