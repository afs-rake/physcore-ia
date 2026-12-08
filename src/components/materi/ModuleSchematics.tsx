import React from 'react';
import { ListChecks, Compass } from 'lucide-react';
import type { ModuleItem } from '../../types/physics';

interface ModuleSchematicsProps {
  module: ModuleItem;
}

const SchematicArtwork: React.FC<{ moduleId: string }> = ({ moduleId }) => {
  switch (moduleId) {
    // MODUL 05: 2D Glancing Collision Vector Decomposition
    case 'mod-01-momentum':
      return (
        <svg
          viewBox="0 0 420 205"
          className="w-full h-auto rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800"
          role="img"
          aria-label="Skema tumbukan dua dimensi dengan dekomposisi momentum sumbu x dan y"
        >
          <defs>
            <marker id="sc05Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
            </marker>
            <marker id="sc05Indigo" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#6366f1" />
            </marker>
            <marker id="sc05Green" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#10b981" />
            </marker>
          </defs>
          {/* Coordinate Axes */}
          <line x1="28" y1="108" x2="395" y2="108" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="175" y1="18" x2="175" y2="192" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="394" y="102" textAnchor="end" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px] font-bold">+x</text>
          <text x="182" y="24" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px] font-bold">+y</text>

          {/* Initial projectile m1 */}
          <circle cx="72" cy="108" r="15" fill="#06b6d4" fillOpacity="0.24" stroke="#06b6d4" strokeWidth="2.2" />
          <text x="72" y="112" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[10px] font-bold">m₁</text>
          <line x1="88" y1="108" x2="152" y2="108" stroke="#06b6d4" strokeWidth="2.8" markerEnd="url(#sc05Cyan)" />
          <text x="120" y="99" textAnchor="middle" fill="#06b6d4" className="font-mono text-[11px] font-bold">p₁ᵢ = m₁v₁ᵢ</text>

          {/* Collision point target m2 */}
          <circle cx="175" cy="108" r="15" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="2" strokeDasharray="3 2" />
          <text x="175" y="112" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px] font-bold">m₂</text>

          {/* Final vector p1f (upper right, θ1) */}
          <line x1="175" y1="108" x2="305" y2="42" stroke="#6366f1" strokeWidth="2.8" markerEnd="url(#sc05Indigo)" />
          <circle cx="315" cy="37" r="11" fill="#6366f1" fillOpacity="0.25" stroke="#6366f1" strokeWidth="2" />
          <text x="315" y="40" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[9px] font-bold">m₁</text>
          <text x="255" y="54" fill="#6366f1" className="font-mono text-[11px] font-bold">p₁f</text>
          {/* Dashed y-component */}
          <line x1="305" y1="42" x2="305" y2="108" stroke="#6366f1" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="312" y="78" fill="#6366f1" className="font-mono text-[9px]">+p₁f sin θ₁</text>
          <text x="220" y="98" className="fill-indigo-600 dark:fill-indigo-300 font-serif italic text-[13px] font-bold">θ₁</text>

          {/* Final vector p2f (lower right, θ2) */}
          <line x1="175" y1="108" x2="295" y2="170" stroke="#10b981" strokeWidth="2.8" markerEnd="url(#sc05Green)" />
          <circle cx="305" cy="175" r="12" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="2" />
          <text x="305" y="178" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[9px] font-bold">m₂</text>
          <text x="242" y="168" fill="#10b981" className="font-mono text-[11px] font-bold">p₂f</text>
          <line x1="295" y1="170" x2="295" y2="108" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="302" y="144" fill="#10b981" className="font-mono text-[9px]">−p₂f sin θ₂</text>
          <text x="220" y="124" className="fill-emerald-600 dark:fill-emerald-300 font-serif italic text-[13px] font-bold">θ₂</text>

          <text x="210" y="196" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9.5px]">
            Σp_y = 0 ⇒ m₁v₁f sin θ₁ = m₂v₂f sin θ₂
          </text>
        </svg>
      );

    // MODUL 06: Rigid Body Acceleration Decomposition (a_t + a_cp) & RHR
    case 'mod-02-rotasi-1':
      return (
        <svg
          viewBox="0 0 420 205"
          className="w-full h-auto rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800"
          role="img"
          aria-label="Diagram dekomposisi percepatan tangensial dan sentripetal pada benda tegar berotasi"
        >
          <defs>
            <marker id="sc06Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
            </marker>
            <marker id="sc06Indigo" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#6366f1" />
            </marker>
            <marker id="sc06Rose" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
            </marker>
            <marker id="sc06Green" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#10b981" />
            </marker>
          </defs>
          {/* Rotating Disk */}
          <circle cx="170" cy="106" r="68" fill="#6366f1" fillOpacity="0.12" stroke="#6366f1" strokeWidth="2.2" />
          {/* Pivot O */}
          <circle cx="170" cy="106" r="5" fill="#f59e0b" />
          <text x="155" y="122" fill="#f59e0b" className="font-mono text-[10px] font-bold">Poros O (+z ⊙)</text>

          {/* Radius r to point P at right edge */}
          <line x1="170" y1="106" x2="238" y2="106" className="stroke-slate-500" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="204" y="120" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px] font-bold">r</text>
          <circle cx="238" cy="106" r="5" className="fill-slate-900 dark:fill-white" />

          {/* v_t & a_t upward tangent */}
          <line x1="238" y1="106" x2="238" y2="42" stroke="#6366f1" strokeWidth="2.8" markerEnd="url(#sc06Indigo)" />
          <text x="246" y="48" fill="#6366f1" className="font-mono text-[11px] font-bold">a_t = rα (dan v_t = rω)</text>

          {/* a_cp inward radial */}
          <line x1="238" y1="106" x2="184" y2="106" stroke="#f43f5e" strokeWidth="2.8" markerEnd="url(#sc06Rose)" />
          <text x="206" y="96" textAnchor="middle" fill="#f43f5e" className="font-mono text-[10px] font-bold">a_cp = rω²</text>

          {/* Resultant a_tot */}
          <line x1="238" y1="106" x2="188" y2="46" stroke="#10b981" strokeWidth="3" markerEnd="url(#sc06Green)" />
          <line x1="188" y1="46" x2="238" y2="46" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="188" y1="46" x2="188" y2="106" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="148" y="42" fill="#10b981" className="font-mono text-[11px] font-extrabold">a_tot = √(a_t²+a_cp²)</text>

          {/* CCW rotation arrow */}
          <path d="M 122 68 A 54 54 0 0 0 118 134" fill="none" stroke="#06b6d4" strokeWidth="2.2" markerEnd="url(#sc06Cyan)" />
          <text x="98" y="106" textAnchor="end" fill="#06b6d4" className="font-mono text-[11px] font-bold">ω, α</text>
          <text x="210" y="194" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9.5px]">
            a_t ⊥ a_cp selalu ortogonal · Kaidah Tangan Kanan: CCW = +z
          </text>
        </svg>
      );

    // MODUL 07: DUAL SCHEMATICS — (1) Inclined Cylinder FBD + (2) Non-Homogeneous Hanging Rod (Soal 2 UAS)
    case 'mod-03-rotasi-2':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Schematic A: Inclined Cylinder FBD */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-cyan-700 dark:text-cyan-400 mb-1">
              A. FBD Silinder Menggelinding (Soal 1 UAS)
            </div>
            <svg viewBox="0 0 320 190" className="w-full h-auto" role="img" aria-label="FBD silinder menggelinding di bidang miring">
              <defs>
                <marker id="sc07Green" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#10b981" />
                </marker>
                <marker id="sc07Cyan" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
                </marker>
                <marker id="sc07Rose" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
                </marker>
                <marker id="sc07Amber" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f59e0b" />
                </marker>
              </defs>
              <line x1="20" y1="168" x2="300" y2="168" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
              <line x1="48" y1="48" x2="265" y2="168" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
              <text x="218" y="160" fill="#f59e0b" className="font-serif italic text-[13px] font-bold">θ</text>

              {/* Axes +x / +y */}
              <text x="260" y="140" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px] font-bold">+x ↓</text>
              <text x="206" y="34" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px] font-bold">+y ↗</text>

              {/* Cylinder */}
              <circle cx="155" cy="80" r="26" fill="#6366f1" fillOpacity="0.18" stroke="#6366f1" strokeWidth="2.4" />
              <circle cx="143" cy="103" r="3.5" fill="#06b6d4" />
              <text x="136" y="118" textAnchor="end" className="fill-cyan-700 dark:fill-cyan-300 font-mono text-[9px] font-bold">P (v=0)</text>

              {/* N */}
              <line x1="143" y1="103" x2="180" y2="34" stroke="#10b981" strokeWidth="2.6" markerEnd="url(#sc07Green)" />
              <text x="184" y="36" fill="#10b981" className="font-mono text-[12px] font-extrabold">N</text>

              {/* f_s UP ramp */}
              <line x1="143" y1="103" x2="86" y2="71" stroke="#06b6d4" strokeWidth="2.6" markerEnd="url(#sc07Cyan)" />
              <text x="78" y="66" textAnchor="end" fill="#06b6d4" className="font-mono text-[11px] font-extrabold">f_s</text>

              {/* Mg & Mg sin θ */}
              <line x1="155" y1="80" x2="155" y2="152" stroke="#f43f5e" strokeWidth="2.2" strokeDasharray="3 2" markerEnd="url(#sc07Rose)" />
              <text x="160" y="152" fill="#f43f5e" className="font-mono text-[10px] font-bold">Mg</text>
              <line x1="155" y1="80" x2="205" y2="107" stroke="#f59e0b" strokeWidth="2.4" markerEnd="url(#sc07Amber)" />
              <text x="208" y="112" fill="#f59e0b" className="font-mono text-[10px] font-bold">Mg sin θ</text>
            </svg>
          </div>

          {/* Schematic B: Non-Homogeneous Hanging Rod (Soal 2 UAS!) */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-indigo-700 dark:text-indigo-300 mb-1">
              B. Batang Tak Homogen — Poros Strategis O (Soal 2)
            </div>
            <svg viewBox="0 0 320 190" className="w-full h-auto" role="img" aria-label="Batang tak homogen digantung dua tali dengan pemilihan poros O di ujung kiri">
              <defs>
                <marker id="sc07T1" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#06b6d4" />
                </marker>
                <marker id="sc07T2" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#6366f1" />
                </marker>
                <marker id="sc07Mg" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
                </marker>
              </defs>
              {/* Ceiling */}
              <rect x="24" y="12" width="272" height="14" rx="2" className="fill-slate-300 dark:fill-slate-700" />
              {/* Cables */}
              <line x1="56" y1="26" x2="88" y2="112" stroke="#06b6d4" strokeWidth="2.2" />
              <line x1="274" y1="26" x2="226" y2="112" stroke="#6366f1" strokeWidth="2.2" />
              {/* Tension arrows */}
              <line x1="88" y1="112" x2="70" y2="62" stroke="#06b6d4" strokeWidth="2.6" markerEnd="url(#sc07T1)" />
              <line x1="226" y1="112" x2="252" y2="65" stroke="#6366f1" strokeWidth="2.6" markerEnd="url(#sc07T2)" />
              <text x="58" y="64" textAnchor="end" fill="#06b6d4" className="font-mono text-[11px] font-bold">T_θ</text>
              <text x="260" y="66" fill="#6366f1" className="font-mono text-[11px] font-bold">T_φ</text>
              {/* Vertical angle refs */}
              <line x1="88" y1="26" x2="88" y2="112" className="stroke-slate-400" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="226" y1="26" x2="226" y2="112" className="stroke-slate-400" strokeWidth="1" strokeDasharray="3 3" />
              <text x="77" y="88" fill="#06b6d4" className="font-serif italic text-[12px] font-bold">θ</text>
              <text x="231" y="88" fill="#6366f1" className="font-serif italic text-[12px] font-bold">φ</text>

              {/* Rod */}
              <rect x="88" y="112" width="138" height="14" rx="2" className="fill-slate-400/50 dark:fill-slate-600 stroke-slate-800 dark:stroke-slate-200" strokeWidth="1.8" />
              {/* Strategic Pivot O at left end */}
              <circle cx="88" cy="119" r="6" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
              <text x="82" y="140" textAnchor="end" fill="#f59e0b" className="font-mono text-[10px] font-extrabold">Poros O</text>
              <text x="82" y="151" textAnchor="end" fill="#f59e0b" className="font-mono text-[8.5px]">(τ_Tθ = 0!)</text>

              {/* Off-center COM x = L/4 */}
              <circle cx="124" cy="119" r="4" fill="#f43f5e" />
              <line x1="124" y1="123" x2="124" y2="164" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#sc07Mg)" />
              <text x="131" y="160" fill="#f43f5e" className="font-mono text-[10px] font-bold">mg (di x ≠ L/2)</text>

              {/* Dimension x and L */}
              <line x1="88" y1="138" x2="124" y2="138" stroke="#f59e0b" strokeWidth="1.6" />
              <text x="106" y="150" textAnchor="middle" fill="#f59e0b" className="font-mono text-[10px] font-bold">x</text>
              <line x1="88" y1="176" x2="226" y2="176" className="stroke-slate-500" strokeWidth="1.4" />
              <text x="157" y="186" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px] font-bold">Panjang L</text>
            </svg>
          </div>
        </div>
      );

    // MODUL 08: Cylindrical Wire Cross-Section & Force Axes
    case 'mod-04-elastisitas':
      return (
        <svg
          viewBox="0 0 420 185"
          className="w-full h-auto rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800"
          role="img"
          aria-label="Skema kawat silinder dengan luas penampang A = pi r kuadrat dan gaya tarik F"
        >
          <defs>
            <marker id="sc08Rose" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6.5,3 z" fill="#f43f5e" />
            </marker>
          </defs>
          {/* Ceiling */}
          <rect x="44" y="16" width="130" height="12" rx="2" className="fill-slate-400 dark:fill-slate-600" />
          {/* Wire */}
          <rect x="96" y="28" width="26" height="86" fill="#06b6d4" fillOpacity="0.24" stroke="#06b6d4" strokeWidth="2.2" />
          {/* Elongation ΔL */}
          <rect x="96" y="114" width="26" height="22" fill="#10b981" fillOpacity="0.28" stroke="#10b981" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="132" y1="28" x2="132" y2="114" className="stroke-slate-500" strokeWidth="1.5" />
          <text x="140" y="74" className="fill-slate-700 dark:fill-slate-200 font-mono text-[11px] font-bold">L₀</text>
          <line x1="132" y1="114" x2="132" y2="136" stroke="#10b981" strokeWidth="1.8" />
          <text x="140" y="129" fill="#10b981" className="font-mono text-[11px] font-bold">ΔL</text>

          {/* Hanging load F */}
          <line x1="109" y1="136" x2="109" y2="168" stroke="#f43f5e" strokeWidth="2.8" markerEnd="url(#sc08Rose)" />
          <text x="122" y="164" fill="#f43f5e" className="font-mono text-[11px] font-extrabold">F = Beban</text>

          {/* Zoomed Circular Cross-Section A = πr² */}
          <circle cx="295" cy="90" r="44" fill="#f59e0b" fillOpacity="0.18" stroke="#f59e0b" strokeWidth="2.4" />
          <circle cx="295" cy="90" r="3.5" fill="#f59e0b" />
          <line x1="295" y1="90" x2="339" y2="90" stroke="#f59e0b" strokeWidth="2.2" />
          <text x="317" y="83" textAnchor="middle" fill="#f59e0b" className="font-mono text-[12px] font-extrabold">r</text>
          <text x="295" y="152" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[11px] font-bold">
            A = πr² = ¼πd²
          </text>
          <text x="295" y="167" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[9.5px]">
            (Konversi mm → 10⁻³ m dulu!)
          </text>
          {/* Dashed callout lines */}
          <line x1="122" y1="70" x2="252" y2="66" className="stroke-amber-500/50" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="122" y1="95" x2="252" y2="112" className="stroke-amber-500/50" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );

    // MODUL 09: UCM Projection Circle + Physical Pendulum FBD
    case 'mod-05-osilasi':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* UCM Projection */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-indigo-700 dark:text-indigo-300 mb-1">
              A. Lingkaran UCM → Kunci Fase φ₀ (Soal 4a)
            </div>
            <svg viewBox="0 0 260 175" className="w-full h-auto" role="img" aria-label="Proyeksi gerak melingkar beraturan ke gerak harmonik sederhana">
              <defs>
                <marker id="sc09Cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#06b6d4" />
                </marker>
              </defs>
              <line x1="25" y1="95" x2="235" y2="95" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <line x1="130" y1="18" x2="130" y2="165" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <circle cx="130" cy="95" r="56" fill="none" stroke="#6366f1" strokeWidth="2.2" />
              {/* Top point φ0 = +π/2 moving LEFT (-x)! */}
              <circle cx="130" cy="39" r="5.5" fill="#f43f5e" />
              <line x1="130" y1="39" x2="82" y2="39" stroke="#06b6d4" strokeWidth="2.6" markerEnd="url(#sc09Cyan)" />
              <text x="104" y="31" textAnchor="middle" fill="#06b6d4" className="font-mono text-[10px] font-bold">v(0)=−v_max</text>
              <text x="140" y="34" fill="#f43f5e" className="font-mono text-[10px] font-extrabold">φ₀ = +π/2</text>
              {/* Projection line */}
              <line x1="130" y1="39" x2="130" y2="95" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="192" y="109" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px] font-bold">+A</text>
              <text x="68" y="109" textAnchor="end" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px] font-bold">−A</text>
              <text x="130" y="166" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
                x(0)=0 &amp; v(0)&lt;0 ⇒ puncak (+π/2)!
              </text>
            </svg>
          </div>

          {/* Physical Pendulum Rod */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-amber-700 dark:text-amber-300 mb-1">
              B. FBD Bandul Fisis Batang (Poros Ujung O)
            </div>
            <svg viewBox="0 0 260 175" className="w-full h-auto" role="img" aria-label="Diagram gaya bandul fisis batang homogen dengan poros di ujung">
              <defs>
                <marker id="sc09Rose" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#f43f5e" />
                </marker>
                <marker id="sc09Green" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
                </marker>
              </defs>
              {/* Vertical reference */}
              <line x1="115" y1="24" x2="115" y2="155" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="4 3" />
              {/* Pivoted rod tilted by θ */}
              <g transform="translate(115, 28) rotate(-24)">
                <rect x="-6" y="0" width="12" height="114" rx="4" fill="#6366f1" fillOpacity="0.25" stroke="#6366f1" strokeWidth="2" />
                <circle cx="0" cy="57" r="4" fill="#f59e0b" />
              </g>
              <circle cx="115" cy="28" r="5.5" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
              <text x="106" y="24" textAnchor="end" fill="#f59e0b" className="font-mono text-[10px] font-bold">Poros O</text>
              <text x="122" y="64" fill="#6366f1" className="font-serif italic text-[12px] font-bold">θ</text>
              {/* COM at ~(138, 80) */}
              <text x="148" y="78" fill="#f59e0b" className="font-mono text-[9.5px] font-bold">COM (l = l_r/2)</text>
              <line x1="138" y1="80" x2="138" y2="138" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#sc09Rose)" />
              <text x="144" y="138" fill="#f43f5e" className="font-mono text-[10px] font-bold">mg</text>
              <line x1="138" y1="80" x2="108" y2="93" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#sc09Green)" />
              <text x="102" y="106" textAnchor="end" fill="#10b981" className="font-mono text-[9.5px] font-bold">mg sin θ</text>
              <text x="130" y="166" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
                I = ⅓ml_r², l = l_r/2 ⇒ T = 2π√(2l_r/3g)
              </text>
            </svg>
          </div>
        </div>
      );

    // MODUL 10: Standing Wave λ/4 Map & Doppler Compression
    case 'mod-06-gelombang':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Standing Wave λ/4 Spacing */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400 mb-1">
              A. Peta Jarak λ/4: Simpul (N) ↔ Perut (A)
            </div>
            <svg viewBox="0 0 280 155" className="w-full h-auto" role="img" aria-label="Peta jarak seperempat panjang gelombang antara simpul dan perut">
              <line x1="20" y1="78" x2="260" y2="78" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              {/* sin(kx) full wavelength = 2 loops */}
              <path d="M 24 78 Q 80 18 136 78 Q 192 138 248 78" fill="none" stroke="#6366f1" strokeWidth="2.6" />
              <path d="M 24 78 Q 80 138 136 78 Q 192 18 248 78" fill="none" stroke="#6366f1" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="4 3" />
              {/* Nodes */}
              {[24, 136, 248].map((nx, i) => (
                <g key={i}>
                  <circle cx={nx} cy="78" r="5" fill="#f43f5e" />
                  <text x={nx} y="96" textAnchor="middle" fill="#f43f5e" className="font-mono text-[10px] font-bold">N</text>
                </g>
              ))}
              {/* Antinodes */}
              {[80, 192].map((ax, i) => (
                <g key={i}>
                  <circle cx={ax} cy={i === 0 ? 48 : 108} r="4.5" fill="#10b981" />
                  <text x={ax} y={i === 0 ? 34 : 132} textAnchor="middle" fill="#10b981" className="font-mono text-[10px] font-bold">Perut</text>
                </g>
              ))}
              {/* λ/4 bracket */}
              <line x1="24" y1="142" x2="80" y2="142" stroke="#06b6d4" strokeWidth="2" />
              <text x="52" y="137" textAnchor="middle" fill="#06b6d4" className="font-mono text-[9.5px] font-bold">λ/4</text>
              <line x1="136" y1="142" x2="248" y2="142" stroke="#f59e0b" strokeWidth="2" />
              <text x="192" y="137" textAnchor="middle" fill="#f59e0b" className="font-mono text-[9.5px] font-bold">λ/2 (N–N)</text>
            </svg>
          </div>

          {/* Doppler Wavefront Compression */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-amber-700 dark:text-amber-400 mb-1">
              B. Efek Doppler: Sumber Mendekat ⇒ λ Memendek
            </div>
            <svg viewBox="0 0 280 155" className="w-full h-auto" role="img" aria-label="Kompresi muka gelombang saat sumber bunyi bergerak mendekati pengamat">
              <defs>
                <marker id="sc10Amb" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#f59e0b" />
                </marker>
              </defs>
              {/* Off-center wavefront circles */}
              <circle cx="122" cy="78" r="56" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeOpacity="0.55" />
              <circle cx="136" cy="78" r="40" fill="none" stroke="#06b6d4" strokeWidth="1.8" strokeOpacity="0.75" />
              <circle cx="150" cy="78" r="24" fill="none" stroke="#06b6d4" strokeWidth="2.2" />
              {/* Moving Source S */}
              <circle cx="160" cy="78" r="7" fill="#f59e0b" />
              <line x1="168" y1="78" x2="196" y2="78" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#sc10Amb)" />
              <text x="160" y="65" textAnchor="middle" fill="#f59e0b" className="font-mono text-[10px] font-bold">S (v_S→)</text>
              {/* Observer P right */}
              <circle cx="232" cy="78" r="7" fill="#10b981" />
              <text x="232" y="64" textAnchor="middle" fill="#10b981" className="font-mono text-[10px] font-bold">P</text>
              <text x="232" y="102" textAnchor="middle" fill="#10b981" className="font-mono text-[9px] font-bold">λ rapat → f↑</text>
              <text x="48" y="102" textAnchor="middle" fill="#f43f5e" className="font-mono text-[9px] font-bold">λ renggang → f↓</text>
              <text x="140" y="148" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
                Mendekat: (+v_P) di atas, (−v_S) di bawah!
              </text>
            </svg>
          </div>
        </div>
      );

    // MODUL 11: TRIPLE SECONDARY SCHEMATICS — U-Tube + Pascal + Venturi/Bernoulli!
    case 'mod-07-fluida':
    default:
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* 1. U-Tube Manometer */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-cyan-700 dark:text-cyan-400 mb-1">
              A. Pipa-U: ρ₁h₁ = ρ₂h₂
            </div>
            <svg viewBox="0 0 210 158" className="w-full h-auto" role="img" aria-label="Skema manometer Pipa-U berisi dua fluida tak tercampur">
              {/* U-tube outer wall raised for clean bottom label clearance */}
              <path d="M 48 16 L 48 98 A 57 26 0 0 0 162 98 L 162 16" fill="none" className="stroke-slate-500" strokeWidth="22" strokeLinecap="butt" />
              <path d="M 48 16 L 48 98 A 57 26 0 0 0 162 98 L 162 16" fill="none" className="stroke-white dark:stroke-slate-950" strokeWidth="16" />
              {/* Water (bottom + right arm up to y=60) */}
              <path d="M 48 86 L 48 98 A 57 26 0 0 0 162 98 L 162 58" fill="none" stroke="#06b6d4" strokeWidth="15" strokeOpacity="0.65" />
              {/* Oil (left arm y=36 to y=86) */}
              <line x1="48" y1="36" x2="48" y2="86" stroke="#f59e0b" strokeWidth="15" strokeOpacity="0.82" />
              {/* Datum line (same pressure in continuous water!) */}
              <line x1="22" y1="86" x2="188" y2="86" stroke="#f43f5e" strokeWidth="1.6" strokeDasharray="4 2" />
              <text x="105" y="81" textAnchor="middle" fill="#f43f5e" className="font-mono text-[8.5px] font-bold">Garis P Sama</text>
              <text x="20" y="65" fill="#f59e0b" className="font-mono text-[9.5px] font-bold">h₁</text>
              <text x="178" y="75" fill="#06b6d4" className="font-mono text-[9.5px] font-bold">h₂</text>
              <text x="105" y="151" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9.5px] font-semibold">ρ_M h₁ = ρ_A h₂</text>
            </svg>
          </div>

          {/* 2. Pascal Hydraulic Press */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400 mb-1">
              B. Dongkrak Pascal: F₁/A₁ = F₂/A₂
            </div>
            <svg viewBox="0 0 210 158" className="w-full h-auto" role="img" aria-label="Skema dongkrak hidrolik Hukum Pascal">
              <defs>
                <marker id="sc11Pas1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#f43f5e" />
                </marker>
                <marker id="sc11Pas2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
                </marker>
              </defs>
              {/* Hydraulic fluid chamber */}
              <path d="M 32 62 L 60 62 L 60 112 L 114 112 L 114 72 L 182 72 L 182 134 L 32 134 Z" fill="#06b6d4" fillOpacity="0.28" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2" />
              {/* Small piston A1 */}
              <rect x="33" y="54" width="26" height="9" fill="#f43f5e" />
              <line x1="46" y1="22" x2="46" y2="50" stroke="#f43f5e" strokeWidth="2.6" markerEnd="url(#sc11Pas1)" />
              <text x="46" y="17" textAnchor="middle" fill="#f43f5e" className="font-mono text-[10px] font-bold">F₁ (kecil)</text>
              <text x="46" y="77" textAnchor="middle" className="fill-slate-800 dark:fill-white font-mono text-[9px] font-bold">A₁</text>
              {/* Large piston A2 */}
              <rect x="115" y="64" width="66" height="10" fill="#10b981" />
              <line x1="148" y1="62" x2="148" y2="26" stroke="#10b981" strokeWidth="3.2" markerEnd="url(#sc11Pas2)" />
              <text x="148" y="19" textAnchor="middle" fill="#10b981" className="font-mono text-[10px] font-extrabold">F₂ (BESAR!)</text>
              <text x="148" y="92" textAnchor="middle" className="fill-slate-800 dark:fill-white font-mono text-[9.5px] font-bold">A₂ ≫ A₁</text>
              <text x="105" y="151" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9.5px] font-semibold">ΔP diteruskan sama</text>
            </svg>
          </div>

          {/* 3. Venturi / Bernoulli Pipe Narrowing */}
          <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
            <div className="text-[10px] font-mono font-bold uppercase text-indigo-700 dark:text-indigo-300 mb-1">
              C. Venturi: v Naik ⇒ P Turun!
            </div>
            <svg viewBox="0 0 210 158" className="w-full h-auto" role="img" aria-label="Pipa Venturi menunjukkan kecepatan aliran naik dan tekanan turun di bagian sempit">
              <defs>
                <marker id="sc11Flow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#6366f1" />
                </marker>
              </defs>
              {/* Piezometer columns showing P1 > P2 */}
              <rect x="46" y="20" width="12" height="58" fill="none" className="stroke-slate-500" strokeWidth="1.5" />
              <rect x="47" y="30" width="10" height="48" fill="#06b6d4" fillOpacity="0.55" />
              <text x="52" y="16" textAnchor="middle" fill="#06b6d4" className="font-mono text-[9.5px] font-bold">P₁ tinggi</text>

              <rect x="134" y="20" width="12" height="72" fill="none" className="stroke-slate-500" strokeWidth="1.5" />
              <rect x="135" y="64" width="10" height="28" fill="#f43f5e" fillOpacity="0.55" />
              <text x="140" y="16" textAnchor="middle" fill="#f43f5e" className="font-mono text-[9.5px] font-bold">P₂ turun!</text>

              {/* Constricted Pipe */}
              <path
                d="M 14 78 L 80 78 L 106 92 L 196 92 L 196 118 L 106 118 L 80 132 L 14 132 Z"
                fill="#6366f1"
                fillOpacity="0.18"
                className="stroke-slate-700 dark:stroke-slate-300"
                strokeWidth="2"
              />
              {/* Flow arrows: short v1, long v2 */}
              <line x1="24" y1="105" x2="54" y2="105" stroke="#6366f1" strokeWidth="2.2" markerEnd="url(#sc11Flow)" />
              <text x="39" y="122" textAnchor="middle" fill="#6366f1" className="font-mono text-[9.5px] font-bold">v₁</text>
              <line x1="114" y1="105" x2="178" y2="105" stroke="#6366f1" strokeWidth="2.8" markerEnd="url(#sc11Flow)" />
              <text x="148" y="132" textAnchor="middle" fill="#6366f1" className="font-mono text-[10px] font-extrabold">v₂ ≫ v₁</text>

              <text x="105" y="151" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9.5px] font-semibold">P + ½ρv² + ρgy = konstan</text>
            </svg>
          </div>
        </div>
      );
  }
};

