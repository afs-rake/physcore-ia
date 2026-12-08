import React, { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  RotateCw,
  Scale,
  Maximize2,
  Activity,
  Waves,
  Droplets,
  CheckCircle2,
  Circle,
  Clock,
  FlaskConical,
  Sigma,
  Compass,
  ShieldAlert,
  Sparkles,
  CheckSquare,
  Square,
  ChevronRight,
  ChevronLeft,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import type { ModuleItem } from '../../types/physics';
import { Lab05Momentum } from './labs/Lab05Momentum';
import { Lab06Rotasi1 } from './labs/Lab06Rotasi1';
import { Lab07Rotasi2 } from './labs/Lab07Rotasi2';
import { Lab08Elastisitas } from './labs/Lab08Elastisitas';
import { Lab09Osilasi } from './labs/Lab09Osilasi';
import { Lab10Gelombang } from './labs/Lab10Gelombang';
import { Lab11Fluida } from './labs/Lab11Fluida';
import { FormulaDissector } from './FormulaDissector';
import { ModuleSchematics } from './ModuleSchematics';
import { ExamTrapComparison } from './ExamTrapComparison';

type LayerId = 'lab' | 'formulas' | 'fbd' | 'traps';

interface MateriStudioProps {
  modules: ModuleItem[];
  completedModules: string[];
  moduleChecks: Record<string, boolean>;
  onToggleComplete: (id: string) => void;
  onToggleSubCheck: (moduleId: string, checkKey: string) => void;
}

const LAYER_TABS: {
  id: LayerId;
  stepNum: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}[] = [
  { id: 'lab', stepNum: '01', label: 'Lab Interaktif', shortLabel: 'Lab', icon: FlaskConical },
  { id: 'formulas', stepNum: '02', label: 'Bedah Rumus', shortLabel: 'Rumus', icon: Sigma },
  { id: 'fbd', stepNum: '03', label: 'Skema FBD & Resep', shortLabel: 'FBD', icon: Compass },
  { id: 'traps', stepNum: '04', label: 'Salah vs. Benar', shortLabel: 'Jebakan', icon: ShieldAlert },
];

const SUB_CHECKS = [
  { key: 'konsep', label: 'Paham Konsep' },
  { key: 'rumus', label: 'Hafal Rumus & Syarat' },
  { key: 'hitung', label: 'Siap Hitung UAS' },
];

function getModuleIcon(moduleId: string) {
  switch (moduleId) {
    case 'mod-01-momentum':
      return ArrowLeftRight;
    case 'mod-02-rotasi-1':
      return RotateCw;
    case 'mod-03-rotasi-2':
      return Scale;
    case 'mod-04-elastisitas':
      return Maximize2;
    case 'mod-05-osilasi':
      return Activity;
    case 'mod-06-gelombang':
      return Waves;
    case 'mod-07-fluida':
    default:
      return Droplets;
  }
}

const ActiveModuleLab: React.FC<{ moduleId: string }> = ({ moduleId }) => {
  switch (moduleId) {
    case 'mod-01-momentum':
      return <Lab05Momentum />;
    case 'mod-02-rotasi-1':
      return <Lab06Rotasi1 />;
    case 'mod-03-rotasi-2':
      return <Lab07Rotasi2 />;
    case 'mod-04-elastisitas':
      return <Lab08Elastisitas />;
    case 'mod-05-osilasi':
      return <Lab09Osilasi />;
    case 'mod-06-gelombang':
      return <Lab10Gelombang />;
    case 'mod-07-fluida':
    default:
      return <Lab11Fluida />;
  }
};

export const MateriStudio: React.FC<MateriStudioProps> = ({
  modules,
  completedModules,
  moduleChecks,
  onToggleComplete,
  onToggleSubCheck,
}) => {
  const [activeModuleId, setActiveModuleId] = useState<string>(modules[0].id);
  const [activeLayer, setActiveLayer] = useState<LayerId>('lab');
  const [showAllLayers, setShowAllLayers] = useState<boolean>(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageTopRef = useRef<HTMLDivElement | null>(null);

  const activeIdx = Math.max(
    0,
    modules.findIndex((m) => m.id === activeModuleId)
  );
  const activeModule = modules[activeIdx] ?? modules[0];
  const isCompleted = completedModules.includes(activeModule.id);
  const activeLayerIdx = LAYER_TABS.findIndex((t) => t.id === activeLayer);

  const selectModule = (id: string) => {
    setActiveModuleId(id);
    setActiveLayer('lab');
    setShowAllLayers(false);
    stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleLayerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % LAYER_TABS.length
          : (idx - 1 + LAYER_TABS.length) % LAYER_TABS.length;
      setShowAllLayers(false);
      setActiveLayer(LAYER_TABS[nextIdx].id);
      const target = tabRefs.current[nextIdx];
      target?.focus();
      target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const getStatusBadge = (modId: string) => {
    const done = completedModules.includes(modId);
    const count = SUB_CHECKS.filter((c) => !!moduleChecks[`${modId}_${c.key}`]).length;
    if (done) {
      return {
        text: 'Paham',
        cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
      };
    }
    if (count > 0) {
      return {
        text: `${count}/3`,
        cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
      };
    }
    return {
      text: 'Belum Dibaca',
      cls: 'bg-slate-200/75 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300/60 dark:border-slate-700',
    };
  };

  return (
    <section aria-label="Studio Visual Fisika Materi Minggu 5 sampai 11" className="space-y-4">
      {/* Mobile / Tablet Horizontal Module Strip */}
      <div className="lg:hidden -mx-3.5 px-3.5">
        <div
          role="navigation"
          aria-label="Pilih Modul Minggu 5 sampai 11"
          className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar snap-x snap-proximity"
        >
          {modules.map((mod) => {
            const Icon = getModuleIcon(mod.id);
            const selected = mod.id === activeModule.id;
            const done = completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => selectModule(mod.id)}
                aria-current={selected ? 'true' : undefined}
                className={`touch-manipulation snap-start shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition-all ${
                  selected
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20'
                    : 'glass-card text-slate-700 dark:text-slate-200 hover:border-cyan-500/50'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    selected ? 'text-cyan-200' : 'text-indigo-600 dark:text-cyan-400'
                  }`}
                  aria-hidden={true}
                />
                <div className="leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold opacity-85">
                      M{mod.weekNumber}
                    </span>
                    {done && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${selected ? 'text-emerald-300' : 'text-emerald-500'}`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="text-xs font-bold whitespace-nowrap">{mod.shortTitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Shell: Sticky Left Sidebar on Desktop + Active Visual Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-[276px_minmax(0,1fr)] gap-5 items-start">
        {/* Desktop Sticky Module Sidebar */}
        <aside
          aria-label="Navigasi Modul Minggu 5 sampai 11"
          className="hidden lg:block sticky top-20 space-y-3"
        >
          <div className="glass-card rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                7 Modul · Pekan 05–11
              </span>
              <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                {completedModules.length}/{modules.length} Paham
              </span>
            </div>

            <nav className="space-y-1.5">
              {modules.map((mod) => {
                const Icon = getModuleIcon(mod.id);
                const selected = mod.id === activeModule.id;
                const badge = getStatusBadge(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => selectModule(mod.id)}
                    aria-current={selected ? 'true' : undefined}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                      selected
                        ? 'bg-indigo-600/12 dark:bg-cyan-500/12 border-indigo-500/50 dark:border-cyan-400/50 shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-900/70 hover:border-slate-200 dark:hover:border-slate-800'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        selected
                          ? 'bg-indigo-600 dark:bg-cyan-500 text-white dark:text-slate-950'
                          : 'bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-cyan-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden={true} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[10px] font-bold text-indigo-700 dark:text-cyan-400">
                          MODUL {mod.weekNumber}
                        </span>
                        <span
                          className={`text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded-md border ${badge.cls}`}
                        >
                          {badge.text}
                        </span>
                      </div>
                      <div
                        className={`text-xs font-bold leading-snug mt-0.5 truncate ${
                          selected
                            ? 'text-slate-950 dark:text-white'
                            : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {mod.shortTitle}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-0.5 whitespace-nowrap shrink-0">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {mod.estimatedMinutes} mnt
                        </span>
                        <span>·</span>
                        <span className="truncate">{mod.examWeight.replace(' (Sangat Tinggi)', '')}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Active Module Visual Studio Workspace */}
        <div ref={stageTopRef} className="min-w-0 space-y-4">
          {/* Active Module Header Card */}
          <div className="glass-card rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-700 dark:text-cyan-300 border border-indigo-500/25">
                    {activeModule.chapterCode}
                  </span>
                  <span className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    {activeModule.examWeight}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {activeModule.estimatedMinutes} mnt
                  </span>
                </div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Modul {activeModule.weekNumber} — {activeModule.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeModule.overview}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleComplete(activeModule.id)}
                aria-pressed={isCompleted}
                className={`touch-manipulation shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  isCompleted
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-cyan-500/50'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    Modul Paham
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" aria-hidden="true" />
                    Tandai Paham
                  </>
                )}
              </button>
            </div>

            {/* 3-Item Mastery Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SUB_CHECKS.map((item) => {
                const checked = !!moduleChecks[`${activeModule.id}_${item.key}`];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onToggleSubCheck(activeModule.id, item.key)}
                    aria-pressed={checked}
                    className={`touch-manipulation flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors text-left ${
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

            {/* Accessible 4-Layer Sub-Navigation Tab Bar */}
            <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="4 Layer Pembelajaran Visual"
                className="grid grid-cols-4 sm:flex items-center gap-1 w-full sm:w-auto"
              >
                {LAYER_TABS.map((tab, idx) => {
                  const Icon = tab.icon;
                  const isSelected = !showAllLayers && activeLayer === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`studio-tab-${tab.id}`}
                      aria-selected={isSelected}
                      tabIndex={isSelected || (showAllLayers && idx === 0) ? 0 : -1}
                      onClick={() => {
                        setShowAllLayers(false);
                        setActiveLayer(tab.id);
                      }}
                      onKeyDown={(e) => handleLayerKeyDown(e, idx)}
                      className={`studio-layer-tab touch-manipulation inline-flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-3 py-2.5 text-[11px] sm:text-xs font-bold transition-colors rounded-t-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isSelected
                          ? 'text-indigo-700 dark:text-cyan-400 bg-indigo-500/10 dark:bg-cyan-500/10'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                      <span className="hidden sm:inline font-mono text-[10px] opacity-70">{tab.stepNum}</span>
                      <span className="hidden sm:inline">{tab.label}</span>
                      <span className="sm:hidden truncate">{tab.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowAllLayers((v) => !v)}
                aria-pressed={showAllLayers}
                className={`touch-manipulation self-end sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                  showAllLayers
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-500/50'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                {showAllLayers ? 'Mode Tab' : 'Lihat 4 Layer'}
              </button>
            </div>
          </div>

          {/* LAYER 1: HERO INTERACTIVE VISUAL / MINI-SIMULATION */}
          {(showAllLayers || activeLayer === 'lab') && (
            <div
              role="tabpanel"
              aria-labelledby="studio-tab-lab"
              className="glass-card rounded-2xl p-4 sm:p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  Layer 1 · Simulasi Visual Interaktif
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {activeModule.visualLabTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {activeModule.visualLabSubtitle}
                </p>
              </div>

              {/* Dedicated Bespoke Visualizer keyed by module id so RAF cleanly resets */}
              <ActiveModuleLab key={activeModule.id} moduleId={activeModule.id} />

              {/* Physical Intuition Callout */}
              <div className="rounded-xl p-3.5 bg-indigo-500/10 dark:bg-cyan-500/10 border border-indigo-500/25 dark:border-cyan-500/25 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="text-indigo-800 dark:text-cyan-300">Intuisi Kunci: </strong>
                  {activeModule.visualLabInsight}
                </div>
              </div>
            </div>
          )}

          {/* LAYER 2: VISUAL CONCEPT MAP & ANATOMICAL FORMULA DISSECTION */}
          {(showAllLayers || activeLayer === 'formulas') && (
            <div
              role="tabpanel"
              aria-labelledby="studio-tab-formulas"
              className="glass-card rounded-2xl p-4 sm:p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
                  <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
                  Layer 2 · Peta Konsep &amp; Anatomi Rumus
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  Bedah Simbol, Syarat Batas &amp; Alur Penurunan
                </h3>
              </div>

              <FormulaDissector key={`fd-${activeModule.id}`} module={activeModule} />
            </div>
          )}

          {/* LAYER 3: ANNOTATED FBD & ALGORITHMIC PLAYBOOK */}
          {(showAllLayers || activeLayer === 'fbd') && (
            <div
              role="tabpanel"
              aria-labelledby="studio-tab-fbd"
              className="glass-card rounded-2xl p-4 sm:p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  Layer 3 · Diagram Gaya Bebas (FBD) &amp; Resep Pengerjaan
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  Visualisasi Vektor Standar UAS &amp; Langkah Algoritmik
                </h3>
              </div>

              <ModuleSchematics module={activeModule} />
            </div>
          )}

          {/* LAYER 4: VISUAL "SALAH VS. BENAR" EXAM TRAP CARDS */}
          {(showAllLayers || activeLayer === 'traps') && (
            <div
              role="tabpanel"
              aria-labelledby="studio-tab-traps"
              className="glass-card rounded-2xl p-4 sm:p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                  Layer 4 · Radar Jebakan Khas UAS FI-1101
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  Salah vs. Benar — Miskonsepsi yang Sering Memotong Poin
                </h3>
              </div>

              <ExamTrapComparison key={`tr-${activeModule.id}`} module={activeModule} />
            </div>
          )}

          {/* Bottom Guided Progression Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                if (!showAllLayers && activeLayerIdx > 0) {
                  setActiveLayer(LAYER_TABS[activeLayerIdx - 1].id);
                  stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else if (activeIdx > 0) {
                  selectModule(modules[activeIdx - 1].id);
                }
              }}
              disabled={!showAllLayers && activeLayerIdx === 0 && activeIdx === 0}
              className="touch-manipulation inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold glass-card disabled:opacity-40 hover:border-cyan-500/50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              {!showAllLayers && activeLayerIdx > 0
                ? `Layer ${activeLayerIdx}: ${LAYER_TABS[activeLayerIdx - 1].shortLabel}`
                : activeIdx > 0
                ? `Modul ${modules[activeIdx - 1].weekNumber}`
                : 'Awal Modul'}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!showAllLayers && activeLayerIdx < LAYER_TABS.length - 1) {
                  setActiveLayer(LAYER_TABS[activeLayerIdx + 1].id);
                  stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else if (activeIdx < modules.length - 1) {
                  selectModule(modules[activeIdx + 1].id);
                }
              }}
              disabled={!showAllLayers && activeLayerIdx === LAYER_TABS.length - 1 && activeIdx === modules.length - 1}
              className="touch-manipulation inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white shadow-sm transition-colors"
            >
              {!showAllLayers && activeLayerIdx < LAYER_TABS.length - 1
                ? `Lanjut Layer ${activeLayerIdx + 2}: ${LAYER_TABS[activeLayerIdx + 1].label}`
                : activeIdx < modules.length - 1
                ? `Lanjut ke Modul ${modules[activeIdx + 1].weekNumber}: ${modules[activeIdx + 1].shortTitle}`
                : 'Semua Modul Selesai'}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
