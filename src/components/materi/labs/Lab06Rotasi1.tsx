import React, { useState } from 'react';
import { PhysicsSlider, ReadoutCard } from '../StudioControls';

type RigidShapeId = 'cylinder' | 'hoop' | 'sphere' | 'rod';

interface RigidShapeSpec {
  id: RigidShapeId;
  name: string;
  formulaLabel: string;
  cFactor: number; // I_com = cFactor * M * R^2 (for rod, R represents L)
  dimSymbol: 'R' | 'L';
  maxShiftRatio: number;
}

const SHAPES: RigidShapeSpec[] = [
  {
    id: 'cylinder',
    name: 'Silinder Pejal',
    formulaLabel: '½ MR²',
    cFactor: 0.5,
    dimSymbol: 'R',
    maxShiftRatio: 1.0,
  },
  {
    id: 'hoop',
    name: 'Cincin Tipis',
    formulaLabel: 'MR²',
    cFactor: 1.0,
    dimSymbol: 'R',
    maxShiftRatio: 1.0,
  },
  {
    id: 'sphere',
    name: 'Bola Pejal',
    formulaLabel: '⅖ MR²',
    cFactor: 0.4,
    dimSymbol: 'R',
    maxShiftRatio: 1.0,
  },
  {
    id: 'rod',
    name: 'Batang Tipis',
    formulaLabel: '¹⁄₁₂ ML²',
    cFactor: 1 / 12,
    dimSymbol: 'L',
    maxShiftRatio: 0.5,
  },
];