export const ModuleSchematics: React.FC<ModuleSchematicsProps> = ({ module }) => {
  const { fbdCase, playbook } = module;

  return (
    <div className="space-y-4">
      {/* Annotated Schematic Card */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/75 p-4 sm:p-5 space-y-3.5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-cyan-400">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Skema FBD &amp; Konfigurasi Standar UAS
          </div>
          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
            {fbdCase.title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{fbdCase.subtitle}</p>
        </div>

        <SchematicArtwork moduleId={module.id} />

        {/* Coordinate & Vector Legend */}
        <div className="rounded-xl p-3 bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
          <div className="text-xs text-slate-700 dark:text-slate-200">
            <strong className="text-indigo-700 dark:text-cyan-400">Acuan Sumbu:</strong>{' '}
            {fbdCase.coordinateNote}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {fbdCase.vectorLegend.map((vec, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
              >
                <span
                  className="inline-block w-3 h-3 rounded-full mt-0.5 shrink-0"
                  style={{ backgroundColor: vec.colorHex }}
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-mono text-slate-900 dark:text-white">{vec.symbol}:</strong>{' '}
                  {vec.label}
                </span>
              </div>
            ))}
          </div>
          {fbdCase.secondaryNote && (
            <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs text-amber-800 dark:text-amber-300 font-medium">
              💡 {fbdCase.secondaryNote}
            </div>
          )}
        </div>
      </div>

      {/* Step-by-Step Algorithmic Playbook */}
      <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-950/20 p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
          <ListChecks className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
          Resep Cepat Ngerjain Soal Tipe Ini (Playbook Algoritmik UAS)
        </div>
        <ol className="space-y-2.5">
          {playbook.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 p-3 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-indigo-200/60 dark:border-indigo-500/20 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
            >
              <span className="w-6 h-6 rounded-full bg-indigo-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-mono text-xs font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
