import React, { useState } from 'react';
import { PhysicsSlider, ReadoutCard } from '../StudioControls';

const FLUID_DENSITY = 1000; // air (kg/m³)
const G = 10; // m/s² (standar Ujian FI-1101)
const P0 = 100000; // 1 atm = 10^5 Pa

// Soal 3 UAS Cylinder Specs: A = 10 cm² = 10^-3 m², H = 10 cm = 0.1 m ⇒ V = 10^-4 m³
const CYL_AREA = 0.001; // m²
const CYL_HEIGHT = 0.1; // m
const CYL_VOL = CYL_AREA * CYL_HEIGHT; // 1e-4 m³

const SOLID_MATERIALS = [
  { name: 'Baja (Soal 3 UAS)', rho: 8000 },
  { name: 'Aluminium', rho: 2700 },
  { name: 'Es (Mengapung)', rho: 900 },
  { name: 'Kayu (Mengapung)', rho: 600 },
];

export const Lab11Fluida: React.FC = () => {
  // depthCm: bottom of cylinder relative to water surface (-6 cm = in air, 5 cm = half submerged, 10..20 cm = fully submerged)
  const [depthCm, setDepthCm] = useState(5.0);
  const [rhoSolid, setRhoSolid] = useState(8000);

  const submergedCm = Math.max(0, Math.min(10, depthCm));
  const submergedFrac = submergedCm / 10;
  const vSub = CYL_VOL * submergedFrac;

  const weightW = rhoSolid * CYL_VOL * G; // N (8.0 N for steel!)
  const buoyantFb = FLUID_DENSITY * G * vSub; // N (0.5 N at half, 1.0 N at full!)
  const apparentW = Math.max(0, weightW - buoyantFb);
  const isFloatingSlack = buoyantFb >= weightW && depthCm > 0;

  const hBottomM = Math.max(0, depthCm / 100);
  const pGauge = FLUID_DENSITY * G * hBottomM; // Pa
  const pAbs = P0 + pGauge; // Pa
  const fBottomAbs = pAbs * CYL_AREA; // N (100.5 N at half!)
  const fBottomGauge = pGauge * CYL_AREA; // N (0.5 N at half!)

  const stateLabel =
    submergedFrac === 0
      ? '(i) Sepenuhnya di Udara (V_celup = 0)'
      : submergedFrac < 1
      ? `(ii) Tercelup Sebagian (${Math.round(submergedFrac * 100)}% tercelup)`
      : '(iii) Tercelup Penuh di Air (V_celup = V)';

  // SVG Tank Coordinates (440 x 296)
  const tankLeft = 96;
  const tankRight = 304;
  const tankTop = 94;
  const tankBottom = 266;
  // Base water level rises slightly as cylinder displaces fluid!
  const waterSurfaceY = 148 - submergedFrac * 12;

  const cylHpx = 66; // represents 10 cm ⇒ 6.6 px per cm
  const cylWpx = 64;
  const cylX = 200 - cylWpx / 2;
  const cylBottomY = waterSurfaceY + depthCm * 6.6;
  const cylTopY = cylBottomY - cylHpx;
  const cylCenterY = (cylTopY + cylBottomY) / 2;

  // Vector arrow lengths
  const wArrowPx = Math.min(54, 16 + weightW * 4.8);
  const fbArrowPx = Math.min(50, buoyantFb * 26);
  const tArrowPx = Math.min(48, apparentW * 4.4);

  return (
    <div className="space-y-4">
      {/* Quick Exam Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setRhoSolid(8000);
              setDepthCm(-5);
            }}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              depthCm <= 0
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            (i) Di Udara
          </button>
          <button
            type="button"
            onClick={() => {
              setRhoSolid(8000);
              setDepthCm(5);
            }}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              Math.abs(depthCm - 5) < 0.6
                ? 'bg-cyan-600 text-white border-cyan-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            (ii) Setengah Tercelup (Soal 3b)
          </button>
          <button
            type="button"
            onClick={() => {
              setRhoSolid(8000);
              setDepthCm(13);
            }}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              depthCm >= 10
                ? 'bg-emerald-600 text-white border-emerald-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            (iii) Tercelup Penuh (Soal 3c)
          </button>
        </div>

        <div className="flex flex-wrap gap-1">
          {SOLID_MATERIALS.map((mat) => (
            <button
              key={mat.name}
              type="button"
              onClick={() => setRhoSolid(mat.rho)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                rhoSolid === mat.rho
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-800 dark:text-amber-200'
                  : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {mat.name.split(' ')[0]} ({mat.rho})
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-3 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
              {stateLabel}
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              A = 10 cm² · H = 10 cm · ρ_air = 1000 kg/m³
            </span>
          </div>

          <svg
            viewBox="0 0 440 296"
            className="w-full h-auto rounded-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 select-none"
            role="img"
            aria-label="Tangki imersi hidrostatik menunjukkan neraca pegas, kenaikan muka air, panah tekanan kedalaman, dan gaya apung Archimedes"
          >
            <defs>
              <marker id="m11Rose" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
              </marker>
              <marker id="m11Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#0284c7" />
              </marker>
              <marker id="m11Green" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#10b981" />
              </marker>
              <marker id="m11Indigo" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L5.5,3 z" fill="#6366f1" />
              </marker>
            </defs>

            {/* Support Ceiling + Digital Spring Scale */}
            <line x1="140" y1="10" x2="260" y2="10" className="stroke-slate-500" strokeWidth="3" />
            <rect
              x="150"
              y="16"
              width="100"
              height="34"
              rx="8"
              className="fill-slate-900 dark:fill-slate-950 stroke-emerald-500"
              strokeWidth="2"
            />
            <text x="200" y="29" textAnchor="middle" fill="#94a3b8" className="font-mono text-[8px] uppercase">
              NERACA PEGAS W&apos;
            </text>
            <text x="200" y="44" textAnchor="middle" fill="#34d399" className="font-mono text-[13px] font-extrabold">
              {apparentW.toFixed(2)} N
            </text>

            {/* Hanging String */}
            <line
              x1="200"
              y1="50"
              x2="200"
              y2={Math.max(52, cylTopY)}
              stroke={isFloatingSlack ? '#f59e0b' : '#10b981'}
              strokeWidth="2"
              strokeDasharray={isFloatingSlack ? '3 3' : undefined}
            />

            {/* Water Volume inside Tank */}
            <rect
              x={tankLeft + 2}
              y={waterSurfaceY}
              width={tankRight - tankLeft - 4}
              height={tankBottom - waterSurfaceY - 2}
              fill="#06b6d4"
              fillOpacity="0.18"
            />
            {/* Rising meniscus line */}
            <line
              x1={tankLeft + 2}
              y1={waterSurfaceY}
              x2={tankRight - 2}
              y2={waterSurfaceY}
              stroke="#0284c7"
              strokeWidth="2.5"
            />
            {/* Atmospheric pressure P0 indicator positioned cleanly left of cylinder */}
            <text
              x={tankLeft + 6}
              y={waterSurfaceY - 12}
              className="fill-rose-600 dark:fill-rose-400 font-mono text-[9.5px] font-bold"
            >
              ↓ P₀=10⁵Pa
            </text>

            {/* Hydrostatic Pressure Arrows growing with depth along right tank wall */}
            {[0.24, 0.48, 0.72, 0.92].map((frac, idx) => {
              const py = waterSurfaceY + frac * (tankBottom - waterSurfaceY - 8);
              const len = 14 + frac * 28;
              return (
                <line
                  key={idx}
                  x1={tankRight + 6 + len}
                  y1={py}
                  x2={tankRight + 6}
                  y2={py}
                  stroke="#6366f1"
                  strokeWidth="2"
                  markerEnd="url(#m11Indigo)"
                />
              );
            })}
            <text x={tankRight + 12} y={waterSurfaceY + 8} className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[10px] font-bold">
              P(y)=P₀+ρgy
            </text>
            <text x={tankRight + 12} y={tankBottom + 14} className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[9px] font-semibold">
              Makin dalam → P makin besar
            </text>

            {/* Metal Cylinder */}
            <rect
              x={cylX}
              y={cylTopY}
              width={cylWpx}
              height={cylHpx}
              rx="4"
              className="fill-slate-400/75 dark:fill-slate-600/85 stroke-slate-800 dark:stroke-slate-200"
              strokeWidth="2.2"
            />
            <text x="200" y={cylCenterY + 3} textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[10px] font-bold">
              ρ={rhoSolid}
            </text>

            {/* Depth h marker outside left glass wall so it never collides with F_B */}
            {depthCm > 0 && (
              <g>
                <line x1={tankLeft - 12} y1={waterSurfaceY} x2={tankLeft - 12} y2={cylBottomY} stroke="#d97706" strokeWidth="1.8" strokeDasharray="3 2" />
                <line x1={tankLeft - 16} y1={waterSurfaceY} x2={tankLeft - 8} y2={waterSurfaceY} stroke="#d97706" strokeWidth="1.5" />
                <line x1={tankLeft - 16} y1={cylBottomY} x2={tankLeft - 8} y2={cylBottomY} stroke="#d97706" strokeWidth="1.5" />
                <text x={tankLeft - 18} y={(waterSurfaceY + cylBottomY) / 2 + 3} textAnchor="end" className="fill-amber-700 dark:fill-amber-400 font-mono text-[10px] font-bold">
                  h={depthCm.toFixed(1)}cm
                </text>
              </g>
            )}

            {/* Glass Tank Outline */}
            <path
              d={`M ${tankLeft} ${tankTop} L ${tankLeft} ${tankBottom} L ${tankRight} ${tankBottom} L ${tankRight} ${tankTop}`}
              fill="none"
              className="stroke-slate-700 dark:stroke-slate-300"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Force Vectors on Cylinder */}
            {/* Downward Weight W */}
            <line
              x1="200"
              y1={cylCenterY}
              x2="200"
              y2={Math.min(286, cylCenterY + wArrowPx)}
              stroke="#f43f5e"
              strokeWidth="2.8"
              markerEnd="url(#m11Rose)"
            />
            <text x="210" y={Math.min(284, cylCenterY + wArrowPx)} className="fill-rose-600 dark:fill-rose-400 font-mono text-[11px] font-extrabold">
              W = {weightW.toFixed(1)} N
            </text>

            {/* Upward Buoyant Force F_B */}
            {buoyantFb > 0.02 && (
              <g>
                <line
                  x1={cylX + 10}
                  y1={cylBottomY}
                  x2={cylX + 10}
                  y2={cylBottomY - fbArrowPx}
                  stroke="#0284c7"
                  strokeWidth="3"
                  markerEnd="url(#m11Cyan)"
                />
                <text
                  x={cylX - 4}
                  y={Math.max(waterSurfaceY + 14, cylBottomY - fbArrowPx + 8)}
                  textAnchor="end"
                  className="fill-sky-700 dark:fill-cyan-300 font-mono text-[10.5px] font-extrabold"
                >
                  F_B={buoyantFb.toFixed(2)}N
                </text>
              </g>
            )}

            {/* Upward Tension W' */}
            {apparentW > 0.05 && (
              <g>
                <line
                  x1={cylX + cylWpx - 10}
                  y1={cylTopY}
                  x2={cylX + cylWpx - 10}
                  y2={Math.max(56, cylTopY - tArrowPx)}
                  stroke="#10b981"
                  strokeWidth="2.6"
                  markerEnd="url(#m11Green)"
                />
                <text x={cylX + cylWpx - 2} y={Math.max(66, cylTopY - tArrowPx + 8)} className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[10.5px] font-extrabold">
                  W&apos;={apparentW.toFixed(2)}N
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Right Controls & Hydrostatic Readouts */}
        <div className="xl:col-span-5 space-y-3">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-4 space-y-3">
            <PhysicsSlider
              label="Kedalaman Alas Silinder (y)"
              symbol="h"
              value={depthCm}
              min={-5}
              max={16}
              step={0.5}
              valueFormatter={(v) => (v <= 0 ? 'Di udara (0 cm)' : `${v.toFixed(1)} cm di bawah air`)}
              onChange={setDepthCm}
              accent="cyan"
            />
            <PhysicsSlider
              label="Massa Jenis Benda"
              symbol="\rho_s"
              value={rhoSolid}
              min={500}
              max={9000}
              step={100}
              valueFormatter={(v) => `${v} kg/m³`}
              onChange={setRhoSolid}
              accent="amber"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ReadoutCard
              label="Berat di Udara (W)"
              value={`${weightW.toFixed(2)} N`}
              sublabel="ρ_s · V · g"
              tone="rose"
            />
            <ReadoutCard
              label="Gaya Apung (F_B)"
              value={`${buoyantFb.toFixed(2)} N`}
              sublabel={`ρ_f · g · (${Math.round(submergedFrac * 100)}% V)`}
              tone="cyan"
            />
            <ReadoutCard
              label="Berat Semu (W′)"
              value={`${apparentW.toFixed(2)} N`}
              sublabel={isFloatingSlack ? 'Mengapung (tali kendur!)' : 'W − F_B'}
              tone="emerald"
            />
            <ReadoutCard
              label="Tekanan Alas (Abs)"
              value={`${(pAbs / 1000).toFixed(2)} kPa`}
              sublabel={`P₀(100) + ρgh(${(pGauge / 1000).toFixed(2)})`}
              tone="indigo"
            />
          </div>

          {/* Highlight Exam Trap Callout for Bottom Force */}
          <div className="rounded-xl p-3.5 bg-amber-500/12 border border-amber-500/35 text-xs space-y-1">
            <div className="font-mono font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider text-[11px]">
              Gaya Tekan Fluida pada Alas Silinder (Soal 3b!)
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-slate-700 dark:text-slate-200">
                Absolut <code className="font-mono">(P₀ + ρgh)A</code>:
              </span>
              <span className="font-mono text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                {fBottomAbs.toFixed(2)} N
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
              <span>
                Hanya Gauge <code className="font-mono">ρghA</code> (Jebakan!):
              </span>
              <span className="font-mono font-semibold text-rose-600 dark:text-rose-400">
                {fBottomGauge.toFixed(2)} N
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