export const Lab06Rotasi1: React.FC = () => {
  // Panel A: Moment of Inertia & Parallel Axis Theorem
  const [shapeId, setShapeId] = useState<RigidShapeId>('cylinder');
  const [mass, setMass] = useState(4.0);
  const [size, setSize] = useState(1.0); // R or L in meters
  const [shiftRatio, setShiftRatio] = useState(0.5); // d / R or d / L

  // Panel B: Torque Wrench
  const [armR, setArmR] = useState(0.4);
  const [forceF, setForceF] = useState(50);
  const [angleDeg, setAngleDeg] = useState(90);

  const shape = SHAPES.find((s) => s.id === shapeId) ?? SHAPES[0];
  const clampedRatio = Math.min(shiftRatio, shape.maxShiftRatio);
  const d = clampedRatio * size;

  const iCom = shape.cFactor * mass * size * size;
  const iShift = mass * d * d;
  const iTotal = iCom + iShift;
  const ratioBoost = iCom > 0 ? iTotal / iCom : 1;

  // Torque calculations
  const rad = (angleDeg * Math.PI) / 180;
  const fPerp = forceF * Math.sin(rad);
  const fPar = forceF * Math.cos(rad);
  const rPerp = armR * Math.sin(rad);
  const torque = armR * fPerp;
  const maxTorque = armR * forceF;

  // SVG coordinates for Inertia visualizer
  const cx = 150;
  const cy = 88;
  const visualRadius = shape.id === 'rod' ? 100 : 54; // half-length for rod, radius for circular
  const pivotDx = shape.id === 'rod' ? clampedRatio * 200 : clampedRatio * visualRadius;

  // SVG coordinates for Wrench visualizer
  const boltX = 88;
  const boltY = 108;
  const handleLen = 70 + armR * 180; // ~106 to 196
  const tipX = boltX + handleLen;
  const tipY = boltY;
  const fVecLen = 28 + (forceF / 100) * 44;
  // Angle θ measured CCW from +x (outward along wrench)
  const fxEnd = tipX + fVecLen * Math.cos(rad);
  const fyEnd = tipY - fVecLen * Math.sin(rad);
  const fPerpEndY = tipY - fVecLen * Math.sin(rad);
  const fParEndX = tipX + fVecLen * Math.cos(rad);

  // Sinusoidal torque curve path for θ ∈ [0, 180]
  const curvePts: string[] = [];
  for (let deg = 0; deg <= 180; deg += 6) {
    const px = 28 + (deg / 180) * 244;
    const py = 82 - Math.sin((deg * Math.PI) / 180) * 58;
    curvePts.push(`${deg === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  const dotX = 28 + (angleDeg / 180) * 244;
  const dotY = 82 - Math.sin(rad) * 58;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      {/* PANEL 1: Parallel Axis Theorem & Moment of Inertia */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-4 flex flex-col justify-between gap-3">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
              1. Teorema Sumbu Sejajar · I = I_com + Md²
            </span>
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
              {ratioBoost.toFixed(2)}× I_com
            </span>
          </div>

          {/* Shape Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {SHAPES.map((s) => {
              const active = s.id === shape.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setShapeId(s.id);
                    if (shiftRatio > s.maxShiftRatio) setShiftRatio(s.maxShiftRatio);
                  }}
                  className={`px-2 py-1.5 rounded-xl text-left border transition-all ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                      : 'bg-white/90 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
                  }`}
                >
                  <div className="text-[11px] font-bold leading-tight truncate">{s.name}</div>
                  <div
                    className={`font-mono text-[10px] mt-0.5 ${
                      active ? 'text-cyan-200' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {s.formulaLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Rigid Body + Pivot Shift SVG */}
          <svg
            viewBox="0 0 320 176"
            className="w-full h-auto rounded-xl bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
            role="img"
            aria-label="Visualisasi pergeseran sumbu putar untuk teorema sumbu sejajar"
          >
            {/* Reference vertical COM axis */}
            <line
              x1={cx}
              y1="14"
              x2={cx}
              y2="162"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x={cx - 4}
              y="24"
              textAnchor="end"
              fill="#10b981"
              className="font-mono text-[10px] font-bold"
            >
              Sumbu COM
            </text>

            {/* Rigid Body Shape */}
            {shape.id === 'cylinder' && (
              <circle
                cx={cx}
                cy={cy}
                r={visualRadius}
                fill="#06b6d4"
                fillOpacity="0.22"
                stroke="#06b6d4"
                strokeWidth="2.5"
              />
            )}
            {shape.id === 'hoop' && (
              <circle
                cx={cx}
                cy={cy}
                r={visualRadius}
                fill="none"
                stroke="#6366f1"
                strokeWidth="9"
              />
            )}
            {shape.id === 'sphere' && (
              <g>
                <circle
                  cx={cx}
                  cy={cy}
                  r={visualRadius}
                  fill="#06b6d4"
                  fillOpacity="0.18"
                  stroke="#06b6d4"
                  strokeWidth="2.5"
                />
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={visualRadius}
                  ry={18}
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
              </g>
            )}
            {shape.id === 'rod' && (
              <rect
                x={cx - 100}
                y={cy - 10}
                width="200"
                height="20"
                rx="6"
                fill="#6366f1"
                fillOpacity="0.25"
                stroke="#6366f1"
                strokeWidth="2.5"
              />
            )}

            {/* COM Dot */}
            <circle cx={cx} cy={cy} r="4.5" fill="#10b981" />

            {/* Shifted Axis O */}
            <line
              x1={cx + pivotDx}
              y1="18"
              x2={cx + pivotDx}
              y2="162"
              stroke="#f59e0b"
              strokeWidth="2.2"
            />
            <circle cx={cx + pivotDx} cy={cy} r="6" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
            <text
              x={cx + pivotDx + 6}
              y="34"
              fill="#f59e0b"
              className="font-mono text-[10px] font-bold"
            >
              Poros O
            </text>

            {/* Distance bracket d */}
            {pivotDx > 6 && (
              <g>
                <line x1={cx} y1={cy + 34} x2={cx + pivotDx} y2={cy + 34} stroke="#f59e0b" strokeWidth="2" />
                <line x1={cx} y1={cy + 28} x2={cx} y2={cy + 40} stroke="#f59e0b" strokeWidth="1.5" />
                <line
                  x1={cx + pivotDx}
                  y1={cy + 28}
                  x2={cx + pivotDx}
                  y2={cy + 40}
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                />
                <text
                  x={cx + pivotDx / 2}
                  y={cy + 50}
                  textAnchor="middle"
                  fill="#f59e0b"
                  className="font-mono text-[10px] font-bold"
                >
                  d = {d.toFixed(2)} m
                </text>
              </g>
            )}
          </svg>

          {/* Stacked Inertia Gauge */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono">
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                I_com ({iCom.toFixed(2)})
              </span>
              <span className="text-amber-700 dark:text-amber-400 font-semibold">
                + Md² ({iShift.toFixed(2)})
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
              <div
                className="h-full bg-emerald-500 transition-all duration-200"
                style={{ width: `${(iCom / Math.max(0.01, iTotal)) * 100}%` }}
              />
              <div
                className="h-full bg-amber-500 transition-all duration-200"
                style={{ width: `${(iShift / Math.max(0.01, iTotal)) * 100}%` }}
              />
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-2">
            <PhysicsSlider
              label={`Jarak Pergeseran Poros (d/${shape.dimSymbol})`}
              symbol="d"
              value={clampedRatio}
              min={0}
              max={shape.maxShiftRatio}
              step={0.05}
              valueFormatter={(v) =>
                `${v.toFixed(2)}${shape.dimSymbol} (${(v * size).toFixed(2)} m)`
              }
              onChange={setShiftRatio}
              accent="amber"
            />
            <div className="grid grid-cols-2 gap-3">
              <PhysicsSlider
                label="Massa"
                symbol="M"
                value={mass}
                min={1}
                max={10}
                step={0.5}
                valueFormatter={(v) => `${v.toFixed(1)} kg`}
                onChange={setMass}
                accent="cyan"
              />
              <PhysicsSlider
                label={shape.dimSymbol === 'L' ? 'Panjang' : 'Jari-jari'}
                symbol={shape.dimSymbol}
                value={size}
                min={0.5}
                max={2.0}
                step={0.1}
                valueFormatter={(v) => `${v.toFixed(1)} m`}
                onChange={setSize}
                accent="indigo"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <ReadoutCard label="I_com" value={`${iCom.toFixed(2)}`} sublabel="kg·m²" tone="emerald" />
          <ReadoutCard label="+ M d²" value={`${iShift.toFixed(2)}`} sublabel="kg·m²" tone="amber" />
          <ReadoutCard label="I Total" value={`${iTotal.toFixed(2)}`} sublabel="kg·m²" tone="cyan" />
        </div>
      </div>

      {/* PANEL 2: Interactive Torque Wrench */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-4 flex flex-col justify-between gap-3">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
              2. Kunci Pas Torsi · τ = r F sin θ
            </span>
            <span
              className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-full ${
                Math.abs(angleDeg - 90) <= 5
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                  : angleDeg === 0 || angleDeg === 180
                  ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                  : 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
              }`}
            >
              {Math.abs(angleDeg - 90) <= 5
                ? 'Puncak Efisiensi (90°)'
                : angleDeg === 0 || angleDeg === 180
                ? 'Torsi NOL (Sejajar r!)'
                : `Efisiensi ${(Math.sin(rad) * 100).toFixed(0)}%`}
            </span>
          </div>

          {/* Wrench SVG */}
          <svg
            viewBox="0 0 360 165"
            className="w-full h-auto rounded-xl bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
            role="img"
            aria-label="Kunci pas interaktif menunjukkan dekomposisi gaya tegak lurus dan sejajar untuk torsi"
          >
            <defs>
              <marker id="m06Rose" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
              </marker>
              <marker id="m06Emerald" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#10b981" />
              </marker>
              <marker id="m06Amber" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Wrench body */}
            <rect
              x={boltX}
              y={boltY - 9}
              width={handleLen}
              height="18"
              rx="6"
              className="fill-slate-300 dark:fill-slate-700 stroke-slate-500 dark:stroke-slate-400"
              strokeWidth="2"
            />
            {/* Hex bolt at pivot O */}
            <circle cx={boltX} cy={boltY} r="18" className="fill-slate-400/50 dark:fill-slate-600/60 stroke-slate-600 dark:stroke-slate-300" strokeWidth="2" />
            <polygon
              points={`${boltX - 8},${boltY - 5} ${boltX},${boltY - 10} ${boltX + 8},${boltY - 5} ${boltX + 8},${boltY + 5} ${boltX},${boltY + 10} ${boltX - 8},${boltY + 5}`}
              fill="#6366f1"
            />
            <text x={boltX} y={boltY + 33} textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[10px] font-bold">
              Poros O
            </text>

            {/* Lever arm r label */}
            <line x1={boltX} y1={boltY + 20} x2={tipX} y2={boltY + 20} stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x={(boltX + tipX) / 2} y={boltY + 34} textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 font-mono text-[10px] font-bold">
              r = {armR.toFixed(2)} m
            </text>

            {/* Extended r axis dashed */}
            <line x1={tipX} y1={tipY} x2={tipX + 52} y2={tipY} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" strokeDasharray="3 3" />

            {/* Perpendicular F_perp (useful!) */}
            {Math.abs(fPerp) > 0.5 && (
              <g>
                <line
                  x1={tipX}
                  y1={tipY}
                  x2={tipX}
                  y2={fPerpEndY}
                  stroke="#10b981"
                  strokeWidth="2.8"
                  markerEnd="url(#m06Emerald)"
                />
                <text
                  x={tipX - 6}
                  y={(tipY + fPerpEndY) / 2}
                  textAnchor="end"
                  fill="#10b981"
                  className="font-mono text-[10px] font-bold"
                >
                  F⊥
                </text>
              </g>
            )}

            {/* Parallel F_par (wasted!) */}
            {Math.abs(fPar) > 0.5 && (
              <g>
                <line
                  x1={tipX}
                  y1={tipY}
                  x2={fParEndX}
                  y2={tipY}
                  stroke="#f59e0b"
                  strokeWidth="2.2"
                  strokeDasharray="4 2"
                  markerEnd="url(#m06Amber)"
                />
                <text
                  x={(tipX + fParEndX) / 2}
                  y={tipY + 13}
                  textAnchor="middle"
                  fill="#f59e0b"
                  className="font-mono text-[9px] font-bold"
                >
                  F∥ (0 torsi)
                </text>
              </g>
            )}

            {/* Total Force vector F */}
            <line
              x1={tipX}
              y1={tipY}
              x2={fxEnd}
              y2={fyEnd}
              stroke="#f43f5e"
              strokeWidth="3"
              markerEnd="url(#m06Rose)"
            />
            <text
              x={fxEnd + (Math.cos(rad) >= 0 ? 8 : -8)}
              y={fyEnd - 4}
              textAnchor={Math.cos(rad) >= 0 ? 'start' : 'end'}
              fill="#f43f5e"
              className="font-mono text-[11px] font-bold"
            >
              F ({forceF} N)
            </text>

            {/* Angle θ badge */}
            <text
              x={tipX + 14}
              y={tipY - 12}
              className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px] font-bold"
            >
              θ={angleDeg}°
            </text>
          </svg>

          {/* Sine Curve τ(θ) */}
          <svg
            viewBox="0 0 300 96"
            className="w-full h-auto rounded-xl bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800"
            role="img"
            aria-label="Kurva torsi terhadap sudut gaya memuncak di 90 derajat"
          >
            <line x1="28" y1="82" x2="280" y2="82" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
            <line x1="28" y1="14" x2="28" y2="82" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
            <line x1="150" y1="20" x2="150" y2="82" className="stroke-emerald-500/40" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d={curvePts.join(' ')} fill="none" stroke="#06b6d4" strokeWidth="2.5" />
            <circle cx={dotX} cy={dotY} r="5.5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <text x="28" y="93" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px]">0°</text>
            <text x="150" y="93" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[9px] font-bold">90° (Maks)</text>
            <text x="272" y="93" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px]">180°</text>
            <text x="34" y="22" className="fill-cyan-700 dark:fill-cyan-300 font-mono text-[9px] font-bold">τ(θ)</text>
          </svg>

          <div className="space-y-2">
            <PhysicsSlider
              label="Sudut Gaya terhadap Kunci"
              symbol="\theta"
              value={angleDeg}
              min={0}
              max={180}
              step={5}
              valueFormatter={(v) => `${v}°`}
              onChange={setAngleDeg}
              accent="rose"
            />
            <div className="grid grid-cols-2 gap-3">
              <PhysicsSlider
                label="Lengan r"
                symbol="r"
                value={armR}
                min={0.2}
                max={0.7}
                step={0.05}
                valueFormatter={(v) => `${v.toFixed(2)} m`}
                onChange={setArmR}
                accent="cyan"
              />
              <PhysicsSlider
                label="Gaya F"
                symbol="F"
                value={forceF}
                min={10}
                max={100}
                step={5}
                valueFormatter={(v) => `${v} N`}
                onChange={setForceF}
                accent="emerald"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <ReadoutCard label="r⊥ = r sin θ" value={`${rPerp.toFixed(2)} m`} tone="indigo" />
          <ReadoutCard label="F⊥ = F sin θ" value={`${fPerp.toFixed(1)} N`} tone="emerald" />
          <ReadoutCard
            label="Torsi τ"
            value={`${torque.toFixed(1)} N·m`}
            sublabel={`Maks ${maxTorque.toFixed(1)}`}
            tone={torque < 0.5 ? 'rose' : 'cyan'}
          />
        </div>
      </div>
    </div>
  );
};
