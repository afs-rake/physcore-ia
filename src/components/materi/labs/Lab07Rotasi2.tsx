import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PhysicsSlider, ReadoutCard, usePrefersReducedMotion } from '../StudioControls';

type RollingShapeId = 'cylinder' | 'sphere' | 'hoop';

const ROLLING_SHAPES: {
  id: RollingShapeId;
  name: string;
  c: number;
  cFrac: string;
  muFormula: string;
}[] = [
  { id: 'cylinder', name: 'Silinder Pejal', c: 0.5, cFrac: '1/2', muFormula: '⅓ tan θ' },
  { id: 'sphere', name: 'Bola Pejal', c: 0.4, cFrac: '2/5', muFormula: '²⁄₇ tan θ' },
  { id: 'hoop', name: 'Cincin Tipis', c: 1.0, cFrac: '1', muFormula: '½ tan θ' },
];

export const Lab07Rotasi2: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [shapeId, setShapeId] = useState<RollingShapeId>('cylinder');
  const [angleDeg, setAngleDeg] = useState(36.9); // tan θ ≈ 3/4 (Soal 1 UAS!)
  const [muS, setMuS] = useState(0.35);
  const [showFbd, setShowFbd] = useState(true);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [progress, setProgress] = useState(0.32); // 0 = top, 1 = bottom

  const shape = ROLLING_SHAPES.find((s) => s.id === shapeId) ?? ROLLING_SHAPES[0];
  const g = 10;
  const H = 30; // Soal 1 reference height (m)
  const rad = (angleDeg * Math.PI) / 180;
  const sinT = Math.sin(rad);
  const cosT = Math.cos(rad);
  const tanT = Math.tan(rad);

  const muMin = (shape.c / (1 + shape.c)) * tanT;
  const isPureRolling = muS >= muMin - 0.0005;

  // Acceleration
  const aPure = (g * sinT) / (1 + shape.c);
  const muK = muS * 0.8;
  const aSlip = Math.max(0.2, g * (sinT - muK * cosT));
  const aActive = isPureRolling ? aPure : aSlip;

  // Velocity at bottom for pure rolling from H = 30 m
  const vBottomPure = Math.sqrt((2 * g * H) / (1 + shape.c));

  // Energy fractions at current descent progress
  const epFrac = 1 - progress;
  const ekTotalFrac = progress;
  const ekTransFrac = isPureRolling ? ekTotalFrac * (1 / (1 + shape.c)) : ekTotalFrac * 0.72;
  const ekRotFrac = isPureRolling ? ekTotalFrac * (shape.c / (1 + shape.c)) : ekTotalFrac * 0.14;
  const heatFrac = isPureRolling ? 0 : ekTotalFrac * 0.14;

  // Animate rolling descent
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      // Speed proportional to sqrt(aActive)
      const rate = 0.18 + (aActive / 10) * 0.25;
      setProgress((p) => {
        const next = p + dt * rate;
        return next > 1 ? 0 : next;
      });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, aActive]);

  // Inclined plane geometry in SVG (460 x 250)
  const baseRightX = 415;
  const baseY = 212;
  const rampLen = 300;
  const topX = baseRightX - rampLen * cosT;
  const topY = baseY - rampLen * sinT;

  // Unit vectors along ramp (downward +x) and normal outward (+y)
  const ux = cosT;
  const uy = sinT;
  const nx = sinT;
  const ny = -cosT;

  const rPx = 24;
  const sPx = 36 + progress * (rampLen - 76);
  const contactX = topX + sPx * ux;
  const contactY = topY + sPx * uy;
  const centerX = contactX + rPx * nx;
  const centerY = contactY + rPx * ny;

  // Spoke angle: pure rolling rotates by s / R, slip rotates slower
  const spokeAngleDeg = ((sPx / rPx) * (isPureRolling ? 1 : 0.45) * 180) / Math.PI;

  // Vector lengths for FBD
  const mgLen = 62;
  const nLen = mgLen * cosT;
  const mgSinLen = mgLen * sinT;
  const fsLen = Math.min(54, Math.max(18, (shape.c / (1 + shape.c)) * mgSinLen * 1.45));

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {ROLLING_SHAPES.map((s) => {
            const active = s.id === shape.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setShapeId(s.id)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                    : 'bg-white/90 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
                }`}
              >
                {s.name} <span className="font-mono opacity-80">(c={s.cFrac})</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setShapeId('cylinder');
              setAngleDeg(36.9);
              setMuS(0.25);
            }}
            className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 border border-amber-500/30 transition-colors"
          >
            Preset Soal 1 UAS (tan θ = 3/4)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFbd((v) => !v)}
            aria-pressed={showFbd}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              showFbd
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-800 dark:text-cyan-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            Vektor FBD
          </button>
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
            onClick={() => setProgress(0.05)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            aria-label="Ulangi dari puncak bidang miring"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 space-y-3">
          {/* Status Banner */}
          <div
            className={`rounded-xl px-3.5 py-2.5 border flex flex-wrap items-center justify-between gap-2 text-xs font-semibold ${
              isPureRolling
                ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-500/15 border-rose-500/40 text-rose-800 dark:text-rose-200'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {isPureRolling ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
              )}
              {isPureRolling
                ? `MENGGELINDING MURNI (Tanpa Slip): μ_s (${muS.toFixed(2)}) ≥ μ_s,min (${muMin.toFixed(2)})`
                : `TERGELINCIR / SLIP! μ_s (${muS.toFixed(2)}) < μ_s,min (${muMin.toFixed(2)}) ⇒ a ≠ αR & EM berkurang!`}
            </span>
            <span className="font-mono text-[11px] opacity-90">
              Syarat {shape.name}: μ_s ≥ {shape.muFormula}
            </span>
          </div>

          {/* Interactive Incline SVG */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-3">
            <svg
              viewBox="0 0 460 245"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Simulator bidang miring gerak menggelinding tanpa slip beserta vektor gaya bebas"
            >
              <defs>
                <marker id="m07Green" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#10b981" />
                </marker>
                <marker id="m07Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
                </marker>
                <marker id="m07Rose" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
                </marker>
                <marker id="m07Amber" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Ground */}
              <line x1="25" y1={baseY} x2="440" y2={baseY} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />

              {/* Ramp Triangle */}
              <polygon
                points={`${topX.toFixed(1)},${topY.toFixed(1)} ${topX.toFixed(1)},${baseY} ${baseRightX},${baseY}`}
                className="fill-indigo-500/10 dark:fill-indigo-400/10 stroke-slate-700 dark:stroke-slate-300"
                strokeWidth="2.5"
              />

              {/* Angle Arc */}
              <path
                d={`M ${baseRightX - 44} ${baseY} A 44 44 0 0 1 ${(baseRightX - 44 * cosT).toFixed(1)} ${(baseY - 44 * sinT).toFixed(1)}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <text
                x={baseRightX - 58}
                y={baseY - 10}
                fill="#f59e0b"
                className="font-mono text-[11px] font-bold"
              >
                θ={angleDeg.toFixed(1)}°
              </text>

              {/* Rolling Object */}
              <g transform={`translate(${centerX.toFixed(1)}, ${centerY.toFixed(1)})`}>
                <g transform={`rotate(${spokeAngleDeg.toFixed(1)})`}>
                  {shape.id === 'hoop' ? (
                    <circle
                      cx="0"
                      cy="0"
                      r={rPx - 3}
                      fill="none"
                      stroke="#6366f1"
                      strokeWidth="6.5"
                    />
                  ) : shape.id === 'sphere' ? (
                    <>
                      <circle
                        cx="0"
                        cy="0"
                        r={rPx}
                        fill="#06b6d4"
                        fillOpacity="0.24"
                        stroke="#06b6d4"
                        strokeWidth="2.5"
                      />
                      <ellipse
                        cx="0"
                        cy="0"
                        rx={rPx}
                        ry="8"
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="1.2"
                        strokeDasharray="3 2"
                      />
                    </>
                  ) : (
                    <circle
                      cx="0"
                      cy="0"
                      r={rPx}
                      fill="#6366f1"
                      fillOpacity="0.24"
                      stroke="#6366f1"
                      strokeWidth="2.5"
                    />
                  )}
                  {/* Spoke indicator so rotation is obvious */}
                  <line x1="0" y1="0" x2={rPx - 2} y2="0" className="stroke-amber-500" strokeWidth="2.5" />
                  <circle cx={rPx - 4} cy="0" r="3" fill="#f59e0b" />
                </g>
                <circle cx="0" cy="0" r="3" className="fill-slate-900 dark:fill-white" />
              </g>

              {/* Real-Time FBD Vectors */}
              {showFbd && (
                <g>
                  {/* Normal Force N from contact point outward */}
                  <line
                    x1={contactX}
                    y1={contactY}
                    x2={contactX + (rPx + nLen) * nx}
                    y2={contactY + (rPx + nLen) * ny}
                    stroke="#10b981"
                    strokeWidth="2.6"
                    markerEnd="url(#m07Green)"
                  />
                  <text
                    x={contactX + (rPx + nLen + 10) * nx}
                    y={contactY + (rPx + nLen + 10) * ny}
                    fill="#10b981"
                    className="font-mono text-[12px] font-extrabold"
                  >
                    N
                  </text>

                  {/* Static Friction f_s UP the incline at contact point */}
                  <line
                    x1={contactX}
                    y1={contactY}
                    x2={contactX - fsLen * ux}
                    y2={contactY - fsLen * uy}
                    stroke="#06b6d4"
                    strokeWidth="2.8"
                    markerEnd="url(#m07Cyan)"
                  />
                  <text
                    x={contactX - (fsLen + 14) * ux - 6 * nx}
                    y={contactY - (fsLen + 14) * uy - 6 * ny}
                    textAnchor="end"
                    fill="#06b6d4"
                    className="font-mono text-[11px] font-extrabold"
                  >
                    {isPureRolling ? 'f_s' : 'f_k (slip!)'}
                  </text>

                  {/* Gravity Mg vertically down */}
                  <line
                    x1={centerX}
                    y1={centerY}
                    x2={centerX}
                    y2={centerY + mgLen}
                    stroke="#f43f5e"
                    strokeWidth="2.4"
                    strokeDasharray="4 2"
                    markerEnd="url(#m07Rose)"
                  />
                  <text
                    x={centerX + 6}
                    y={centerY + mgLen - 2}
                    fill="#f43f5e"
                    className="font-mono text-[11px] font-bold"
                  >
                    Mg
                  </text>

                  {/* Component Mg sin θ down-ramp */}
                  <line
                    x1={centerX}
                    y1={centerY}
                    x2={centerX + mgSinLen * ux}
                    y2={centerY + mgSinLen * uy}
                    stroke="#f59e0b"
                    strokeWidth="2.6"
                    markerEnd="url(#m07Amber)"
                  />
                  <text
                    x={centerX + (mgSinLen + 8) * ux + 4}
                    y={centerY + (mgSinLen + 8) * uy}
                    fill="#f59e0b"
                    className="font-mono text-[10px] font-bold"
                  >
                    Mg sin θ
                  </text>
                </g>
              )}
            </svg>

            {/* Live Energy Split Bar */}
            <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  Pembagian Energi Saat Turun ({Math.round(progress * 100)}% lintasan)
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Translasi {(100 / (1 + shape.c)).toFixed(0)}% · Rotasi {((100 * shape.c) / (1 + shape.c)).toFixed(0)}%
                </span>
              </div>
              <div className="h-3.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                <div
                  className="h-full bg-amber-500 transition-all duration-100"
                  style={{ width: `${epFrac * 100}%` }}
                  title="Energi Potensial (Ep)"
                />
                <div
                  className="h-full bg-cyan-500 transition-all duration-100"
                  style={{ width: `${ekTransFrac * 100}%` }}
                  title="Energi Kinetik Translasi"
                />
                <div
                  className="h-full bg-indigo-500 transition-all duration-100"
                  style={{ width: `${ekRotFrac * 100}%` }}
                  title="Energi Kinetik Rotasi"
                />
                {heatFrac > 0 && (
                  <div
                    className="h-full bg-rose-500 transition-all duration-100"
                    style={{ width: `${heatFrac * 100}%` }}
                    title="Disipasi Panas (Slip)"
                  />
                )}
              </div>
              <div className="flex flex-wrap gap-3 text-[10px] font-mono text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" /> Ep {(epFrac * 100).toFixed(0)}%
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500" /> Ek_trans {(ekTransFrac * 100).toFixed(0)}%
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500" /> Ek_rot {(ekRotFrac * 100).toFixed(0)}%
                </span>
                {heatFrac > 0 && (
                  <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-bold">
                    <span className="w-2.5 h-2.5 rounded-sm bg-rose-500" /> Panas Slip {(heatFrac * 100).toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Controls & Readouts */}
        <div className="xl:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-4 space-y-3">
            <PhysicsSlider
              label="Sudut Kemiringan"
              symbol="\theta"
              value={angleDeg}
              min={12}
              max={58}
              step={0.5}
              valueFormatter={(v) => `${v.toFixed(1)}° (tan=${Math.tan((v * Math.PI) / 180).toFixed(2)})`}
              onChange={setAngleDeg}
              accent="amber"
            />
            <PhysicsSlider
              label="Koefisien Gesek Permukaan"
              symbol="\mu_s"
              value={muS}
              min={0.05}
              max={0.8}
              step={0.01}
              valueFormatter={(v) => v.toFixed(2)}
              onChange={setMuS}
              accent={isPureRolling ? 'emerald' : 'rose'}
            />
            <PhysicsSlider
              label="Posisi di Lintasan (Manual Scrub)"
              symbol="s"
              value={progress}
              min={0}
              max={1}
              step={0.02}
              valueFormatter={(v) => `${Math.round(v * 100)}%`}
              onChange={(v) => {
                setIsPlaying(false);
                setProgress(v);
              }}
              accent="indigo"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ReadoutCard
              label="Ambang μ_s,min"
              value={muMin.toFixed(3)}
              sublabel={shape.muFormula}
              tone={isPureRolling ? 'emerald' : 'rose'}
            />
            <ReadoutCard
              label="a_com"
              value={`${aActive.toFixed(2)} m/s²`}
              sublabel={isPureRolling ? `g sin θ / (1+${shape.cFrac})` : 'Mode slip (f_k)'}
              tone="cyan"
            />
            <ReadoutCard
              label="v Dasar (30m)"
              value={isPureRolling ? `${vBottomPure.toFixed(1)} m/s` : '< v_murni'}
              sublabel={isPureRolling ? 'Soal 1: 20,0 m/s' : 'EM berkurang'}
              tone="indigo"
            />
            <ReadoutCard
              label="v Puncak"
              value={isPureRolling ? '2 × v_com' : '≠ 2 × v_com'}
              sublabel={isPureRolling ? 'v_P (kontak) = 0' : 'v_P ≠ 0 (slip!)'}
              tone="amber"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
