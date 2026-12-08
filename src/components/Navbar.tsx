import React from 'react';
import {
  Atom,
  BookOpen,
  FileCheck2,
  Zap,
  Calculator,
  Sun,
  Moon,
  ScrollText,
} from 'lucide-react';
import type { TabId } from '../types/physics';

interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  completedCount: number;
  totalModules: number;
  examAccuracy: number | null;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenFormulaSheet: () => void;
}

const NAV_TABS: {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'modules', label: 'Modul Materi', shortLabel: 'Materi', icon: BookOpen },
  { id: 'exam', label: 'Simulasi UAS', shortLabel: 'Simulasi', icon: FileCheck2 },
  { id: 'flashcards', label: 'Flashcard Drill', shortLabel: 'Flashcard', icon: Zap },
  { id: 'formulas', label: 'Formula Vault', shortLabel: 'Rumus', icon: Calculator },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  completedCount,
  totalModules,
  examAccuracy,
  theme,
  onToggleTheme,
  onOpenFormulaSheet,
}) => {
  const progressPct = Math.round((completedCount / Math.max(totalModules, 1)) * 100);
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPct / 100) * circumference;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl transition-colors">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-3">
            {/* Brand */}
            <button
              type="button"
              onClick={() => onTabChange('modules')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg p-1 -ml-1 shrink-0"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <Atom className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <span className="font-extrabold tracking-tight text-sm sm:text-lg text-slate-900 dark:text-white block">
                  PhysCore <span className="text-cyan-600 dark:text-cyan-400">IA</span>
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-slate-500 dark:text-slate-400 block">
                  FI-1101 · UAS HUB
                </span>
              </div>
            </button>

            {/* Primary Nav (Desktop) */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800"
            >
              {NAV_TABS.map(({ id, label, icon: Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    id={`nav-tab-${id}`}
                    type="button"
                    onClick={() => onTabChange(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-cyan-300 shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-700'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Compact Progress Ring (Visible on both mobile & desktop) */}
              <div
                className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800"
                title="Progres Modul & Akurasi Simulasi UAS"
              >
                <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                    <circle
                      cx="18"
                      cy="18"
                      r={radius}
                      fill="none"
                      className="stroke-slate-200 dark:stroke-slate-800"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r={radius}
                      fill="none"
                      className="stroke-emerald-500 transition-all duration-500"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <span className="absolute text-[9px] font-mono font-bold text-slate-800 dark:text-slate-100 tabular-nums">
                    {progressPct}%
                  </span>
                </div>
                <div className="text-[11px] leading-tight">
                  <div className="font-bold text-slate-800 dark:text-slate-100 tabular-nums">
                    {completedCount}/{totalModules} Modul
                  </div>
                  <div className="hidden sm:block text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {examAccuracy !== null ? `${examAccuracy}% Akurasi` : 'Belum Simulasi'}
                  </div>
                </div>
              </div>

              {/* Quick Formula Sheet Button */}
              <button
                id="btn-quick-formula-sheet"
                type="button"
                onClick={onOpenFormulaSheet}
                aria-label="Buka Lembar Rumus Cepat"
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                title="Buka Lembar Rumus Cepat"
              >
                <ScrollText className="w-4 h-4" aria-hidden="true" />
                <span className="hidden md:inline">Lembar Rumus</span>
              </button>

              {/* Dark/Light Mode Toggle */}
              <button
                id="btn-theme-toggle"
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fixed Mobile Bottom Navigation Bar (App-like thumb navigation on phones & tablets) */}
      <nav
        aria-label="Navigasi Bawah Mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 border-t border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 max-w-lg mx-auto px-1 py-1.5">
          {NAV_TABS.map(({ id, shortLabel, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onTabChange(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`touch-manipulation flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors min-h-[48px] ${
                  isActive
                    ? 'text-indigo-600 dark:text-cyan-400 bg-indigo-50/80 dark:bg-cyan-500/10'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] font-bold leading-none mt-0.5">{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
