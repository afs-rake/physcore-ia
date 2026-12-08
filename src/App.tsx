import { useEffect, useState } from 'react';
import {
  FileCheck2,
  Zap,
  Calculator,
  GraduationCap,
} from 'lucide-react';
import { materialsData } from './data/materialsData';
import type { AuthenticEssayProblem, FlashcardConfidence, StoredProgress, TabId } from './types/physics';
import { Navbar } from './components/Navbar';
import { MateriStudio } from './components/materi/MateriStudio';
import { ExamSimulator } from './components/ExamSimulator';
import { FlashcardDrill } from './components/FlashcardDrill';
import { FormulaViewer } from './components/FormulaViewer';
import { SolutionModal } from './components/SolutionModal';

const STORAGE_KEY = 'physcore-ia-progress-v2';
const THEME_KEY = 'physcore-theme';

const DEFAULT_PROGRESS: StoredProgress = {
  completedModules: [],
  moduleChecks: {},
  bookmarkedQuestions: [],
  checkedRubrics: {},
  essayQuickAnswers: {},
  practiceAnswers: {},
  lastExamScore: null,
  examAttempts: 0,
  flashcardStatus: {},
  scratchpad: '',
};

function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('modules');
  const [progress, setProgress] = useState<StoredProgress>(loadProgress);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore restricted storage
    }
    return 'dark';
  });

  const [modalState, setModalState] = useState<{
    open: boolean;
    mode: 'solution' | 'formula-sheet';
    problem: AuthenticEssayProblem | null;
  }>({
    open: false,
    mode: 'formula-sheet',
    problem: null,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota / private mode errors
    }
  }, [progress]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === THEME_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        setTheme(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleModuleComplete = (id: string) => {
    setProgress((prev) => {
      const willComplete = !prev.completedModules.includes(id);
      const nextChecks = { ...prev.moduleChecks };
      ['konsep', 'rumus', 'hitung'].forEach((k) => {
        nextChecks[`${id}_${k}`] = willComplete;
      });
      return {
        ...prev,
        moduleChecks: nextChecks,
        completedModules: willComplete
          ? [...prev.completedModules, id]
          : prev.completedModules.filter((m) => m !== id),
      };
    });
  };

  const toggleSubCheck = (moduleId: string, checkKey: string) => {
    setProgress((prev) => {
      const fullKey = `${moduleId}_${checkKey}`;
      const nextChecks = { ...prev.moduleChecks, [fullKey]: !prev.moduleChecks[fullKey] };
      const allThreeDone = ['konsep', 'rumus', 'hitung'].every((k) => !!nextChecks[`${moduleId}_${k}`]);
      const alreadyComplete = prev.completedModules.includes(moduleId);
      let nextCompleted = prev.completedModules;
      if (allThreeDone && !alreadyComplete) {
        nextCompleted = [...prev.completedModules, moduleId];
      } else if (!allThreeDone && alreadyComplete) {
        nextCompleted = prev.completedModules.filter((m) => m !== moduleId);
      }
      return {
        ...prev,
        moduleChecks: nextChecks,
        completedModules: nextCompleted,
      };
    });
  };

  const toggleBookmark = (id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestions.includes(id);
      return {
        ...prev,
        bookmarkedQuestions: exists
          ? prev.bookmarkedQuestions.filter((q) => q !== id)
          : [...prev.bookmarkedQuestions, id],
      };
    });
  };

  const toggleRubric = (stepId: string) => {
    setProgress((prev) => ({
      ...prev,
      checkedRubrics: {
        ...prev.checkedRubrics,
        [stepId]: !prev.checkedRubrics[stepId],
      },
    }));
  };

  const updateEssayQuickAnswer = (key: string, value: string) => {
    setProgress((prev) => ({
      ...prev,
      essayQuickAnswers: { ...prev.essayQuickAnswers, [key]: value },
    }));
  };

  const updatePracticeAnswer = (id: string, value: string) => {
    setProgress((prev) => ({
      ...prev,
      practiceAnswers: { ...prev.practiceAnswers, [id]: value },
    }));
  };

  const updateFlashcardStatus = (id: string, status: FlashcardConfidence) => {
    setProgress((prev) => ({
      ...prev,
      flashcardStatus: { ...prev.flashcardStatus, [id]: status },
    }));
  };

  const handleExamSubmit = (accuracyPct: number) => {
    setProgress((prev) => ({
      ...prev,
      lastExamScore: accuracyPct,
      examAttempts: prev.examAttempts + 1,
    }));
  };

  const handleResetPractice = () => {
    setProgress((prev) => ({
      ...prev,
      practiceAnswers: {},
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 pb-20 lg:pb-0">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        completedCount={progress.completedModules.length}
        totalModules={materialsData.length}
        examAccuracy={progress.lastExamScore}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenFormulaSheet={() =>
          setModalState({ open: true, mode: 'formula-sheet', problem: null })
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-6">
        {/* Compact Context Banner */}
        <section className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono font-bold text-indigo-700 dark:text-cyan-400">
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              FI-1101 FISIKA DASAR IA · MINGGU 5 S.D. MINGGU 11
            </div>
            <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {activeTab === 'modules' && 'Visual Physics Studio — Materi Interaktif Minggu 05–11'}
              {activeTab === 'exam' && 'Simulasi UAS & CBT — Bank Soal Rubrik CPMK'}
              {activeTab === 'flashcards' && 'Flashcard Drill — 22 Kartu Konsep & Jebakan'}
              {activeTab === 'formulas' && 'Formula Vault & 4 Kalkulator Verifikasi'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {activeTab === 'modules' &&
                'Eksplorasi 7 lab fisika interaktif real-time, bedah anatomi rumus & syarat batas, skema FBD beranotasi, serta perbandingan visual Salah vs. Benar khas UAS FI-1101.'}
              {activeTab === 'exam' &&
                'Set A: 5 soal esai latihan Ujian 2 (100 poin + rubrik CPMK & diagram SVG) dan Set B: 7 soal drill tambahan mencakup seluruh silabus Minggu 5–11.'}
              {activeTab === 'flashcards' &&
                'Uji ingatan aktif 22 konsep, penurunan cepat, dan jebakan klasik ujian sebelum masuk ruang UAS.'}
              {activeTab === 'formulas' &&
                'Cari cepat 38 persamaan terverifikasi & 6 identitas trigonometri ujian, plus 4 kalkulator verifikasi langkah-demi-langkah.'}
            </p>
          </div>

          {activeTab === 'modules' && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('exam')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-colors"
              >
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                Simulasi UAS
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('flashcards')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Zap className="w-4 h-4 text-amber-500" aria-hidden="true" />
                Flashcard
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('formulas')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Calculator className="w-4 h-4 text-cyan-500" aria-hidden="true" />
                4 Solver
              </button>
            </div>
          )}
        </section>

        {/* Tab 1: Explorable Visual Physics Studio (Materi) */}
        {activeTab === 'modules' && (
          <MateriStudio
            modules={materialsData}
            completedModules={progress.completedModules}
            moduleChecks={progress.moduleChecks}
            onToggleComplete={toggleModuleComplete}
            onToggleSubCheck={toggleSubCheck}
          />
        )}

        {/* Tab 2: Simulasi UAS */}
        {activeTab === 'exam' && (
          <ExamSimulator
            bookmarkedQuestions={progress.bookmarkedQuestions}
            onToggleBookmark={toggleBookmark}
            checkedRubrics={progress.checkedRubrics}
            onToggleRubric={toggleRubric}
            essayQuickAnswers={progress.essayQuickAnswers}
            onEssayQuickAnswerChange={updateEssayQuickAnswer}
            practiceAnswers={progress.practiceAnswers}
            onPracticeAnswerChange={updatePracticeAnswer}
            scratchpad={progress.scratchpad}
            onScratchpadChange={(val) => setProgress((p) => ({ ...p, scratchpad: val }))}
            onOpenFormulaSheet={() =>
              setModalState({ open: true, mode: 'formula-sheet', problem: null })
            }
            onOpenSolutionModal={(problem) =>
              setModalState({ open: true, mode: 'solution', problem })
            }
            onExamSubmit={handleExamSubmit}
            onResetPractice={handleResetPractice}
          />
        )}

        {/* Tab 3: Flashcard Drill */}
        {activeTab === 'flashcards' && (
          <FlashcardDrill
            statusMap={progress.flashcardStatus}
            onUpdateStatus={updateFlashcardStatus}
          />
        )}

        {/* Tab 4: Formula Vault */}
        {activeTab === 'formulas' && <FormulaViewer />}
      </main>

      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-5 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            <strong className="text-slate-700 dark:text-slate-200">PhysCore IA</strong> · Final Exam Mastery &amp; CBT Simulation (FI-1101)
          </span>
          <span className="font-mono">KaTeX Bundled · Mobile-First PWA · Progres Tersimpan Lokal</span>
        </div>
      </footer>

      <SolutionModal
        open={modalState.open}
        mode={modalState.mode}
        problem={modalState.problem}
        checkedRubrics={progress.checkedRubrics}
        onToggleRubric={toggleRubric}
        onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default App;
