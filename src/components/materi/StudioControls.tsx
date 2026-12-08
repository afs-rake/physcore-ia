import React, { useEffect, useId, useState } from 'react';
import { MathTex } from '../MathTex';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

interface PhysicsSliderProps {
  label: string;
  symbol?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  valueFormatter?: (v: number) => string;
  onChange: (v: number) => void;
  accent?: 'cyan' | 'indigo' | 'emerald' | 'amber' | 'rose';
}

const ACCENT_HEX: Record<NonNullable<PhysicsSliderProps['accent']>, string> = {
  cyan: '#06b6d4',
  indigo: '#6366f1',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
};

export const PhysicsSlider: React.FC<PhysicsSliderProps> = ({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit = '',
  valueFormatter,
  onChange,
  accent = 'cyan',
}) => {
  const id = useId();
  const formatted = valueFormatter ? valueFormatter(value) : `${value}${unit ? ` ${unit}` : ''}`;
  const pct = max === min ? 0 : Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const color = ACCENT_HEX[accent];

  return (
    <div className="space-y-0.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <label
          htmlFor={id}
          className="font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 min-w-0"
        >
          {symbol && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-indigo-700 dark:text-cyan-300 font-mono text-[11px] shrink-0">
              <MathTex math={symbol} />
            </span>
          )}
          <span className="truncate">{label}</span>
        </label>
        <span className="font-mono font-bold text-slate-900 dark:text-white shrink-0 tabular-nums">
          {formatted}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={formatted}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="physics-slider"
        style={
          {
            '--slider-progress': `${pct}%`,
            '--slider-fill-color': color,
            '--slider-thumb-color': color,
          } as React.CSSProperties
        }
      />
    </div>
  );
};

interface ReadoutCardProps {
  label: string;
  value: string;
  sublabel?: string;
  tone?: 'slate' | 'cyan' | 'indigo' | 'emerald' | 'amber' | 'rose';
}

const TONE_MAP: Record<NonNullable<ReadoutCardProps['tone']>, string> = {
  slate:
    'bg-white/90 dark:bg-slate-900/90 border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-white',
  cyan:
    'bg-cyan-50/80 dark:bg-cyan-950/35 border-cyan-300/60 dark:border-cyan-500/30 text-cyan-900 dark:text-cyan-200',
  indigo:
    'bg-indigo-50/80 dark:bg-indigo-950/35 border-indigo-300/60 dark:border-indigo-500/30 text-indigo-900 dark:text-indigo-200',
  emerald:
    'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-300/60 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200',
  amber:
    'bg-amber-50/80 dark:bg-amber-950/35 border-amber-300/60 dark:border-amber-500/30 text-amber-900 dark:text-amber-200',
  rose:
    'bg-rose-50/80 dark:bg-rose-950/35 border-rose-300/60 dark:border-rose-500/30 text-rose-900 dark:text-rose-200',
};

export const ReadoutCard: React.FC<ReadoutCardProps> = ({
  label,
  value,
  sublabel,
  tone = 'slate',
}) => (
  <div className={`rounded-xl border px-3 py-2.5 min-w-0 ${TONE_MAP[tone]}`}>
    <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider opacity-80 truncate">
      {label}
    </div>
    <div className="text-sm sm:text-base font-mono font-extrabold tabular-nums mt-0.5 truncate">
      {value}
    </div>
    {sublabel && <div className="text-[11px] opacity-75 truncate mt-0.5">{sublabel}</div>}
  </div>
);
