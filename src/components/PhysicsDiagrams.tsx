import React from 'react';
import type { DiagramId } from '../types/physics';

interface PhysicsDiagramProps {
  id: DiagramId;
}

export const PhysicsDiagram: React.FC<PhysicsDiagramProps> = ({ id }) => {
  switch (id) {
    case 'inclined-cylinder':
      return (
        <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 p-4">
          <svg viewBox="0 0 380 185" className="w-full max-w-md mx-auto h-auto" role="img" aria-label="Silinder pejal di puncak bidang miring">
            {/* Ground & incline */}
            <line x1="28" y1="158" x2="352" y2="158" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />
            <polygon points="74,48 74,158 318,158" className="fill-indigo-500/10 dark:fill-indigo-400/10 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
            {/* Height annotation */}
            <line x1="60" y1="48" x2="60" y2="158" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="53" y="108" textAnchor="end" className="fill-cyan-700 dark:fill-cyan-300 font-mono text-[11px] font-semibold">H=30m</text>
            {/* Angle arc */}
            <path d="M 280 158 A 38 38 0 0 1 288 143" fill="none" className="stroke-amber-500" strokeWidth="2" />
            <text x="262" y="150" className="fill-amber-600 dark:fill-amber-400 font-serif italic text-[14px] font-bold">θ</text>
            {/* Solid cylinder near top */}
            <g transform="translate(116, 48)">
              <circle cx="0" cy="0" r="22" className="fill-cyan-500/20 stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="3" className="fill-cyan-600 dark:fill-cyan-400" />
              <line x1="0" y1="0" x2="18" y2="-11" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="1" y="-9" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-mono font-bold">R</text>
            </g>
            {/* Motion arrow */}
            <path d="M 150 52 L 198 74" className="stroke-indigo-500 dark:stroke-indigo-400" strokeWidth="2" markerEnd="url(#arrowIndigo)" />
            <text x="164" y="47" className="fill-indigo-600 dark:fill-indigo-300 text-[11px] font-mono">tanpa slip</text>
            <defs>
              <marker id="arrowIndigo" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" className="fill-indigo-500 dark:fill-indigo-400" />
              </marker>
            </defs>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            Skema Soal 1: Silinder pejal (I = ½MR²) dilepas dari puncak H = 30 m dengan tan θ = 3/4.
          </figcaption>
        </figure>
      );

    case 'inclined-cylinder-fbd':
      return (
        <figure className="rounded-xl border border-emerald-500/30 bg-slate-50/90 dark:bg-slate-950/80 p-4">
          <svg viewBox="0 0 380 205" className="w-full max-w-md mx-auto h-auto" role="img" aria-label="Diagram gaya bebas silinder menggelinding">
            <defs>
              <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowCyan" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#06b6d4" />
              </marker>
              <marker id="arrowRose" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#f43f5e" />
              </marker>
            </defs>
            {/* Incline */}
            <line x1="35" y1="175" x2="345" y2="175" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />
            <line x1="65" y1="55" x2="290" y2="175" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
            <path d="M 248 175 A 42 42 0 0 1 255 157" fill="none" className="stroke-amber-500" strokeWidth="2" />
            <text x="234" y="166" className="fill-amber-600 dark:fill-amber-400 font-serif italic text-[14px] font-bold">θ</text>

            {/* Cylinder center (178, 86), contact point ~(166, 109) */}
            <circle cx="178" cy="86" r="26" className="fill-slate-200/50 dark:fill-slate-800/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2.5" />
            <circle cx="178" cy="86" r="3" className="fill-rose-500" />

            {/* Normal Force F_N */}
            <line x1="166" y1="109" x2="206" y2="33" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrowGreen)" />
            <text x="212" y="34" fill="#10b981" className="font-mono text-[13px] font-bold">F_N (1 pt)</text>

            {/* Static Friction f_s up-incline */}
            <line x1="166" y1="109" x2="106" y2="77" stroke="#06b6d4" strokeWidth="2.5" markerEnd="url(#arrowCyan)" />
            <text x="58" y="68" fill="#06b6d4" className="font-mono text-[13px] font-bold">f_s (2 pt)</text>

            {/* Gravity F_g down */}
            <line x1="178" y1="86" x2="178" y2="162" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arrowRose)" />
            <text x="168" y="162" textAnchor="end" fill="#f43f5e" className="font-mono text-[12px] font-bold">F_g = Mg (2 pt)</text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-emerald-700 dark:text-emerald-300 font-medium">
            Diagram Gaya Bebas (Rubrik CPMK): f_s di titik kontak ke atas bidang, F_N tegak lurus bidang, F_g vertikal ke bawah.
          </figcaption>
        </figure>
      );

    case 'non-homogeneous-beam':
      return (
        <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 p-4">
          <svg viewBox="0 0 400 185" className="w-full max-w-md mx-auto h-auto" role="img" aria-label="Batang tak homogen digantung dua tali bersudut theta dan phi">
            {/* Ceiling */}
            <rect x="40" y="14" width="320" height="22" rx="3" className="fill-slate-300/70 dark:fill-slate-700/70 stroke-slate-500" strokeWidth="1.5" />
            <text x="184" y="29" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-semibold">Atap</text>

            {/* Cables */}
            <line x1="70" y1="36" x2="108" y2="112" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="2.2" />
            <line x1="335" y1="36" x2="270" y2="112" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.2" />

            {/* Vertical dashed reference lines */}
            <line x1="108" y1="36" x2="108" y2="112" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="270" y1="36" x2="270" y2="112" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" strokeDasharray="4 3" />

            {/* Angles */}
            <text x="90" y="76" className="fill-cyan-600 dark:fill-cyan-300 font-serif italic text-[14px] font-bold">θ</text>
            <text x="276" y="76" className="fill-indigo-600 dark:fill-indigo-300 font-serif italic text-[14px] font-bold">φ</text>
            <text x="64" y="96" className="fill-cyan-700 dark:fill-cyan-400 font-mono text-[11px]">T_θ</text>
            <text x="312" y="96" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[11px]">T_φ</text>

            {/* Horizontal Beam */}
            <rect x="108" y="112" width="162" height="16" rx="2" className="fill-slate-400/50 dark:fill-slate-600/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />

            {/* Center of Mass at x = L/4 */}
            <circle cx="148" cy="120" r="4" className="fill-rose-500" />
            <line x1="148" y1="124" x2="148" y2="162" stroke="#f43f5e" strokeWidth="2" />
            <polygon points="144,158 152,158 148,166" fill="#f43f5e" />
            <text x="155" y="158" fill="#f43f5e" className="font-mono text-[11px] font-semibold">mg (Pusat Massa)</text>

            {/* Dimension x and L */}
            <line x1="108" y1="142" x2="148" y2="142" className="stroke-amber-500" strokeWidth="1.5" />
            <text x="115" y="155" className="fill-amber-600 dark:fill-amber-400 font-mono text-[11px]">x=1,5m</text>
            <text x="182" y="104" className="fill-slate-700 dark:fill-slate-300 font-mono text-[12px]">L = 6 m</text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            Skema Soal 2: Batang non-homogen horizontal, pusat massa di x = 1,5 m dari ujung kiri, θ + φ = 90°.
          </figcaption>
        </figure>
      );

    case 'cylinder-immersion':
      return (
        <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 p-4">
          <svg viewBox="0 0 420 185" className="w-full max-w-lg mx-auto h-auto" role="img" aria-label="Tiga kondisi penimbangan silinder di udara, setengah tercelup, dan tercelup penuh">
            {[
              { label: '(i) Udara', x: 35, waterY: 112, cylY: 66, wText: 'W = 8 N' },
              { label: '(ii) ½ Tercelup', x: 165, waterY: 105, cylY: 88, wText: "W' = 7,5 N" },
              { label: '(iii) Penuh', x: 295, waterY: 96, cylY: 108, wText: "W' = 7 N" },
            ].map((stage, idx) => (
              <g key={idx} transform={`translate(${stage.x}, 0)`}>
                {/* Spring scale */}
                <rect x="35" y="12" width="16" height="28" rx="3" className="fill-slate-700 dark:fill-slate-300" />
                <line x1="43" y1="40" x2="43" y2={stage.cylY} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />
                {/* Beaker */}
                <path d="M 8 88 L 8 152 L 78 152 L 78 88" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.5" />
                {/* Water */}
                {idx > 0 && (
                  <rect x="10" y={stage.waterY} width="66" height={150 - stage.waterY} className="fill-cyan-500/25 dark:fill-cyan-400/20" />
                )}
                {idx > 0 && (
                  <line x1="10" y1={stage.waterY} x2="76" y2={stage.waterY} className="stroke-cyan-500" strokeWidth="1.5" />
                )}
                {/* Solid Cylinder */}
                <rect x="30" y={stage.cylY} width="26" height="34" rx="2" className="fill-indigo-500/40 dark:fill-indigo-400/40 stroke-indigo-600 dark:stroke-indigo-300" strokeWidth="2" />
                {/* Caption */}
                <text x="43" y="168" textAnchor="middle" className="fill-slate-700 dark:text-slate-200 text-[11px] font-semibold">
                  {stage.label}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            Skema Soal 3: Penimbangan silinder (i) di udara, (ii) tercelup 50%, dan (iii) tercelup 100% di air.
          </figcaption>
        </figure>
      );

    case 'spring-block-shm':
      return (
        <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 p-4">
          <svg viewBox="0 0 380 130" className="w-full max-w-md mx-auto h-auto" role="img" aria-label="Sistem balok pegas horizontal berosilasi">
            {/* Wall */}
            <rect x="24" y="20" width="12" height="82" className="fill-slate-400 dark:fill-slate-600" />
            {/* Floor */}
            <line x1="24" y1="102" x2="355" y2="102" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2.5" />
            <text x="275" y="118" className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono">lantai licin</text>
            {/* Spring */}
            <polyline
              points="36,76 58,76 66,62 78,90 90,62 102,90 114,62 126,90 138,62 146,76 168,76"
              fill="none"
              className="stroke-cyan-600 dark:stroke-cyan-400"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <text x="80" y="52" className="fill-cyan-700 dark:fill-cyan-300 font-mono text-[12px] font-semibold">k = 50 N/m</text>
            {/* Block */}
            <rect x="168" y="52" width="54" height="49" rx="5" className="fill-indigo-500/25 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
            <text x="195" y="81" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[12px] font-bold">0,5 kg</text>
            {/* Initial velocity arrow left */}
            <line x1="168" y1="36" x2="115" y2="36" stroke="#f43f5e" strokeWidth="2.2" />
            <polygon points="118,31 118,41 108,36" fill="#f43f5e" />
            <text x="174" y="40" fill="#f43f5e" className="font-mono text-[11px] font-semibold">v(0) = −1 m/s</text>
            {/* Equilibrium marker */}
            <line x1="195" y1="102" x2="195" y2="112" className="stroke-emerald-500" strokeWidth="2" />
            <text x="184" y="124" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[11px]">x = 0</text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            Skema Soal 4: Sistem balok-pegas horizontal saat t = 0 bergerak ke kiri di titik setimbang.
          </figcaption>
        </figure>
      );

    case 'standing-wave-plots': {
      // Plot y(x) = -6 sin(0.5 pi x) for x in [0, 8]
      const points: string[] = [];
      for (let i = 0; i <= 160; i++) {
        const xVal = (i / 160) * 8;
        const yVal = -6 * Math.sin(0.5 * Math.PI * xVal);
        const svgX = 46 + (xVal / 8) * 320;
        const svgY = 66 - (yVal / 9) * 50;
        points.push(`${svgX.toFixed(1)},${svgY.toFixed(1)}`);
      }
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <figure className="rounded-xl border border-rose-500/30 bg-slate-50/90 dark:bg-slate-950/80 p-3">
            <div className="text-xs font-mono font-semibold text-rose-600 dark:text-rose-400 mb-1 text-center">
              t = 20,0 ms → y(x) = −6 sin(0,5πx)
            </div>
            <svg viewBox="0 0 390 132" className="w-full h-auto" role="img" aria-label="Kurva gelombang berdiri saat t=20ms">
              {/* Grid lines */}
              {[16, 33, 66, 99, 116].map((gy) => (
                <line key={gy} x1="46" y1={gy} x2="366" y2={gy} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
              ))}
              {/* Axes */}
              <line x1="46" y1="66" x2="372" y2="66" className="stroke-slate-500" strokeWidth="1.5" />
              <line x1="46" y1="12" x2="46" y2="120" className="stroke-slate-500" strokeWidth="1.5" />
              {/* Y labels */}
              <text x="38" y="36" textAnchor="end" className="fill-slate-500 text-[10px] font-mono">+6</text>
              <text x="38" y="70" textAnchor="end" className="fill-slate-500 text-[10px] font-mono">0</text>
              <text x="38" y="102" textAnchor="end" className="fill-slate-500 text-[10px] font-mono">−6</text>
              {/* X labels */}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((xv) => (
                <text key={xv} x={46 + (xv / 8) * 320} y="126" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                  {xv}
                </text>
              ))}
              <polyline points={points.join(' ')} fill="none" stroke="#f43f5e" strokeWidth="2.6" />
              {/* Antinode markers at x=1, 3, 5 */}
              {[1, 3, 5].map((ax) => {
                const yVal = -6 * Math.sin(0.5 * Math.PI * ax);
                return (
                  <circle
                    key={ax}
                    cx={46 + (ax / 8) * 320}
                    cy={66 - (yVal / 9) * 50}
                    r="3.5"
                    className="fill-cyan-400 stroke-slate-900"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>
          </figure>

          <figure className="rounded-xl border border-cyan-500/30 bg-slate-50/90 dark:bg-slate-950/80 p-3">
            <div className="text-xs font-mono font-semibold text-cyan-600 dark:text-cyan-400 mb-1 text-center">
              t = 30,0 ms → y(x) = 0 (Datar)
            </div>
            <svg viewBox="0 0 390 132" className="w-full h-auto" role="img" aria-label="Kurva gelombang berdiri saat t=30ms">
              {[33, 66, 99].map((gy) => (
                <line key={gy} x1="46" y1={gy} x2="366" y2={gy} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
              ))}
              <line x1="46" y1="12" x2="46" y2="120" className="stroke-slate-500" strokeWidth="1.5" />
              <text x="38" y="36" textAnchor="end" className="fill-slate-500 text-[10px] font-mono">+3</text>
              <text x="38" y="70" textAnchor="end" className="fill-slate-500 text-[10px] font-mono">0</text>
              <text x="38" y="102" textAnchor="end" className="fill-slate-500 text-[10px] font-mono">−3</text>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((xv) => (
                <text key={xv} x={46 + (xv / 8) * 320} y="126" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                  {xv}
                </text>
              ))}
              <line x1="46" y1="66" x2="366" y2="66" stroke="#06b6d4" strokeWidth="3.2" />
            </svg>
          </figure>
        </div>
      );
    }

    default:
      return null;
  }
};
