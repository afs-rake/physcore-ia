import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { PhysicsSlider, ReadoutCard, usePrefersReducedMotion } from '../StudioControls';

export const Lab09Osilasi: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [k, setK] = useState(50); // Soal 4 UAS default: k = 50 N/m
  const [m, setM] = useState(0.5); // Soal 4 UAS default: m = 0.5 kg
  const [amp, setAmp] = useState(0.1); // Soal 4 UAS default: A = 0.1 m
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [time, setTime] = useState(0.22);
  const [showV, setShowV] = useState(true);
  const [showA, setShowA] = useState(true);

  const omega = Math.sqrt(k / m);
  const period = (2 * Math.PI) / omega;
  const freq = 1 / period;

  // Instantaneous kinematics: x(t) = A cos(ωt)
  const phase = omega * time;
  const xNow = amp * Math.cos(phase);
  const vNow = -omega * amp * Math.sin(phase);
  const aNow = -omega * omega * xNow;

  const vMax = omega * amp;
  const aMax = omega * omega * amp;
  const eTotal = 0.5 * k * amp * amp;
  const ePot = 0.5 * k * xNow * xNow;
  const eKin = Math.max(0, eTotal - ePot);
  const epPct = eTotal > 0 ? (ePot / eTotal) * 100 : 0;
  const ekPct = 100 - epPct;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      // Slow slightly for visual clarity when ω is large
      const timeScale = omega > 8 ? 0.35 : 0.65;
      setTime((t) => (t + dt * timeScale) % (2 * period));
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, omega, period]);

  // Spring-Mass SVG geometry (440 x 116)
  const eqX = 240;
  const maxDispPx = 115;
  const blockX = eqX + (xNow / 0.25) * maxDispPx; // normalized to max slider 0.25 m
  const springStart = 32;
  const springEnd = blockX - 24;
  const coils = 10;
  const springPts: string[] = [`M ${springStart} 62`, `L ${springStart + 12} 62`];
  const coilSpan = Math.max(30, springEnd - (springStart + 24));
  for (let i = 0; i < coils; i++) {
    const xA = springStart + 12 + ((i + 0.25) / coils) * coilSpan;
    const xB = springStart + 12 + ((i + 0.75) / coils) * coilSpan;
    springPts.push(`L ${xA.toFixed(1)} 48`, `L ${xB.toFixed(1)} 76`);
  }
  springPts.push(`L ${springEnd - 10} 62`, `L ${springEnd} 62`);

  // Synchronized Waveform Plot (0 to 2T across x = 36..420)
  const plotX0 = 36;
  const plotW = 384;
  const plotMidY = 74;
  const plotAmpY = 48;

  const makeWavePath = (fn: (theta: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 96; i++) {
      const u = i / 96;
      const theta = u * 4 * Math.PI; // 2 full periods
      const px = plotX0 + u * plotW;
      const py = plotMidY - fn(theta) * plotAmpY;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const xCurve = makeWavePath((th) => Math.cos(th));
  const vCurve = makeWavePath((th) => -Math.sin(th));
  const aCurve = makeWavePath((th) => -Math.cos(th));

  const cursorU = (time % (2 * period)) / (2 * period);
  const cursorX = plotX0 + cursorU * plotW;
  const xDotY = plotMidY - Math.cos(phase) * plotAmpY;
  const vDotY = plotMidY - -Math.sin(phase) * plotAmpY;
  const aDotY = plotMidY - -Math.cos(phase) * plotAmpY;

  const vVecPx = vMax > 0 ? (vNow / vMax) * 52 : 0;
  const aVecPx = aMax > 0 ? (aNow / aMax) * 52 : 0;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setK(50);
              setM(0.5);
              setAmp(0.1);
            }}
            className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"
          >
            Preset Soal 4 UAS (k=50, m=0.5, A=0.1)
          </button>
          <button
            type="button"
            onClick={() => setShowV((v) => !v)}
            aria-pressed={showV}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
              showV
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-800 dark:text-cyan-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            v(t) (+π/2)
          </button>
          <button
            type="button"
            onClick={() => setShowA((v) => !v)}
            aria-pressed={showA}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
              showA
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-800 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            a(t) (Lawan π)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                Jeda
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Jalankan
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setTime(0)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            aria-label="Reset waktu osilasi ke nol"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 space-y-3">
          {/* Mass-Spring Live SVG */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-3 sm:p-4 space-y-3">
            <svg
              viewBox="0 0 440 118"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Animasi osilator massa pegas dengan vektor kecepatan dan gaya pemulih"
            >
              <defs>
                <marker id="m09Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
                </marker>
                <marker id="m09Rose" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
                </marker>
              </defs>

              {/* Wall & frictionless floor */}
              <rect x="18" y="22" width="14" height="72" rx="2" className="fill-slate-400 dark:fill-slate-600" />
              <line x1="18" y1="94" x2="420" y2="94" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />

              {/* Equilibrium x=0 & ±A ticks */}
              <line x1={eqX} y1="18" x2={eqX} y2="102" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={eqX} y="112" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]">x = 0</text>
              <line x1={eqX - (amp / 0.25) * maxDispPx} y1="88" x2={eqX - (amp / 0.25) * maxDispPx} y2="100" stroke="#6366f1" strokeWidth="2" />
              <text x={eqX - (amp / 0.25) * maxDispPx} y="112" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 font-mono text-[9px] font-bold">−A</text>
              <line x1={eqX + (amp / 0.25) * maxDispPx} y1="88" x2={eqX + (amp / 0.25) * maxDispPx} y2="100" stroke="#6366f1" strokeWidth="2" />
              <text x={eqX + (amp / 0.25) * maxDispPx} y="112" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 font-mono text-[9px] font-bold">+A</text>

              {/* Coiled spring */}
              <path d={springPts.join(' ')} fill="none" className="stroke-indigo-500 dark:stroke-indigo-400" strokeWidth="2.5" strokeLinejoin="round" />

              {/* Mass block */}
              <rect
                x={blockX - 24}
                y="38"
                width="48"
                height="54"
                rx="8"
                fill="#6366f1"
                fillOpacity="0.22"
                stroke="#6366f1"
                strokeWidth="2.5"
              />
              <text x={blockX} y="63" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">
                m
              </text>
              <text x={blockX} y="77" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[9px] font-semibold">
                {m.toFixed(1)} kg
              </text>

              {/* Velocity vector v */}
              {Math.abs(vVecPx) > 4 && (
                <g>
                  <line x1={blockX} y1="26" x2={blockX + vVecPx} y2="26" stroke="#06b6d4" strokeWidth="2.8" markerEnd="url(#m09Cyan)" />
                  <text x={blockX + vVecPx / 2} y="19" textAnchor="middle" fill="#06b6d4" className="font-mono text-[10px] font-bold">v</text>
                </g>
              )}

              {/* Restoring acceleration/force vector a */}
              {Math.abs(aVecPx) > 4 && (
                <g>
                  <line x1={blockX} y1="44" x2={blockX + aVecPx} y2="44" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#m09Rose)" />
                  <text x={blockX + aVecPx + (aVecPx > 0 ? 8 : -8)} y="47" textAnchor={aVecPx > 0 ? 'start' : 'end'} fill="#f43f5e" className="font-mono text-[10px] font-bold">a</text>
                </g>
              )}
            </svg>

            {/* Synchronized x(t), v(t), a(t) Waveform Plot */}
            <svg
              viewBox="0 0 440 148"
              className="w-full h-auto rounded-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
              role="img"
              aria-label="Grafik fase tersinkronisasi antara simpangan x, kecepatan v, dan percepatan a"
            >
              {/* Zero line & Period markers */}
              <line x1={plotX0} y1={plotMidY} x2={plotX0 + plotW} y2={plotMidY} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
              <line x1={plotX0} y1="16" x2={plotX0} y2="132" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
              <line x1={plotX0 + plotW / 2} y1="18" x2={plotX0 + plotW / 2} y2="130" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={plotX0 + plotW / 2} y="142" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">1 Periode (T)</text>
              <text x={plotX0 + plotW} y="142" textAnchor="end" className="fill-slate-500 font-mono text-[9px]">2T</text>

              {/* Curves */}
              <path d={xCurve} fill="none" stroke="#6366f1" strokeWidth="2.6" />
              {showV && <path d={vCurve} fill="none" stroke="#06b6d4" strokeWidth="2.1" strokeDasharray="6 3" />}
              {showA && <path d={aCurve} fill="none" stroke="#f43f5e" strokeWidth="1.8" strokeDasharray="3 3" />}

              {/* Live Time Cursor */}
              <line x1={cursorX} y1="16" x2={cursorX} y2="132" stroke="#f59e0b" strokeWidth="1.8" />
              <circle cx={cursorX} cy={xDotY} r="4.5" fill="#6366f1" stroke="#fff" strokeWidth="1.2" />
              {showV && <circle cx={cursorX} cy={vDotY} r="4" fill="#06b6d4" stroke="#fff" strokeWidth="1.2" />}
              {showA && <circle cx={cursorX} cy={aDotY} r="4" fill="#f43f5e" stroke="#fff" strokeWidth="1.2" />}

              {/* Legend */}
              <text x="44" y="24" fill="#6366f1" className="font-mono text-[10px] font-bold">― x(t)</text>
              {showV && <text x="98" y="24" fill="#06b6d4" className="font-mono text-[10px] font-bold">╌ v(t) (+π/2)</text>}
              {showA && <text x="192" y="24" fill="#f43f5e" className="font-mono text-[10px] font-bold">┈ a(t) (π)</text>}
            </svg>

            {/* Animated Energy Swap Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="font-bold text-cyan-700 dark:text-cyan-400">Ek = {eKin.toFixed(3)} J ({ekPct.toFixed(0)}%)</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">E_total = {eTotal.toFixed(3)} J (Konstan!)</span>
                <span className="font-bold text-amber-700 dark:text-amber-400">Ep = {ePot.toFixed(3)} J ({epPct.toFixed(0)}%)</span>
              </div>
              <div className="h-3.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                <div className="h-full bg-cyan-500" style={{ width: `${ekPct}%` }} />
                <div className="h-full bg-amber-500" style={{ width: `${epPct}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Controls + Pegas vs Bandul Card */}
        <div className="xl:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-4 space-y-3">
            <PhysicsSlider
              label="Konstanta Pegas"
              symbol="k"
              value={k}
              min={10}
              max={100}
              step={5}
              valueFormatter={(v) => `${v} N/m`}
              onChange={setK}
              accent="indigo"
            />
            <PhysicsSlider
              label="Massa Balok"
              symbol="m"
              value={m}
              min={0.2}
              max={4.0}
              step={0.1}
              valueFormatter={(v) => `${v.toFixed(1)} kg`}
              onChange={setM}
              accent="cyan"
            />
            <PhysicsSlider
              label="Amplitudo"
              symbol="A"
              value={amp}
              min={0.05}
              max={0.25}
              step={0.01}
              valueFormatter={(v) => `${v.toFixed(2)} m`}
              onChange={setAmp}
              accent="amber"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ReadoutCard label="ω = √(k/m)" value={`${omega.toFixed(2)} rad/s`} sublabel={`f = ${freq.toFixed(2)} Hz`} tone="indigo" />
            <ReadoutCard label="Periode T" value={`${period.toFixed(2)} s`} sublabel="Tak bergantung A!" tone="cyan" />
            <ReadoutCard label="v_max = ωA" value={`${vMax.toFixed(2)} m/s`} tone="emerald" />
            <ReadoutCard label="a_max = ω²A" value={`${aMax.toFixed(1)} m/s²`} tone="rose" />
          </div>

          {/* Quick Visual Comparison: Pegas vs Bandul Sederhana */}
          <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-indigo-950/25 p-3.5 space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
              Komparasi Cepat: Pegas vs. Bandul
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl p-2.5 bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800">
                <div className="font-bold text-cyan-700 dark:text-cyan-400">Pegas Ideal</div>
                <div className="font-mono text-[11px] font-bold text-slate-900 dark:text-white mt-0.5">ω = √(k / m)</div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                  Bergantung massa <strong>m</strong>; tak bergantung <strong>g</strong>.
                </p>
              </div>
              <div className="rounded-xl p-2.5 bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800">
                <div className="font-bold text-amber-700 dark:text-amber-400">Bandul Sederhana</div>
                <div className="font-mono text-[11px] font-bold text-slate-900 dark:text-white mt-0.5">ω = √(g / L)</div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                  Massa <strong>m saling coret</strong>! Butuh sudut kecil.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
