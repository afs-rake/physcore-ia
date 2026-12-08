import React, { useEffect, useMemo, useState } from 'react';
import {
  RotateCw,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Keyboard,
} from 'lucide-react';
import { flashcardsData } from '../data/flashcardsData';
import type { FlashcardConfidence, ModuleCategory } from '../types/physics';
import { MathTex, MathText } from './MathTex';

interface FlashcardDrillProps {
  statusMap: Record<string, FlashcardConfidence>;
  onUpdateStatus: (id: string, status: FlashcardConfidence) => void;
}

const CATEGORIES: ('Semua' | ModuleCategory)[] = [
  'Semua',
  'Momentum Linear',
  'Dinamika Rotasi I',
  'Dinamika Rotasi II',
  'Elastisitas',
  'Osilasi (GHS)',
  'Gelombang Mekanik',
  'Mekanika Fluida',
];

export const FlashcardDrill: React.FC<FlashcardDrillProps> = ({ statusMap, onUpdateStatus }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ModuleCategory>('Semua');
  const [onlyReview, setOnlyReview] = useState(false);
  const [orderSeed, setOrderSeed] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const deck = useMemo(() => {
    const filtered = flashcardsData.filter((card) => {
      if (selectedCategory !== 'Semua' && card.category !== selectedCategory) return false;
      if (onlyReview && statusMap[card.id] === 'mastered') return false;
      return true;
    });
    if (orderSeed === 0) return filtered;
    // Deterministic Fisher-Yates shuffle based on seed
    const arr = [...filtered];
    let s = orderSeed * 9301 + 49297;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [selectedCategory, onlyReview, orderSeed, statusMap]);

  const safeIdx = Math.min(currentIdx, Math.max(0, deck.length - 1));
  const activeCard = deck[safeIdx];

  const masteredCount = flashcardsData.filter((c) => statusMap[c.id] === 'mastered').length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        setIsFlipped(false);
        setCurrentIdx((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
      } else if (e.code === 'ArrowLeft') {
        setIsFlipped(false);
        setCurrentIdx((i) => (deck.length > 0 ? (i - 1 + deck.length) % deck.length : 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deck.length]);

  const goNext = () => {
    setIsFlipped(false);
    setCurrentIdx((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
  };

  const goPrev = () => {
    setIsFlipped(false);
    setCurrentIdx((i) => (deck.length > 0 ? (i - 1 + deck.length) % deck.length : 0));
  };

  const markCard = (status: FlashcardConfidence) => {
    if (!activeCard) return;
    onUpdateStatus(activeCard.id, status);
    if (deck.length > 1) {
      setIsFlipped(false);
      setCurrentIdx((i) => (i + 1) % deck.length);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter & Stats Header */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
              Flashcard Drill — Uji Konsep & Hitung Cepat
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Dikuasai:{' '}
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {masteredCount}/{flashcardsData.length} kartu
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOnlyReview((v) => !v);
                setCurrentIdx(0);
                setIsFlipped(false);
              }}
              aria-pressed={onlyReview}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                onlyReview
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Belum Dikuasai Saja
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderSeed((s) => s + 1);
                setCurrentIdx(0);
                setIsFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              Acak Kartu
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentIdx(0);
                  setIsFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                  active
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 3D Card Stage */}
      {!activeCard ? (
        <div className="glass-card rounded-2xl p-10 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-emerald-500 mx-auto" aria-hidden="true" />
          <p className="text-base font-bold text-slate-900 dark:text-white">
            Semua kartu di kategori ini sudah Anda kuasai!
          </p>
          <button
            type="button"
            onClick={() => {
              setOnlyReview(false);
              setSelectedCategory('Semua');
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
          >
            Tampilkan Semua Kartu
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          {/* Card Progress Bar */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>
              Kartu {safeIdx + 1} dari {deck.length}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
              Spasi: Balik · ←/→: Navigasi
            </span>
          </div>

          {/* 3D Flip Container */}
          <div className="perspective-1000 w-full max-w-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setIsFlipped((f) => !f);
              }}
              aria-label="Ketuk untuk membalik kartu flashcard"
              className={`grid grid-cols-1 touch-manipulation min-h-[300px] sm:min-h-[340px] w-full max-w-full cursor-pointer transition-transform duration-500 transform-style-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div
                className={`col-start-1 row-start-1 w-full min-w-0 max-w-full overflow-hidden backface-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-glass-light dark:shadow-glass rounded-2xl p-5 sm:p-8 flex flex-col justify-between ${
                  isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                      {activeCard.category}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                        activeCard.kind === 'Jebakan UAS'
                          ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          : activeCard.kind === 'Hitung Cepat'
                          ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {activeCard.kind}
                    </span>
                  </div>
                  {statusMap[activeCard.id] === 'mastered' && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Dikuasai
                    </span>
                  )}
                </div>

                <div className="my-auto py-6 text-center space-y-4 min-w-0 w-full">
                  <div className="text-base sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed break-words">
                    <MathText text={activeCard.frontPrompt} />
                  </div>
                  {activeCard.frontFormula && (
                    <div className="max-w-full overflow-x-auto text-sm sm:text-base">
                      <MathTex math={activeCard.frontFormula} display />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  <RotateCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Ketuk kartu atau tekan Spasi untuk melihat jawaban</span>
                </div>
              </div>

              {/* Back Face */}
              <div
                className={`col-start-1 row-start-1 w-full min-w-0 max-w-full overflow-hidden backface-hidden rotate-y-180 bg-white dark:bg-slate-900 border border-emerald-500/40 shadow-glass-light dark:shadow-glass rounded-2xl p-5 sm:p-8 flex flex-col justify-between ${
                  !isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 truncate">
                    Jawaban & Penurunan Cepat
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                    {activeCard.category}
                  </span>
                </div>

                <div className="my-auto py-4 space-y-3.5 min-w-0 w-full">
                  <div className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed text-center break-words">
                    <MathText text={activeCard.backAnswer} />
                  </div>
                  {activeCard.backFormula && (
                    <div className="w-full max-w-full px-3 sm:px-4 py-2.5 rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-indigo-950 dark:text-cyan-200 overflow-x-auto text-[13px] sm:text-base">
                      <MathTex math={activeCard.backFormula} display />
                    </div>
                  )}
                  <div className="rounded-xl p-3 bg-indigo-500/10 border border-indigo-500/20 text-xs sm:text-sm text-indigo-900 dark:text-indigo-200 text-center break-words">
                    <strong>Key Takeaway:</strong> <MathText text={activeCard.keyTakeaway} />
                  </div>
                </div>

                <div className="text-center text-xs text-slate-500 dark:text-slate-400">
                  Ketuk lagi untuk kembali ke pertanyaan
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-2.5 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
            {/* Prev / Flip / Next Row on Mobile */}
            <div className="grid grid-cols-3 sm:contents gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="touch-manipulation inline-flex items-center justify-center gap-1 px-2.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold glass-card hover:border-cyan-500/50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="sm:hidden">Kembali</span>
                <span className="hidden sm:inline">Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="touch-manipulation sm:hidden inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl text-xs font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Balik
              </button>

              <button
                type="button"
                onClick={goNext}
                className="touch-manipulation sm:order-last inline-flex items-center justify-center gap-1 px-2.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold glass-card hover:border-cyan-500/50 transition-colors"
              >
                <span className="sm:hidden">Lanjut</span>
                <span className="hidden sm:inline">Berikutnya</span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => markCard('review')}
                className="touch-manipulation inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 border border-amber-500/30 transition-colors"
              >
                <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                Perlu Review
              </button>
              <button
                type="button"
                onClick={() => markCard('mastered')}
                className="touch-manipulation inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                Sudah Kuasai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
