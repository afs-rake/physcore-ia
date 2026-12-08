import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { PhysicsSlider, ReadoutCard, usePrefersReducedMotion } from '../StudioControls';

type WaveMode = 'traveling' | 'standing';
type WaveDir = 'right' | 'left';

export const Lab10Gelombang: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [mode, setMode] = useState<WaveMode>('traveling');
  const [direction, setDirection] = useState<WaveDir>('right');
  const [amp, setAmp] = useState(1.2); // meters
  const [wavelength, setWavelength] = useState(4.0); // meters (Soal 5: k = π/2 ⇒ λ = 4 m)
  const [freq, setFreq] = useState(1.0); // Hz
  const [harmonicN, setHarmonicN] = useState(3); // n = 1, 2, 3, 4 for standing wave
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [time, setTime] = useState(0.15);

  const k = (2 * Math.PI) / wavelength;
  const omega = 2 * Math.PI * freq;
  const waveSpeed = wavelength * freq;
  const sign = direction === 'right' ? -1 : 1; // kx - ωt (+x) vs kx + ωt (-x)

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      setTime((t) => (t + dt * 0.7) % 100);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  // SVG Wave Canvas Coordinates (480 x 210)
  const xStart = 34;
  const xEnd = 446;
  const spanPx = xEnd - xStart; // 412 px representing L = 8 m
  const domainL = 8.0; // meters
  const midY = 106;
  const pxPerMeterY = 34;

  const toSvgX = (xm: number) => xStart + (xm / domainL) * spanPx;

  // Build wave path
  const wavePoints: string[] = [];
  const envTopPoints: string[] = [];
  const envBotPoints: string[] = [];
  const standingK = (harmonicN * Math.PI) / domainL;
  const standingAmp = Math.min(1.6, amp * 1.15);

  const samples = 140;
  for (let i = 0; i <= samples; i++) {
    const xm = (i / samples) * domainL;
    const sx = toSvgX(xm);
    if (mode === 'traveling') {
      const ym = amp * Math.sin(k * xm + sign * omega * time);
      const sy = midY - ym * pxPerMeterY;
      wavePoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    } else {
      const spatial = standingAmp * Math.sin(standingK * xm);
      const ym = spatial * Math.cos(omega * time);
      const sy = midY - ym * pxPerMeterY;
      wavePoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      envTopPoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${(midY - Math.abs(spatial) * pxPerMeterY).toFixed(1)}`);
      envBotPoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${(midY + Math.abs(spatial) * pxPerMeterY).toFixed(1)}`);
    }
  }

  // Tracked single particle at x0 = 3.0 m (pure vertical oscillation!)
  const particleXm = 3.0;
  const particleSvgX = toSvgX(particleXm);
  const particleYm = amp * Math.sin(k * particleXm + sign * omega * time);
  const particleSvgY = midY - particleYm * pxPerMeterY;
  const particleVy = sign * omega * amp * Math.cos(k * particleXm + sign * omega * time);
  const vyArrowPx = Math.max(-36, Math.min(36, (particleVy / Math.max(0.1, omega * amp)) * 32));

  // Tracked traveling crest position (sin = +1 ⇒ kx + sign*ωt = π/2 + 2mπ)
  const rawCrest = (Math.PI / 2 - sign * omega * time) / k;
  const crestXm = ((rawCrest % domainL) + domainL) % domainL;
  const crestSvgX = toSvgX(crestXm);
  const crestSvgY = midY - amp * pxPerMeterY;

  // Standing wave Nodes & Antinodes
  const nodesXm: number[] = [];
  const antinodesXm: number[] = [];
  for (let j = 0; j <= harmonicN; j++) {
    nodesXm.push((j * domainL) / harmonicN);
  }
  for (let j = 0; j < harmonicN; j++) {
    antinodesXm.push(((j + 0.5) * domainL) / harmonicN);
  }

  return (
    <div className="space-y-4">
      {/* Mode & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl p-1 bg-slate-200/80 dark:bg-slate-900 border border-slate-300/70 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setMode('traveling')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === 'traveling'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Gelombang Berjalan
          </button>
          <button
            type="button"
            onClick={() => setMode('standing')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === 'standing'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Gelombang Stasioner (Simpul &amp; Perut)
          </button>
        </div>

        <div className="flex items-center gap-2">
          {mode === 'traveling' ? (
            <div className="inline-flex rounded-xl p-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setDirection('right')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-colors ${
                  direction === 'right'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                kx − ωt (→ +x)
              </button>
              <button
                type="button"
                onClick={() => setDirection('left')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-colors ${
                  direction === 'left'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                kx + ωt (← −x)
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setHarmonicN(n)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors ${
                    harmonicN === n
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  n={n}
                </button>
              ))}
            </div>
          )}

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
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            aria-label="Reset fase gelombang"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-3 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold text-indigo-700 dark:text-cyan-400">
              {mode === 'traveling'
                ? `y(x,t) = ${amp.toFixed(1)} sin(${k.toFixed(2)}x ${direction === 'right' ? '−' : '+'} ${omega.toFixed(1)}t)`
                : `y(x,t) = ${(2 * amp).toFixed(1)} sin(${harmonicN}πx / L) cos(${omega.toFixed(1)}t)  · Harmonik ke-${harmonicN}`}
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {mode === 'traveling' ? 'Partikel: vertikal · Puncak: horizontal' : `Jarak N–N = λ/2 = ${(domainL / harmonicN).toFixed(2)} m`}
            </span>
          </div>

          <svg
            viewBox="0 0 480 212"
            className="w-full h-auto rounded-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 select-none"
            role="img"
            aria-label="Synthesizer gelombang mekanik berjalan dan stasioner"
          >
            <defs>
              <marker id="m10Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
              </marker>
              <marker id="m10Amber" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6.5,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Equilibrium Axis */}
            <line x1={xStart} y1={midY} x2={xEnd} y2={midY} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
            {/* Fixed string walls in standing mode */}
            {mode === 'standing' && (
              <>
                <rect x={xStart - 8} y="40" width="8" height="132" rx="2" className="fill-slate-400 dark:fill-slate-600" />
                <rect x={xEnd} y="40" width="8" height="132" rx="2" className="fill-slate-400 dark:fill-slate-600" />
                {/* Dashed envelope */}
                <path d={envTopPoints.join(' ')} fill="none" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d={envBotPoints.join(' ')} fill="none" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 3" />
              </>
            )}

            {/* Main Wave Curve */}
            <path d={wavePoints.join(' ')} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />

            {/* TRAVELING MODE ANNOTATIONS */}
            {mode === 'traveling' && (
              <g>
                {/* Vertical guide rail proving particle ONLY moves up & down */}
                <line
                  x1={particleSvgX}
                  y1={midY - amp * pxPerMeterY - 12}
                  x2={particleSvgX}
                  y2={midY + amp * pxPerMeterY + 12}
                  stroke="#06b6d4"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                />
                {/* Vertical velocity vector v_y */}
                {Math.abs(vyArrowPx) > 4 && (
                  <line
                    x1={particleSvgX}
                    y1={particleSvgY}
                    x2={particleSvgX}
                    y2={particleSvgY - vyArrowPx}
                    stroke="#06b6d4"
                    strokeWidth="2.6"
                    markerEnd="url(#m10Cyan)"
                  />
                )}
                {/* Glowing cyan particle bead */}
                <circle cx={particleSvgX} cy={particleSvgY} r="9" fill="#06b6d4" opacity="0.25" />
                <circle cx={particleSvgX} cy={particleSvgY} r="5.5" fill="#06b6d4" stroke="#fff" strokeWidth="1.5" />
                <text x={particleSvgX + 10} y="196" fill="#06b6d4" className="font-mono text-[10px] font-bold">
                  Partikel (hanya naik-turun!)
                </text>

                {/* Traveling Crest Marker (moves horizontally!) */}
                <circle cx={crestSvgX} cy={crestSvgY} r="5" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
                <line
                  x1={crestSvgX}
                  y1={crestSvgY - 14}
                  x2={crestSvgX + (direction === 'right' ? 34 : -34)}
                  y2={crestSvgY - 14}
                  stroke="#f59e0b"
                  strokeWidth="2.4"
                  markerEnd="url(#m10Amber)"
                />
                <text
                  x={crestSvgX}
                  y={crestSvgY - 22}
                  textAnchor="middle"
                  fill="#f59e0b"
                  className="font-mono text-[10px] font-bold"
                >
                  Puncak v={waveSpeed.toFixed(1)} m/s
                </text>
              </g>
            )}

            {/* STANDING MODE ANNOTATIONS: Nodes & Antinodes */}
            {mode === 'standing' && (
              <g>
                {nodesXm.map((nx, idx) => {
                  const sx = toSvgX(nx);
                  return (
                    <g key={`node-${idx}`}>
                      <circle cx={sx} cy={midY} r="5.5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
                      <text
                        x={sx}
                        y={midY + 20}
                        textAnchor="middle"
                        fill="#f43f5e"
                        className="font-mono text-[10px] font-extrabold"
                      >
                        N{idx}
                      </text>
                    </g>
                  );
                })}
                {antinodesXm.map((ax, idx) => {
                  const sx = toSvgX(ax);
                  const topY = midY - standingAmp * pxPerMeterY;
                  return (
                    <g key={`anti-${idx}`}>
                      <line x1={sx} y1={topY} x2={sx} y2={midY + standingAmp * pxPerMeterY} stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" />
                      <circle cx={sx} cy={topY} r="4.5" fill="#10b981" stroke="#fff" strokeWidth="1.3" />
                      <text
                        x={sx}
                        y={topY - 8}
                        textAnchor="middle"
                        fill="#10b981"
                        className="font-mono text-[10px] font-extrabold"
                      >
                        Perut {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* Legend footer inside SVG */}
            {mode === 'standing' && (
              <text x="240" y="198" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]">
                Merah (N) = Simpul (diam) · Hijau = Perut (amplitudo maks 2A) · {harmonicN + 1} Simpul, {harmonicN} Perut
              </text>
            )}
          </svg>
        </div>

        {/* Right Controls & Readouts */}
        <div className="xl:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-4 space-y-3">
            <PhysicsSlider
              label="Amplitudo"
              symbol="A"
              value={amp}
              min={0.4}
              max={1.8}
              step={0.1}
              valueFormatter={(v) => `${v.toFixed(1)} m`}
              onChange={setAmp}
              accent="indigo"
            />
            {mode === 'traveling' ? (
              <PhysicsSlider
                label="Panjang Gelombang"
                symbol="\lambda"
                value={wavelength}
                min={1.6}
                max={6.4}
                step={0.2}
                valueFormatter={(v) => `${v.toFixed(1)} m`}
                onChange={setWavelength}
                accent="cyan"
              />
            ) : (
              <PhysicsSlider
                label="Orde Harmonik (Jumlah Perut)"
                symbol="n"
                value={harmonicN}
                min={1}
                max={4}
                step={1}
                valueFormatter={(v) => `n = ${v} (λ = ${(2 * domainL / v).toFixed(2)} m)`}
                onChange={setHarmonicN}
                accent="emerald"
              />
            )}
            <PhysicsSlider
              label="Frekuensi"
              symbol="f"
              value={freq}
              min={0.25}
              max={2.5}
              step={0.05}
              valueFormatter={(v) => `${v.toFixed(2)} Hz`}
              onChange={setFreq}
              accent="amber"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ReadoutCard
              label="Cepat Rambat v"
              value={`${(mode === 'traveling' ? waveSpeed : (2 * domainL / harmonicN) * freq).toFixed(2)} m/s`}
              sublabel="v = λ · f"
              tone="cyan"
            />
            <ReadoutCard
              label="Bilangan k"
              value={`${(mode === 'traveling' ? k : standingK).toFixed(2)} rad/m`}
              sublabel="k = 2π / λ"
              tone="indigo"
            />
            <ReadoutCard
              label="Frekuensi Sudut ω"
              value={`${omega.toFixed(2)} rad/s`}
              sublabel="ω = 2πf"
              tone="amber"
            />
            <ReadoutCard
              label={mode === 'traveling' ? 'Arah Rambat' : 'Simpul / Perut'}
              value={mode === 'traveling' ? (direction === 'right' ? 'Kanan (+x)' : 'Kiri (−x)') : `${harmonicN + 1} N · ${harmonicN} A`}
              sublabel={mode === 'traveling' ? (direction === 'right' ? 'Tanda −ωt' : 'Tanda +ωt') : 'Ujung terikat'}
              tone="emerald"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
