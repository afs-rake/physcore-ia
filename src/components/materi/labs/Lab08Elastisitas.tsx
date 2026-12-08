import React, { useState } from 'react';
import { PhysicsSlider, ReadoutCard } from '../StudioControls';

type ModulusMode = 'tensile' | 'shear' | 'bulk';

interface MaterialPreset {
  name: string;
  E_GPa: number;
  yieldMPa: number;
  ultMPa: number;
}

const MATERIALS: MaterialPreset[] = [
  { name: 'Baja Struktural', E_GPa: 200, yieldMPa: 250, ultMPa: 400 },
  { name: 'Aluminium (Soal 2c)', E_GPa: 70, yieldMPa: 180, ultMPa: 310 },
  { name: 'Tembaga', E_GPa: 110, yieldMPa: 140, ultMPa: 240 },
];

// Normalized stress-strain curve function: u ∈ [0, 1] maps across a(0) → b(0.32) → c(0.45) → ult(0.80) → d(1.0)
function stressAt(u: number, mat: MaterialPreset): { sigma: number; zone: string; tone: 'emerald' | 'amber' | 'rose' } {
  if (u <= 0.34) {
    // Linear elastic region a-b (Hooke's law!)
    const sigma = (u / 0.34) * (mat.yieldMPa * 0.88);
    return { sigma, zone: 'Daerah Linear Elastis (a–b · Hukum Hooke Berlaku)', tone: 'emerald' };
  }
  if (u <= 0.46) {
    // Elastic limit to yield strength b-c
    const t = (u - 0.34) / 0.12;
    const sigma = mat.yieldMPa * (0.88 + 0.12 * Math.sin((t * Math.PI) / 2));
    return { sigma, zone: 'Titik Luluh / Yield Strength (c · Awal Deformasi Permanen)', tone: 'amber' };
  }
  if (u <= 0.82) {
    // Plastic strain hardening c → ultimate
    const t = (u - 0.46) / 0.36;
    const sigma = mat.yieldMPa + (mat.ultMPa - mat.yieldMPa) * Math.sin((t * Math.PI) / 2);
    return { sigma, zone: 'Daerah Plastis (Permanen · Menuju Ultimate Strength)', tone: 'amber' };
  }
  if (u < 0.98) {
    // Necking to fracture
    const t = (u - 0.82) / 0.16;
    const sigma = mat.ultMPa * (1 - 0.14 * t * t);
    return { sigma, zone: 'Necking (Pengecilan Penampang Menjelang Patah)', tone: 'rose' };
  }
  return { sigma: mat.ultMPa * 0.86, zone: 'FRACTURE (Titik d · Kawat Putus!)', tone: 'rose' };
}

