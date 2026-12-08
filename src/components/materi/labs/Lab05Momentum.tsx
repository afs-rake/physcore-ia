import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { PhysicsSlider, ReadoutCard, usePrefersReducedMotion } from '../StudioControls';

const X1_START = 120;
const X2_START = 330;
const CART_HALF = 26;
const PX_PER_METER = 24;

export const Lab05Momentum: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [m1, setM1] = useState(2.0);
  const [m2, setM2] = useState(4.0);
  const [v1Init, setV1Init] = useState(6.0);
  const [v2Init, setV2Init] = useState(0.0);
  const [e, setE] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [tSim, setTSim] = useState(0.45);

  // Analytical post-collision velocities
  const v1Final = ((m1 - e * m2) * v1Init + (1 + e) * m2 * v2Init) / (m1 + m2);
  const v2Final = ((m2 - e * m1) * v2Init + (1 + e) * m1 * v1Init) / (m1 + m2);

  const pTotal = m1 * v1Init + m2 * v2Init;
  const vCom = pTotal / (m1 + m2);
  const ekInit = 0.5 * m1 * v1Init * v1Init + 0.5 * m2 * v2Init * v2Init;
  const ekFinal = 0.5 * m1 * v1Final * v1Final + 0.5 * m2 * v2Final * v2Final;
  const ekLoss = Math.max(0, ekInit - ekFinal);
  const ekLossPct = ekInit > 0.001 ? (ekLoss / ekInit) * 100 : 0;
  const impulseMag = Math.abs(m1 * (v1Final - v1Init));

  // Exact collision time (gap = X2_START - X1_START - 2*CART_HALF = 158 px)
  const relSpeedPx = (v1Init - v2Init) * PX_PER_METER;
  const tCollide = relSpeedPx > 1 ? (X2_START - X1_START - 2 * CART_HALF) / relSpeedPx : Infinity;
  const loopDuration = Number.isFinite(tCollide) ? Math.min(6.5, tCollide + 2.4) : 4.0;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;
      setTSim((prev) => {
        const next = prev + dt;
        return next > loopDuration ? 0 : next;
      });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, loopDuration]);

  const resetSim = (autoPlay?: boolean) => {
    setTSim(0);
    if (autoPlay !== undefined) setIsPlaying(autoPlay);
  };

  // Compute exact cart positions & velocities at tSim
  const tEff = tSim % loopDuration;
  const collided = tEff >= tCollide;
  let rawX1: number;
  let rawX2: number;
  let curV1: number;
  let curV2: number;
  let flash = 0;

  if (!collided) {
    rawX1 = X1_START + v1Init * PX_PER_METER * tEff;
    rawX2 = X2_START + v2Init * PX_PER_METER * tEff;
    curV1 = v1Init;
    curV2 = v2Init;
  } else {
    const dtPost = tEff - tCollide;
    const x1Col = X1_START + v1Init * PX_PER_METER * tCollide;
    const x2Col = X2_START + v2Init * PX_PER_METER * tCollide;
    rawX1 = x1Col + v1Final * PX_PER_METER * dtPost;
    rawX2 = x2Col + v2Final * PX_PER_METER * dtPost;
    curV1 = v1Final;
    curV2 = v2Final;
    flash = Math.max(0, 1 - dtPost * 3.2);
  }

  const sim = {
    x1: Math.max(32, Math.min(488, rawX1)),
    x2: Math.max(32, Math.min(488, rawX2)),
    v1: curV1,
    v2: curV2,
    collided,
    flash,
  };

  const xCom = (m1 * sim.x1 + m2 * sim.x2) / (m1 + m2);
  const currentEk = sim.collided ? ekFinal : ekInit;
  const ekBarPct = ekInit > 0.001 ? (currentEk / ekInit) * 100 : 100;
  const collisionLabel =
    e === 0
      ? 'Tak Lenting Sama Sekali (Menempel)'
      : e === 1
      ? 'Lenting Sempurna (Ek Kekal)'
      : 'Lenting Sebagian';

  // Vector arrow helper
  const arrowLen = (v: number) => Math.max(-68, Math.min(68, v * 8.5));
  const v1Arrow = arrowLen(sim.v1);
  const v2Arrow = arrowLen(sim.v2);

  // Bell curve F(t) scaled by impulseMag
  const peakNorm = Math.min(1, impulseMag / 48);
  const peakY = 98 - peakNorm * 72;
  const avgY = 98 - peakNorm * 44;

  return (
    <div className="space-y-4">
      {/* Top Toolbar: Presets & Play/Pause */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setM1(2);
              setM2(4);
              setV1Init(6);
              setV2Init(0);
              setE(1);
            }}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-500/25 transition-colors"
          >
            Lenting (e=1)
          </button>
          <button
            type="button"
            onClick={() => {
              setM1(2);
              setM2(4);
              setV1Init(6);
              setV2Init(0);
              setE(0);
            }}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-800 dark:text-rose-300 border border-rose-500/25 transition-colors"
          >
            Menempel (e=0)
          </button>
          <button
            type="button"
            onClick={() => {
              setM1(3);
              setM2(3);
              setV1Init(6);
              setV2Init(0);
              setE(1);
            }}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border border-indigo-500/25 transition-colors"
          >
            m₁ = m₂ (Tukar Laju)
          </button>
          <button
            type="button"
            onClick={() => {
              setM1(2);
              setM2(3);
              setV1Init(5);
              setV2Init(-4);
              setE(0.5);
            }}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/25 transition-colors"
          >
            Adu Kepala (e=0.5)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-colors"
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
            onClick={() => resetSim(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300/80 dark:hover:bg-slate-700 transition-colors"
            aria-label="Ulangi simulasi tumbukan"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Bento Grid: Left Track + Impulse Curve, Right Controls */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 space-y-3">
          {/* 1D Collision Sandbox SVG */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
                Lintasan Licin 1D · {sim.collided ? 'SETELAH TUMBUKAN' : 'SEBELUM TUMBUKAN'}
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                {collisionLabel}
              </span>
            </div>

            <svg
              viewBox="0 0 520 170"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Simulasi tumbukan satu dimensi dua kereta dengan vektor kecepatan dan pusat massa"
            >
              <defs>
                <marker id="m05Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
                </marker>
                <marker id="m05Indigo" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#6366f1" />
                </marker>
                <marker id="m05Amber" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Coordinate ruler grid */}
              {[80, 170, 260, 350, 440].map((gx) => (
                <line
                  key={gx}
                  x1={gx}
                  y1={24}
                  x2={gx}
                  y2={132}
                  className="stroke-slate-200 dark:stroke-slate-800/80"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              ))}

              {/* Track surface */}
              <line
                x1="20"
                y1="132"
                x2="500"
                y2="132"
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth="3"
              />
              <text
                x="492"
                y="148"
                textAnchor="end"
                className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
              >
                +x (kanan) →
              </text>

              {/* Impact flash */}
              {sim.flash > 0.05 && (
                <circle
                  cx={(sim.x1 + sim.x2) / 2}
                  cy="98"
                  r={14 + (1 - sim.flash) * 28}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  opacity={sim.flash}
                />
              )}

              {/* COM Track Marker */}
              <g transform={`translate(${Math.max(30, Math.min(490, xCom))}, 0)`}>
                <line
                  x1="0"
                  y1="30"
                  x2="0"
                  y2="132"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle cx="0" cy="30" r="5" fill="#f59e0b" />
                <text
                  x="0"
                  y="19"
                  textAnchor="middle"
                  fill="#f59e0b"
                  className="font-mono text-[10px] font-bold"
                >
                  COM ({vCom.toFixed(1)} m/s)
                </text>
              </g>

              {/* Cart 1 */}
              <g transform={`translate(${sim.x1}, 84)`}>
                <rect
                  x={-CART_HALF}
                  y="-16"
                  width={CART_HALF * 2}
                  height="38"
                  rx="8"
                  fill="#06b6d4"
                  fillOpacity="0.22"
                  stroke="#06b6d4"
                  strokeWidth="2.5"
                />
                <circle cx="-14" cy="27" r="6" className="fill-slate-700 dark:fill-slate-300" />
                <circle cx="14" cy="27" r="6" className="fill-slate-700 dark:fill-slate-300" />
                <text
                  x="0"
                  y="2"
                  textAnchor="middle"
                  className="fill-slate-900 dark:fill-white font-mono text-[12px] font-bold"
                >
                  m₁
                </text>
                <text
                  x="0"
                  y="16"
                  textAnchor="middle"
                  className="fill-cyan-800 dark:fill-cyan-300 font-mono text-[10px] font-semibold"
                >
                  {m1.toFixed(1)} kg
                </text>
                {Math.abs(v1Arrow) > 3 && (
                  <g>
                    <line
                      x1="0"
                      y1="-26"
                      x2={v1Arrow}
                      y2="-26"
                      stroke="#06b6d4"
                      strokeWidth="3"
                      markerEnd="url(#m05Cyan)"
                    />
                    <text
                      x={v1Arrow / 2}
                      y="-33"
                      textAnchor="middle"
                      className="fill-cyan-700 dark:fill-cyan-300 font-mono text-[11px] font-bold"
                    >
                      {sim.v1 >= 0 ? `+${sim.v1.toFixed(1)}` : sim.v1.toFixed(1)} m/s
                    </text>
                  </g>
                )}
              </g>

              {/* Cart 2 */}
              <g transform={`translate(${sim.x2}, 84)`}>
                <rect
                  x={-CART_HALF}
                  y="-16"
                  width={CART_HALF * 2}
                  height="38"
                  rx="8"
                  fill="#6366f1"
                  fillOpacity="0.22"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                />
                <circle cx="-14" cy="27" r="6" className="fill-slate-700 dark:fill-slate-300" />
                <circle cx="14" cy="27" r="6" className="fill-slate-700 dark:fill-slate-300" />
                <text
                  x="0"
                  y="2"
                  textAnchor="middle"
                  className="fill-slate-900 dark:fill-white font-mono text-[12px] font-bold"
                >
                  m₂
                </text>
                <text
                  x="0"
                  y="16"
                  textAnchor="middle"
                  className="fill-indigo-800 dark:fill-indigo-300 font-mono text-[10px] font-semibold"
                >
                  {m2.toFixed(1)} kg
                </text>
                {Math.abs(v2Arrow) > 3 && (
                  <g>
                    <line
                      x1="0"
                      y1="-26"
                      x2={v2Arrow}
                      y2="-26"
                      stroke="#6366f1"
                      strokeWidth="3"
                      markerEnd="url(#m05Indigo)"
                    />
                    <text
                      x={v2Arrow / 2}
                      y="-33"
                      textAnchor="middle"
                      className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[11px] font-bold"
                    >
                      {sim.v2 >= 0 ? `+${sim.v2.toFixed(1)}` : sim.v2.toFixed(1)} m/s
                    </text>
                  </g>
                )}
              </g>
            </svg>

            {/* Live Conservation Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    p_total (SELALU KEKAL)
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {pTotal.toFixed(2)} kg·m/s
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: '100%' }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Sebelum = {pTotal.toFixed(2)} · Sesudah = {(m1 * v1Final + m2 * v2Final).toFixed(2)} kg·m/s
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="font-bold text-amber-700 dark:text-amber-400">
                    Energi Kinetik (Ek)
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {currentEk.toFixed(1)} / {ekInit.toFixed(1)} J
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-rose-500/25 dark:bg-rose-500/20 overflow-hidden flex">
                  <div
                    className="h-full bg-cyan-500 transition-all duration-300"
                    style={{ width: `${Math.max(0, Math.min(100, ekBarPct))}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  {ekLoss > 0.05
                    ? `Hilang ΔEk = −${ekLoss.toFixed(1)} J (${ekLossPct.toFixed(0)}% jadi panas/bunyi)`
                    : 'ΔEk = 0 J (100% energi kinetik kekal!)'}
                </p>
              </div>
            </div>
          </div>

          {/* F(t) Impulse Area Visual */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Kurva Gaya–Waktu F(t) ⇒ Luas = Impuls |J| = |Δp|
              </span>
              <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                |J| = {impulseMag.toFixed(2)} N·s
              </span>
            </div>
            <svg
              viewBox="0 0 460 116"
              className="w-full h-auto"
              role="img"
              aria-label="Grafik luas kurva gaya terhadap waktu sama dengan impuls"
            >
              {/* Axes */}
              <line x1="38" y1="98" x2="436" y2="98" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
              <line x1="38" y1="14" x2="38" y2="98" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x="28" y="22" textAnchor="end" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px] font-bold">F(t)</text>
              <text x="438" y="102" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px] font-bold">t</text>

              {/* Equivalent F_avg rectangle */}
              <rect
                x="130"
                y={avgY}
                width="170"
                height={98 - avgY}
                fill="#6366f1"
                fillOpacity="0.14"
                stroke="#6366f1"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x="308"
                y={avgY + 4}
                className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[10px] font-bold"
              >
                F_avg · Δt
              </text>

              {/* Smooth impulse bell curve */}
              <path
                d={`M 95 98 C 145 98, 175 ${peakY}, 215 ${peakY} C 255 ${peakY}, 285 98, 335 98 Z`}
                fill="#f59e0b"
                fillOpacity="0.28"
                stroke="#f59e0b"
                strokeWidth="2.5"
              />
              <text
                x="215"
                y={Math.min(86, peakY + 26)}
                textAnchor="middle"
                className="fill-amber-900 dark:fill-amber-200 font-mono text-[11px] font-extrabold"
              >
                Luas = ∫F dt = {impulseMag.toFixed(1)} N·s
              </text>
              <text x="130" y="111" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px]">t_i</text>
              <text x="300" y="111" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px]">t_f</text>
            </svg>
          </div>
        </div>

        {/* Right Controls & Telemetry */}
        <div className="xl:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-4 space-y-3">
            <PhysicsSlider
              label="Koefisien Restitusi"
              symbol="e"
              value={e}
              min={0}
              max={1}
              step={0.05}
              valueFormatter={(v) => v.toFixed(2)}
              onChange={setE}
              accent="amber"
            />
            <PhysicsSlider
              label="Massa Kereta 1"
              symbol="m_1"
              value={m1}
              min={1}
              max={8}
              step={0.5}
              unit="kg"
              valueFormatter={(v) => `${v.toFixed(1)} kg`}
              onChange={setM1}
              accent="cyan"
            />
            <PhysicsSlider
              label="Kecepatan Awal 1"
              symbol="v_{1i}"
              value={v1Init}
              min={1}
              max={10}
              step={0.5}
              valueFormatter={(v) => `+${v.toFixed(1)} m/s`}
              onChange={setV1Init}
              accent="cyan"
            />
            <PhysicsSlider
              label="Massa Kereta 2"
              symbol="m_2"
              value={m2}
              min={1}
              max={8}
              step={0.5}
              unit="kg"
              valueFormatter={(v) => `${v.toFixed(1)} kg`}
              onChange={setM2}
              accent="indigo"
            />
            <PhysicsSlider
              label="Kecepatan Awal 2"
              symbol="v_{2i}"
              value={v2Init}
              min={-8}
              max={4}
              step={0.5}
              valueFormatter={(v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)} m/s`}
              onChange={setV2Init}
              accent="indigo"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ReadoutCard
              label="v₁ Akhir"
              value={`${v1Final >= 0 ? '+' : ''}${v1Final.toFixed(2)} m/s`}
              sublabel={v1Final < 0 ? 'Memantul ke kiri' : 'Maju ke kanan'}
              tone="cyan"
            />
            <ReadoutCard
              label="v₂ Akhir"
              value={`${v2Final >= 0 ? '+' : ''}${v2Final.toFixed(2)} m/s`}
              sublabel={e === 0 ? 'Menempel dgn m₁' : 'Terlontar'}
              tone="indigo"
            />
            <ReadoutCard
              label="v_com Konstan"
              value={`${vCom >= 0 ? '+' : ''}${vCom.toFixed(2)} m/s`}
              tone="amber"
            />
            <ReadoutCard
              label="Hilang ΔEk"
              value={`−${ekLoss.toFixed(1)} J`}
              sublabel={`${ekLossPct.toFixed(0)}% dari awal`}
              tone={ekLoss > 0.05 ? 'rose' : 'emerald'}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
