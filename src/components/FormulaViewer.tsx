import React, { useEffect, useMemo, useState } from 'react';
import { Search, Copy, Check, Calculator, Star, X } from 'lucide-react';
import { formulaData } from '../data/formulaData';
import type { ModuleCategory } from '../types/physics';
import { MathTex } from './MathTex';

const FORMULA_CATEGORIES: ('Semua' | ModuleCategory | 'Trigonometri Ujian')[] = [
  'Semua',
  'Momentum Linear',
  'Dinamika Rotasi I',
  'Dinamika Rotasi II',
  'Elastisitas',
  'Osilasi (GHS)',
  'Gelombang Mekanik',
  'Mekanika Fluida',
  'Trigonometri Ujian',
];

export const FormulaViewer: React.FC = () => {
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | ModuleCategory | 'Trigonometri Ujian'
  >('Semua');
  const [onlyHighYield, setOnlyHighYield] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 4 Real-Time Verification Solvers
  const [calcTab, setCalcTab] = useState<'rolling' | 'young' | 'fluid' | 'waveshm'>('rolling');

  // 1. Rolling Down an Incline (defaults: Soal 1)
  const [rollShape, setRollShape] = useState('0.5');
  const [rollTheta, setRollTheta] = useState('36.87');
  const [rollH, setRollH] = useState('30');
  const [rollG, setRollG] = useState('10');

  // 2. Young's Modulus (defaults: Soal 2c)
  const [forceN, setForceN] = useState('700');
  const [lengthM, setLengthM] = useState('1');
  const [radiusMm, setRadiusMm] = useState('2');
  const [youngGPa, setYoungGPa] = useState('70');

  // 3. Hydrostatic Pressure & Buoyancy (defaults: Soal 3b)
  const [rhoFluid, setRhoFluid] = useState('1000');
  const [rhoSolid, setRhoSolid] = useState('8000');
  const [areaCm2, setAreaCm2] = useState('10');
  const [heightCm, setHeightCm] = useState('10');
  const [subPct, setSubPct] = useState('50');
  const [pAtm, setPAtm] = useState('100000');

  // 4. Mechanical Waves & SHM (defaults: Soal 4 + Wave)
  const [tensionN, setTensionN] = useState('180');
  const [linearDensity, setLinearDensity] = useState('0.005');
  const [waveAmp, setWaveAmp] = useState('0.02');
  const [waveOmega, setWaveOmega] = useState('100');
  const [springK, setSpringK] = useState('50');
  const [massKg, setMassKg] = useState('0.5');
  const [ampM, setAmpM] = useState('0.1');
  const [dampingB, setDampingB] = useState('2');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawQuery.trim().toLowerCase());
    }, 180);
    return () => window.clearTimeout(timer);
  }, [rawQuery]);

  const filteredFormulas = useMemo(() => {
    return formulaData.filter((item) => {
      if (selectedCategory !== 'Semua' && item.category !== selectedCategory) return false;
      if (onlyHighYield && !item.highYield) return false;
      if (!debouncedQuery) return true;

      const haystack = [
        item.title,
        item.category,
        item.latex,
        item.condition || '',
        ...item.tags,
        ...item.variables.map((v) => `${v.symbol} ${v.meaning}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(debouncedQuery);
    });
  }, [selectedCategory, onlyHighYield, debouncedQuery]);

  const handleCopyLatex = async (id: string, latex: string) => {
    try {
      await navigator.clipboard.writeText(latex);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  // Solver 1: Rolling
  const rollingOut = useMemo(() => {
    const c = Number.parseFloat(rollShape);
    const th = (Number.parseFloat(rollTheta) * Math.PI) / 180;
    const H = Number.parseFloat(rollH);
    const g = Number.parseFloat(rollG);
    if ([c, th, H, g].some((v) => Number.isNaN(v)) || th <= 0 || th >= Math.PI / 2 || H <= 0 || g <= 0) {
      return null;
    }
    const a = (g * Math.sin(th)) / (1 + c);
    const muMin = (c / (1 + c)) * Math.tan(th);
    const vBase = Math.sqrt((2 * g * H) / (1 + c));
    return { a, muMin, vBase };
  }, [rollShape, rollTheta, rollH, rollG]);

  // Solver 2: Young
  const youngOutput = useMemo(() => {
    const F = Number.parseFloat(forceN);
    const L0 = Number.parseFloat(lengthM);
    const r = Number.parseFloat(radiusMm) * 1e-3;
    const E = Number.parseFloat(youngGPa) * 1e9;
    if ([F, L0, r, E].some((v) => Number.isNaN(v) || v <= 0)) return null;
    const A = Math.PI * r * r;
    const stress = F / A;
    const deltaL = (F * L0) / (A * E);
    const strain = deltaL / L0;
    const piCoeff = deltaL * Math.PI * 100;
    return { stress, deltaL, strain, piCoeff };
  }, [forceN, lengthM, radiusMm, youngGPa]);

  // Solver 3: Hydrostatic & Buoyancy
  const fluidOutput = useMemo(() => {
    const rf = Number.parseFloat(rhoFluid);
    const rs = Number.parseFloat(rhoSolid);
    const A = Number.parseFloat(areaCm2) * 1e-4;
    const H = Number.parseFloat(heightCm) * 1e-2;
    const fsub = Number.parseFloat(subPct) / 100;
    const P0 = Number.parseFloat(pAtm);
    const g = 10;
    if ([rf, rs, A, H, fsub, P0].some((v) => Number.isNaN(v)) || rf <= 0 || rs <= 0 || A <= 0 || H <= 0 || fsub < 0 || fsub > 1) {
      return null;
    }
    const V = A * H;
    const Vsub = V * fsub;
    const h = H * fsub;
    const W = rs * V * g;
    const FA = rf * Vsub * g;
    const Wapp = W - FA;
    const Pgauge = rf * g * h;
    const Pabs = P0 + Pgauge;
    const Falas = Pabs * A;
    return { W, FA, Wapp, Pgauge, Pabs, Falas };
  }, [rhoFluid, rhoSolid, areaCm2, heightCm, subPct, pAtm]);

  // Solver 4: Waves & SHM
  const waveShmOut = useMemo(() => {
    const FT = Number.parseFloat(tensionN);
    const mu = Number.parseFloat(linearDensity);
    const ym = Number.parseFloat(waveAmp);
    const ww = Number.parseFloat(waveOmega);
    const k = Number.parseFloat(springK);
    const m = Number.parseFloat(massKg);
    const A = Number.parseFloat(ampM);
    const b = Number.parseFloat(dampingB);

    const wave =
      [FT, mu, ym, ww].every((v) => !Number.isNaN(v) && v > 0)
        ? { v: Math.sqrt(FT / mu), pAvg: 0.5 * mu * Math.sqrt(FT / mu) * Math.pow(ww * ym, 2) }
        : null;

    let shm = null;
    if ([k, m, A].every((v) => !Number.isNaN(v) && v > 0) && !Number.isNaN(b) && b >= 0) {
      const omega = Math.sqrt(k / m);
      const period = (2 * Math.PI) / omega;
      const freq = 1 / period;
      const energy = 0.5 * k * A * A;
      const bc = 2 * Math.sqrt(m * k);
      const regime =
        b === 0
          ? 'Tak Teredam (GHS Ideal)'
          : b < bc
          ? `Underdamped (ω_D = ${Math.sqrt(k / m - (b * b) / (4 * m * m)).toFixed(2)} rad/s)`
          : Math.abs(b - bc) < 1e-6
          ? 'Critical Damping'
          : 'Overdamped';
      shm = { omega, period, freq, energy, bc, regime };
    }
    return { wave, shm };
  }, [tensionN, linearDensity, waveAmp, waveOmega, springK, massKg, ampM, dampingB]);

  const inputCls =
    'w-full px-3 py-2 rounded-xl font-mono text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500';

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 4 Real-Time Physics Verification Calculators */}
      <section className="glass-card rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                4 Kalkulator Verifikasi Fisika Real-Time
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Uji cepat hitungan Rolling, Elastisitas, Fluida/Apung, dan Gelombang/GHS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-x-auto">
            {[
              { id: 'rolling' as const, label: '1. Rolling' },
              { id: 'young' as const, label: '2. Elastisitas' },
              { id: 'fluid' as const, label: '3. Fluida' },
              { id: 'waveshm' as const, label: '4. Gelombang & GHS' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCalcTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                  calcTab === t.id
                    ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-cyan-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Solver 1: Rolling Down an Incline */}
        {calcTab === 'rolling' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <label className="space-y-1 col-span-2 lg:col-span-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Bentuk Benda (c)</span>
                <select value={rollShape} onChange={(e) => setRollShape(e.target.value)} className={inputCls}>
                  <option value="0.5">Silinder Pejal (c = 1/2)</option>
                  <option value="1">Cincin / Berongga (c = 1)</option>
                  <option value="0.4">Bola Pejal (c = 2/5)</option>
                  <option value="0.6667">Kulit Bola Tipis (c = 2/3)</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Sudut θ (°)</span>
                <input type="number" step="any" value={rollTheta} onChange={(e) => setRollTheta(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Tinggi H (m)</span>
                <input type="number" step="any" value={rollH} onChange={(e) => setRollH(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Gravitasi g (m/s²)</span>
                <input type="number" step="any" value={rollG} onChange={(e) => setRollG(e.target.value)} className={inputCls} />
              </label>
            </div>
            {rollingOut ? (
              <div className="rounded-xl p-4 bg-indigo-50/70 dark:bg-slate-950/80 border border-indigo-200/80 dark:border-cyan-500/30 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono tabular-nums">
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Percepatan a_com</div>
                    <div className="text-lg font-bold text-cyan-600 dark:text-cyan-400">{rollingOut.a.toFixed(3)} m/s²</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Gesek Statis Min μ_s,min</div>
                    <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{rollingOut.muMin.toFixed(4)}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Laju di Dasar v_base</div>
                    <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{rollingOut.vBase.toFixed(3)} m/s</div>
                  </div>
                </div>
                <MathTex
                  math={`a_{\\text{com}} = \\frac{g\\sin\\theta}{1+c} = ${rollingOut.a.toFixed(3)}\\text{ m/s}^2, \\quad \\mu_{s,\\min} = \\frac{c}{1+c}\\tan\\theta = ${rollingOut.muMin.toFixed(4)}, \\quad v_{\\text{base}} = \\sqrt{\\frac{2gH}{1+c}} = ${rollingOut.vBase.toFixed(3)}\\text{ m/s}`}
                  display
                />
              </div>
            ) : (
              <p className="text-xs text-rose-500">Masukkan sudut 0° &lt; θ &lt; 90°, H &gt; 0, dan g &gt; 0.</p>
            )}
          </div>
        )}

        {/* Solver 2: Young's Modulus */}
        {calcTab === 'young' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Gaya Tarik F (N)</span>
                <input id="calc-young-f" type="number" step="any" value={forceN} onChange={(e) => setForceN(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Panjang Awal L₀ (m)</span>
                <input id="calc-young-l0" type="number" step="any" value={lengthM} onChange={(e) => setLengthM(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Jari-jari Kawat r (mm)</span>
                <input id="calc-young-r" type="number" step="any" value={radiusMm} onChange={(e) => setRadiusMm(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Modulus Young Y (GPa)</span>
                <input id="calc-young-e" type="number" step="any" value={youngGPa} onChange={(e) => setYoungGPa(e.target.value)} className={inputCls} />
              </label>
            </div>
            {youngOutput ? (
              <div className="rounded-xl p-4 bg-indigo-50/70 dark:bg-slate-950/80 border border-indigo-200/80 dark:border-cyan-500/30 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono tabular-nums">
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Tegangan σ = F/A</div>
                    <div className="text-base font-bold text-indigo-600 dark:text-indigo-400">{(youngOutput.stress / 1e6).toFixed(2)} MPa</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Regangan ε = ΔL/L₀</div>
                    <div className="text-base font-bold text-cyan-600 dark:text-cyan-400">{youngOutput.strain.toExponential(3)}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Pertambahan Panjang ΔL</div>
                    <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">{(youngOutput.deltaL * 1000).toFixed(4)} mm</div>
                  </div>
                </div>
                <MathTex
                  math={`\\Delta L = \\frac{FL_0}{\\pi r^2 Y} = \\frac{${youngOutput.piCoeff.toFixed(3)}}{\\pi}\\times 10^{-2}\\text{ m} = ${(youngOutput.deltaL * 1000).toFixed(4)}\\text{ mm}`}
                  display
                />
              </div>
            ) : (
              <p className="text-xs text-rose-500">Masukkan semua nilai positif.</p>
            )}
          </div>
        )}

        {/* Solver 3: Hydrostatic Pressure & Buoyancy */}
        {calcTab === 'fluid' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">ρ_fluida (kg/m³)</span>
                <input type="number" step="any" value={rhoFluid} onChange={(e) => setRhoFluid(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">ρ_benda (kg/m³)</span>
                <input type="number" step="any" value={rhoSolid} onChange={(e) => setRhoSolid(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Luas A (cm²)</span>
                <input type="number" step="any" value={areaCm2} onChange={(e) => setAreaCm2(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Tinggi H (cm)</span>
                <input type="number" step="any" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Tercelup (%)</span>
                <input type="number" min="0" max="100" step="any" value={subPct} onChange={(e) => setSubPct(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">P₀ (Pa)</span>
                <input type="number" step="any" value={pAtm} onChange={(e) => setPAtm(e.target.value)} className={inputCls} />
              </label>
            </div>
            {fluidOutput ? (
              <div className="rounded-xl p-4 bg-cyan-50/70 dark:bg-slate-950/80 border border-cyan-200/80 dark:border-cyan-500/30 space-y-3">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 font-mono tabular-nums">
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">W Udara / F_A</div>
                    <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{fluidOutput.W.toFixed(2)} N / {fluidOutput.FA.toFixed(2)} N</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Berat Semu W′</div>
                    <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{fluidOutput.Wapp.toFixed(2)} N</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">P_gauge / P_abs</div>
                    <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">{fluidOutput.Pgauge.toFixed(0)} / {fluidOutput.Pabs.toFixed(0)} Pa</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500">Gaya Alas F_alas</div>
                    <div className="text-sm font-bold text-amber-600 dark:text-amber-400">{fluidOutput.Falas.toFixed(2)} N</div>
                  </div>
                </div>
                <MathTex
                  math={`F_A = ${fluidOutput.FA.toFixed(2)}\\text{ N}, \\quad W' = W - F_A = ${fluidOutput.Wapp.toFixed(2)}\\text{ N}, \\quad F_{\\text{alas}} = (P_0 + \\rho_f g h)A = ${fluidOutput.Falas.toFixed(2)}\\text{ N}`}
                  display
                />
              </div>
            ) : (
              <p className="text-xs text-rose-500">Periksa input (persen tercelup 0–100%).</p>
            )}
          </div>
        )}

        {/* Solver 4: Mechanical Waves & SHM */}
        {calcTab === 'waveshm' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono font-bold uppercase text-cyan-700 dark:text-cyan-400">
                A. Gelombang pada Tali
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Tegangan F_T (N)</span>
                  <input type="number" step="any" value={tensionN} onChange={(e) => setTensionN(e.target.value)} className={inputCls} />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Rapat μ (kg/m)</span>
                  <input type="number" step="any" value={linearDensity} onChange={(e) => setLinearDensity(e.target.value)} className={inputCls} />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Amplitudo y_m (m)</span>
                  <input type="number" step="any" value={waveAmp} onChange={(e) => setWaveAmp(e.target.value)} className={inputCls} />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Frekuensi ω (rad/s)</span>
                  <input type="number" step="any" value={waveOmega} onChange={(e) => setWaveOmega(e.target.value)} className={inputCls} />
                </label>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                {waveShmOut.wave ? (
                  <MathTex
                    math={`v = \\sqrt{\\frac{F_T}{\\mu}} = ${waveShmOut.wave.v.toFixed(2)}\\text{ m/s}, \\quad P_{\\text{avg}} = ${waveShmOut.wave.pAvg.toFixed(3)}\\text{ W}`}
                    display
                  />
                ) : (
                  <span className="text-xs text-rose-500">Masukkan semua nilai positif.</span>
                )}
              </div>
            </div>

            <div className="rounded-xl p-4 bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono font-bold uppercase text-indigo-700 dark:text-indigo-400">
                B. Osilasi Pegas (GHS &amp; Teredam)
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Konstanta k (N/m)</span>
                  <input type="number" step="any" value={springK} onChange={(e) => setSpringK(e.target.value)} className={inputCls} />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Massa m (kg)</span>
                  <input type="number" step="any" value={massKg} onChange={(e) => setMassKg(e.target.value)} className={inputCls} />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Amplitudo x_m (m)</span>
                  <input type="number" step="any" value={ampM} onChange={(e) => setAmpM(e.target.value)} className={inputCls} />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-slate-500">Redaman b (kg/s)</span>
                  <input type="number" step="any" value={dampingB} onChange={(e) => setDampingB(e.target.value)} className={inputCls} />
                </label>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                {waveShmOut.shm ? (
                  <>
                    <MathTex
                      math={`\\omega = ${waveShmOut.shm.omega.toFixed(2)}\\text{ rad/s}, \\; T = ${waveShmOut.shm.period.toFixed(3)}\\text{ s}, \\; E = ${waveShmOut.shm.energy.toFixed(3)}\\text{ J}`}
                      display
                    />
                    <div className="text-center font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      b_c = 2√(mk) = {waveShmOut.shm.bc.toFixed(2)} kg/s ⇒ <strong>{waveShmOut.shm.regime}</strong>
                    </div>
                  </>
                ) : (
                  <span className="text-xs text-rose-500">Masukkan k, m, x_m &gt; 0 dan b ≥ 0.</span>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Formula Vault Search & Filter Controls */}
      <section className="space-y-4">
        <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="formula-search-input"
                type="text"
                role="searchbox"
                aria-label="Cari rumus fisika"
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
                placeholder='Cari rumus... (contoh: "Archimedes", "Roket", "Bendungan", "Doppler", "Fasor")'
                className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              {rawQuery && (
                <button
                  type="button"
                  onClick={() => setRawQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyHighYield((h) => !h)}
              aria-pressed={onlyHighYield}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors shrink-0 ${
                onlyHighYield
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${onlyHighYield ? 'fill-current' : ''}`} aria-hidden="true" />
              Prioritas UAS
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {FORMULA_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Formula Results Grid */}
        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 px-1">
          Menampilkan {filteredFormulas.length} dari {formulaData.length} persamaan
        </div>

        {filteredFormulas.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center space-y-2">
            <p className="font-semibold text-slate-700 dark:text-slate-300">
              Tidak ditemukan rumus untuk &ldquo;{debouncedQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setRawQuery('');
                setSelectedCategory('Semua');
                setOnlyHighYield(false);
              }}
              className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              Reset semua filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFormulas.map((item) => (
              <article
                key={item.id}
                className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-cyan-500/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                          {item.category}
                        </span>
                        {item.highYield && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                            <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                            UAS
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyLatex(item.id, item.latex)}
                      title="Salin kode LaTeX"
                      aria-label={`Salin LaTeX ${item.title}`}
                      className="p-2 rounded-lg text-slate-400 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="rounded-xl px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 text-indigo-950 dark:text-cyan-100">
                    <MathTex math={item.latex} display />
                  </div>

                  {item.variables.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                      {item.variables.map((v, idx) => (
                        <span key={idx} className="inline-flex items-baseline gap-1">
                          <MathTex math={v.symbol} className="text-slate-900 dark:text-slate-200 font-semibold" />
                          <span>: {v.meaning}</span>
                          {v.unit && (
                            <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                              [{v.unit}]
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.condition && (
                    <p className="text-xs italic text-slate-500 dark:text-slate-400 border-l-2 border-cyan-500/50 pl-2.5">
                      {item.condition}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