export const Lab08Elastisitas: React.FC = () => {
  const [matIdx, setMatIdx] = useState(1); // Aluminium 70 GPa default
  const [loadNorm, setLoadNorm] = useState(0.24); // starts inside linear Hooke region
  const [modulusMode, setModulusMode] = useState<ModulusMode>('tensile');
  const [deformIntensity, setDeformIntensity] = useState(0.6);

  const mat = MATERIALS[matIdx];
  const { sigma, zone, tone } = stressAt(loadNorm, mat);
  const fractured = loadNorm >= 0.98;

  // Wire geometry (r = 2 mm ⇒ A = πr² = 12.57 mm² = 1.257e-5 m²)
  const areaMm2 = Math.PI * 4;
  const forceN = sigma * areaMm2; // MPa * mm² = N
  // Strain ε (scaled: linear region up to ~0.3% strain, plastic up to ~12%)
  const strainPct = loadNorm <= 0.34 ? (sigma / (mat.E_GPa * 1000)) * 100 : 0.3 + (loadNorm - 0.34) * 14;

  // Generate stress-strain curve SVG path (x: 42..340, y: 150..24)
  const maxSigmaAxis = mat.ultMPa * 1.15;
  const toSvgX = (u: number) => 42 + u * 292;
  const toSvgY = (s: number) => 150 - (s / maxSigmaAxis) * 124;

  const curveD: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const { sigma: s } = stressAt(u, mat);
    curveD.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(u).toFixed(1)} ${toSvgY(s).toFixed(1)}`);
  }

  const dotX = toSvgX(loadNorm);
  const dotY = toSvgY(sigma);
  const ptB = { x: toSvgX(0.34), y: toSvgY(stressAt(0.34, mat).sigma) };
  const ptC = { x: toSvgX(0.46), y: toSvgY(stressAt(0.46, mat).sigma) };
  const ptD = { x: toSvgX(0.98), y: toSvgY(stressAt(0.98, mat).sigma) };

  // Wire stretch visuals
  const baseWireLen = 190;
  const stretchPx = loadNorm * 92;
  const neckPinch = loadNorm > 0.8 ? (loadNorm - 0.8) * 32 : 0;

  // 3-modulus deformation amount
  const dAmt = deformIntensity;

  return (
    <div className="space-y-4">
      {/* PART 1: Stress-Strain Curve + Live Wire Stretch */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
              1. Kurva Stress–Strain (σ–ε) &amp; Tarik Kawat Logam
            </span>
            <div className="flex flex-wrap gap-1">
              {MATERIALS.map((m, idx) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setMatIdx(idx)}
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                    matIdx === idx
                      ? 'bg-indigo-600 text-white border-indigo-500'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {m.name.split(' ')[0]} ({m.E_GPa} GPa)
                </button>
              ))}
            </div>
          </div>

          {/* Zone indicator */}
          <div
            className={`px-3 py-2 rounded-xl text-xs font-bold border ${
              tone === 'emerald'
                ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-800 dark:text-emerald-200'
                : tone === 'amber'
                ? 'bg-amber-500/15 border-amber-500/35 text-amber-800 dark:text-amber-200'
                : 'bg-rose-500/15 border-rose-500/40 text-rose-800 dark:text-rose-200'
            }`}
          >
            {zone}
          </div>

          {/* Metallic Wire Stretch SVG */}
          <svg
            viewBox="0 0 380 76"
            className="w-full h-auto rounded-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
            role="img"
            aria-label="Visualisasi perpanjangan kawat logam di bawah gaya tarik F"
          >
            <defs>
              <marker id="m08Force" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
              </marker>
            </defs>
            {/* Fixed wall */}
            <rect x="14" y="14" width="14" height="48" rx="2" className="fill-slate-400 dark:fill-slate-600" />
            {/* Original length L0 reference dashed line */}
            <line
              x1={28 + baseWireLen}
              y1="10"
              x2={28 + baseWireLen}
              y2="66"
              stroke="#6366f1"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <text
              x={28 + baseWireLen}
              y="72"
              textAnchor="middle"
              className="fill-indigo-600 dark:fill-indigo-300 font-mono text-[9px] font-bold"
            >
              L₀
            </text>

            {/* Wire / Fractured Wire */}
            {!fractured ? (
              <path
                d={`M 28 28 L ${28 + (baseWireLen + stretchPx) * 0.45} ${28 + neckPinch * 0.28} L ${28 + (baseWireLen + stretchPx) * 0.55} ${28 + neckPinch * 0.28} L ${28 + baseWireLen + stretchPx} 28 L ${28 + baseWireLen + stretchPx} 48 L ${28 + (baseWireLen + stretchPx) * 0.55} ${48 - neckPinch * 0.28} L ${28 + (baseWireLen + stretchPx) * 0.45} ${48 - neckPinch * 0.28} L 28 48 Z`}
                fill={tone === 'emerald' ? '#06b6d4' : tone === 'amber' ? '#f59e0b' : '#f43f5e'}
                fillOpacity="0.35"
                stroke={tone === 'emerald' ? '#06b6d4' : tone === 'amber' ? '#f59e0b' : '#f43f5e'}
                strokeWidth="2"
              />
            ) : (
              <g>
                <polygon
                  points="28,28 148,28 158,38 148,48 28,48"
                  fill="#f43f5e"
                  fillOpacity="0.3"
                  stroke="#f43f5e"
                  strokeWidth="2"
                />
                <polygon
                  points="186,28 310,28 310,48 186,48 176,38"
                  fill="#f43f5e"
                  fillOpacity="0.3"
                  stroke="#f43f5e"
                  strokeWidth="2"
                />
                <text x="167" y="22" textAnchor="middle" fill="#f43f5e" className="font-mono text-[10px] font-extrabold">
                  PUTUS!
                </text>
              </g>
            )}

            {/* ΔL bracket */}
            {stretchPx > 8 && !fractured && (
              <g>
                <line x1={28 + baseWireLen} y1="16" x2={28 + baseWireLen + stretchPx} y2="16" stroke="#10b981" strokeWidth="1.8" />
                <text
                  x={28 + baseWireLen + stretchPx / 2}
                  y="12"
                  textAnchor="middle"
                  fill="#10b981"
                  className="font-mono text-[9px] font-bold"
                >
                  +ΔL
                </text>
              </g>
            )}

            {/* Applied Force arrow */}
            <line
              x1={28 + baseWireLen + stretchPx + 4}
              y1="38"
              x2={Math.min(368, 28 + baseWireLen + stretchPx + 36)}
              y2="38"
              stroke="#f43f5e"
              strokeWidth="2.8"
              markerEnd="url(#m08Force)"
            />
            <text
              x={Math.min(365, 28 + baseWireLen + stretchPx + 22)}
              y="56"
              textAnchor="middle"
              fill="#f43f5e"
              className="font-mono text-[10px] font-bold"
            >
              F
            </text>
          </svg>

          {/* Stress-Strain Curve SVG */}
          <svg
            viewBox="0 0 365 175"
            className="w-full h-auto rounded-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
            role="img"
            aria-label="Kurva tegangan terhadap regangan dari daerah linear elastis hingga patah"
          >
            {/* Shaded Elastic Region */}
            <rect x="42" y="20" width={ptB.x - 42} height="130" fill="#10b981" fillOpacity="0.09" />
            <text x={(42 + ptB.x) / 2} y="34" textAnchor="middle" fill="#10b981" className="font-mono text-[9px] font-bold">
              Elastis (Gradien = E)
            </text>

            {/* Shaded Plastic Region */}
            <rect x={ptC.x} y="20" width={ptD.x - ptC.x} height="130" fill="#f59e0b" fillOpacity="0.07" />
            <text x={(ptC.x + ptD.x) / 2} y="34" textAnchor="middle" fill="#f59e0b" className="font-mono text-[9px] font-bold">
              Plastis Permanen
            </text>

            {/* Axes */}
            <line x1="42" y1="150" x2="348" y2="150" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
            <line x1="42" y1="16" x2="42" y2="150" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="36" y="24" textAnchor="end" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px] font-bold">σ</text>
            <text x="348" y="164" textAnchor="end" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px] font-bold">Regangan ε = ΔL/L</text>

            {/* Main Curve */}
            <path d={curveD.join(' ')} fill="none" stroke="#06b6d4" strokeWidth="2.8" />

            {/* Landmarks a, b, c, d */}
            <circle cx="42" cy="150" r="3.5" className="fill-slate-500" />
            <text x="34" y="161" className="fill-slate-500 font-mono text-[9px] font-bold">a</text>

            <circle cx={ptB.x} cy={ptB.y} r="3.5" fill="#10b981" />
            <text x={ptB.x - 4} y={ptB.y - 8} textAnchor="end" fill="#10b981" className="font-mono text-[9px] font-bold">b</text>

            <circle cx={ptC.x} cy={ptC.y} r="3.5" fill="#f59e0b" />
            <text x={ptC.x + 2} y={ptC.y - 8} fill="#f59e0b" className="font-mono text-[9px] font-bold">c (Yield)</text>

            <circle cx={ptD.x} cy={ptD.y} r="4" fill="#f43f5e" />
            <text x={ptD.x} y={ptD.y - 8} textAnchor="end" fill="#f43f5e" className="font-mono text-[9px] font-bold">d (Putus)</text>

            {/* Live Glowing Operating Point */}
            <circle cx={dotX} cy={dotY} r="10" fill={tone === 'emerald' ? '#10b981' : tone === 'amber' ? '#f59e0b' : '#f43f5e'} opacity="0.28" />
            <circle cx={dotX} cy={dotY} r="5.5" fill={tone === 'emerald' ? '#10b981' : tone === 'amber' ? '#f59e0b' : '#f43f5e'} stroke="#fff" strokeWidth="1.5" />
          </svg>

          <PhysicsSlider
            label="Tarik Beban / Gaya (F)"
            symbol="F"
            value={loadNorm}
            min={0.02}
            max={1.0}
            step={0.01}
            valueFormatter={() => `${forceN.toFixed(0)} N (${sigma.toFixed(0)} MPa)`}
            onChange={setLoadNorm}
            accent={tone}
          />

          <div className="grid grid-cols-3 gap-2">
            <ReadoutCard label="Tegangan σ" value={`${sigma.toFixed(0)} MPa`} tone={tone} />
            <ReadoutCard label="Regangan ε" value={`${strainPct.toFixed(2)}%`} tone="cyan" />
            <ReadoutCard label="Modulus Young E" value={`${mat.E_GPa} GPa`} tone="indigo" />
          </div>
        </div>

        {/* PART 2: 3-Way Modulus Deformation Switcher (E, G, B) */}
        <div className="xl:col-span-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-4 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400 block">
              2. Bandingkan Geometri 3 Modulus (E vs G vs B)
            </span>

            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'tensile', title: 'Tarik (E)', sub: 'F/A = E ΔL/L' },
                  { id: 'shear', title: 'Geser (G)', sub: 'F/A = G Δx/L' },
                  { id: 'bulk', title: 'Bulk (B)', sub: 'p = B ΔV/V' },
                ] as const
              ).map((tab) => {
                const active = modulusMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setModulusMode(tab.id)}
                    className={`px-2 py-2 rounded-xl text-center border transition-all ${
                      active
                        ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold">{tab.title}</div>
                    <div className={`font-mono text-[10px] ${active ? 'text-cyan-100' : 'text-slate-500'}`}>
                      {tab.sub}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive 3-Modulus SVG */}
            <svg
              viewBox="0 0 280 210"
              className="w-full h-auto rounded-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
              role="img"
              aria-label="Visualisasi deformasi elastis tarik, geser, atau hidrolik bulk"
            >
              <defs>
                <marker id="m08Arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
                </marker>
              </defs>

              {modulusMode === 'tensile' && (
                <g>
                  {/* Original outline dashed */}
                  <rect
                    x="105"
                    y="48"
                    width="70"
                    height="96"
                    fill="none"
                    className="stroke-slate-400 dark:stroke-slate-600"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* Elongated cylinder */}
                  <rect
                    x={105 + dAmt * 6}
                    y={48 - dAmt * 18}
                    width={70 - dAmt * 12}
                    height={96 + dAmt * 36}
                    rx="4"
                    fill="#06b6d4"
                    fillOpacity="0.25"
                    stroke="#06b6d4"
                    strokeWidth="2.5"
                  />
                  {/* Up & Down tensile arrows */}
                  <line x1="140" y1={48 - dAmt * 18} x2="140" y2={20 - dAmt * 12} stroke="#f43f5e" strokeWidth="2.6" markerEnd="url(#m08Arr)" />
                  <line x1="140" y1={144 + dAmt * 18} x2="140" y2={172 + dAmt * 12} stroke="#f43f5e" strokeWidth="2.6" markerEnd="url(#m08Arr)" />
                  <text x="150" y="24" fill="#f43f5e" className="font-mono text-[11px] font-bold">F⊥</text>
                  <text x="150" y="192" fill="#f43f5e" className="font-mono text-[11px] font-bold">F⊥</text>
                  <text x="192" y="102" className="fill-cyan-700 dark:fill-cyan-300 font-mono text-[11px] font-bold">
                    +ΔL
                  </text>
                </g>
              )}

              {modulusMode === 'shear' && (
                <g>
                  {/* Base fixed plate */}
                  <line x1="56" y1="164" x2="224" y2="164" className="stroke-slate-500" strokeWidth="4" />
                  {/* Original rectangle dashed */}
                  <rect
                    x="92"
                    y="68"
                    width="96"
                    height="96"
                    fill="none"
                    className="stroke-slate-400 dark:stroke-slate-600"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* Sheared parallelogram */}
                  <polygon
                    points={`${92 + dAmt * 42},68 ${188 + dAmt * 42},68 188,164 92,164`}
                    fill="#6366f1"
                    fillOpacity="0.25"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                  />
                  {/* Tangential force F_par */}
                  <line
                    x1={115 + dAmt * 42}
                    y1="56"
                    x2={175 + dAmt * 42}
                    y2="56"
                    stroke="#f43f5e"
                    strokeWidth="2.8"
                    markerEnd="url(#m08Arr)"
                  />
                  <text x={145 + dAmt * 42} y="46" textAnchor="middle" fill="#f43f5e" className="font-mono text-[11px] font-bold">
                    F∥ (Tangensial)
                  </text>
                  {/* Δx marker */}
                  <line x1="92" y1="78" x2={92 + dAmt * 42} y2="78" stroke="#10b981" strokeWidth="2.2" />
                  <text x={92 + dAmt * 21} y="92" textAnchor="middle" fill="#10b981" className="font-mono text-[10px] font-bold">
                    Δx
                  </text>
                  <text x="72" y="120" textAnchor="end" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px] font-bold">
                    L
                  </text>
                </g>
              )}

              {modulusMode === 'bulk' && (
                <g>
                  {/* Original volume V0 */}
                  <rect
                    x="80"
                    y="45"
                    width="120"
                    height="120"
                    rx="14"
                    fill="none"
                    className="stroke-slate-400 dark:stroke-slate-600"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* Compressed volume V0 - ΔV */}
                  <rect
                    x={80 + dAmt * 20}
                    y={45 + dAmt * 20}
                    width={120 - dAmt * 40}
                    height={120 - dAmt * 40}
                    rx="10"
                    fill="#10b981"
                    fillOpacity="0.25"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <text x="140" y="109" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono text-[11px] font-bold">
                    V − ΔV
                  </text>
                  {/* 4 inward pressure arrows */}
                  <line x1="140" y1="16" x2="140" y2={42 + dAmt * 18} stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#m08Arr)" />
                  <line x1="140" y1="194" x2="140" y2={168 - dAmt * 18} stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#m08Arr)" />
                  <line x1="46" y1="105" x2={76 + dAmt * 18} y2="105" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#m08Arr)" />
                  <line x1="234" y1="105" x2={204 - dAmt * 18} y2="105" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#m08Arr)" />
                  <text x="242" y="109" fill="#f43f5e" className="font-mono text-[10px] font-bold">ΔP</text>
                </g>
              )}
            </svg>

            <PhysicsSlider
              label="Intensitas Tegangan"
              value={deformIntensity}
              min={0.1}
              max={1.0}
              step={0.05}
              valueFormatter={(v) => `${Math.round(v * 100)}%`}
              onChange={setDeformIntensity}
              accent={modulusMode === 'tensile' ? 'cyan' : modulusMode === 'shear' ? 'indigo' : 'emerald'}
            />
          </div>

          <div className="rounded-xl p-3 bg-indigo-500/10 border border-indigo-500/20 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
            {modulusMode === 'tensile' && (
              <span>
                <strong>Tensile / Young (E):</strong> Gaya tegak lurus penampang <code className="font-mono">A = πr²</code> memanjangkan batang sebesar <code className="font-mono">ΔL</code>.
              </span>
            )}
            {modulusMode === 'shear' && (
              <span>
                <strong>Shear / Geser (G):</strong> Gaya sejajar permukaan atas menggeser puncak sejauh <code className="font-mono">Δx</code> relatif terhadap tinggi <code className="font-mono">L</code>.
              </span>
            )}
            {modulusMode === 'bulk' && (
              <span>
                <strong>Hydraulic / Bulk (B):</strong> Tekanan fluida seragam <code className="font-mono">ΔP</code> dari segala sisi menyusutkan volume sebesar <code className="font-mono">−ΔV</code>.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
