export type TabId = 'modules' | 'exam' | 'flashcards' | 'formulas';

export type ModuleCategory =
  | 'Momentum Linear'
  | 'Dinamika Rotasi I'
  | 'Dinamika Rotasi II'
  | 'Elastisitas'
  | 'Osilasi (GHS)'
  | 'Gelombang Mekanik'
  | 'Mekanika Fluida';

export interface KeyFormula {
  label: string;
  latex: string;
  condition?: string;
}

export interface ModuleVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export type SymbolAccent = 'cyan' | 'indigo' | 'emerald' | 'amber' | 'rose';

export interface FormulaPart {
  symbol: string;
  meaning: string;
  unit: string;
  accent: SymbolAccent;
}

export interface FormulaDissection {
  id: string;
  title: string;
  latex: string;
  boundaryCondition: string;
  boundaryTone: 'emerald' | 'amber' | 'cyan';
  derivationFlow: string[];
  parts: FormulaPart[];
}

export interface ExamTrapPair {
  id: string;
  title: string;
  wrongLabel: string;
  wrongBody: string;
  wrongLatex?: string;
  rightLabel: string;
  rightBody: string;
  rightLatex?: string;
}

export interface FbdCaseInfo {
  title: string;
  subtitle: string;
  coordinateNote: string;
  vectorLegend: {
    symbol: string;
    label: string;
    colorHex: string;
  }[];
  secondaryNote?: string;
}

export interface ModuleItem {
  id: string;
  number: string;
  weekNumber: string;
  shortTitle: string;
  chapterCode: string;
  title: string;
  subtitle: string;
  category: ModuleCategory;
  examWeight: string;
  estimatedMinutes: number;
  phenomena: string[];
  overview: string;
  visualLabTitle: string;
  visualLabSubtitle: string;
  visualLabInsight: string;
  coreConcepts: {
    heading: string;
    body: string;
    formula?: string;
  }[];
  formulaDissections: FormulaDissection[];
  keyFormulas: KeyFormula[];
  variables: ModuleVariable[];
  inertiaTable?: {
    shape: string;
    axis: string;
    formula: string;
  }[];
  fbdCase: FbdCaseInfo;
  playbook: string[];
  examTraps: string[];
  examTrapPairs: ExamTrapPair[];
  workedMicroExample: {
    prompt: string;
    solution: string;
  };
}

export interface FormulaEntry {
  id: string;
  title: string;
  category: ModuleCategory | 'Trigonometri Ujian';
  latex: string;
  variables: { symbol: string; meaning: string; unit?: string }[];
  condition?: string;
  tags: string[];
  highYield?: boolean;
}

export interface RubricStep {
  id: string;
  label: string;
  points: number;
  latex?: string;
}

export interface EssaySubPart {
  partLabel: string;
  maxPoints: number;
  cpmk: string;
  prompt: string;
  quickCheckLabel?: string;
  quickCheckUnit?: string;
  numericAnswer?: { value: number; tolerance: number };
  solutionSteps: string[];
  alternativeSolution?: string[];
  rubricNote?: string;
  rubricSteps: RubricStep[];
}

export type DiagramId =
  | 'inclined-cylinder'
  | 'inclined-cylinder-fbd'
  | 'non-homogeneous-beam'
  | 'cylinder-immersion'
  | 'spring-block-shm'
  | 'standing-wave-plots';

export interface AuthenticEssayProblem {
  id: string;
  number: number;
  title: string;
  sourceLabel: string;
  category: ModuleCategory;
  totalPoints: number;
  difficulty: 'Menengah' | 'Tantangan UAS' | 'Klasik FI-1101';
  statement: string;
  givenData: string[];
  problemDiagram?: DiagramId;
  solutionDiagram?: DiagramId;
  parts: EssaySubPart[];
}

export interface PracticeQuestion {
  id: string;
  number: number;
  type: 'mcq' | 'short';
  category: ModuleCategory;
  difficulty: 'Dasar' | 'Menengah' | 'Level UAS';
  cpmk: string;
  points: number;
  prompt: string;
  options?: { key: string; text: string }[];
  correctOption?: string;
  shortAnswer?: {
    expectedValue: number;
    tolerance: number;
    unit: string;
    displayAnswer: string;
  };
  hint: string;
  explanationSteps: string[];
}

export interface FlashcardItem {
  id: string;
  category: ModuleCategory;
  kind: 'Konsep' | 'Hitung Cepat' | 'Jebakan UAS' | 'Errata & Detail';
  frontPrompt: string;
  frontFormula?: string;
  backAnswer: string;
  backFormula?: string;
  keyTakeaway: string;
}

export type FlashcardConfidence = 'mastered' | 'review' | 'unseen';

export interface StoredProgress {
  completedModules: string[];
  moduleChecks: Record<string, boolean>;
  bookmarkedQuestions: string[];
  checkedRubrics: Record<string, boolean>;
  essayQuickAnswers: Record<string, string>;
  practiceAnswers: Record<string, string>;
  lastExamScore: number | null;
  examAttempts: number;
  flashcardStatus: Record<string, FlashcardConfidence>;
  scratchpad: string;
}
