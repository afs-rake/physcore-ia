# PhysCore IA — Final Exam Mastery & CBT Simulation (FI-1101)

Mobile-first General Physics I (**Fisika Dasar IA / FI-1101**) Final Exam preparation hub covering Weeks 5–11, built with React 18, TypeScript, Tailwind CSS, and locally bundled KaTeX for instant rendering on phones and laptops.

**Live App (GitHub Pages):** https://afs-rake.github.io/physcore-ia/

## Features
- **7 Structured Syllabus Modules (Weeks 5–11):** Linear Momentum & Rocket Propulsion, Rotational Dynamics I & Moment of Inertia Table, Rotational Dynamics II (Rolling & Static Equilibrium), Elasticity & Stress–Strain Curves, Oscillations (SHM, Pendulums, Damped & Forced), Mechanical Waves & Sound (Phasors, Standing Waves, Doppler), and Fluid Mechanics (Hydrostatics, U-Tube, Pascal, Archimedes, Bernoulli, Dam). Includes 3-item mastery checklists, Problem-Solving Playbooks, and Errata/Exam Trap alerts.
- **UAS & CBT Simulator (120-Minute Timer):**
  - **Set A (5 Essay Problems · 100 pts):** Complete with custom SVG physics diagrams, numeric quick-checks, collapsible step-by-step KaTeX derivations, and interactive CPMK rubric checklists.
  - **Set B (7 Supplemental Drills · 100 pts):** Auto-graded drills covering Weeks 5, 6, 9, 10, and 11.
  - Built-in digital scratchpad, quick Formula & Trigonometry Reference Sheet modal, and Grade ScoreCard.
- **Flashcard Drill (22 Cards):** 3D flip cards testing conceptual traps, quick calculations, and subtle textbook/slide pitfalls.
- **Formula Vault (38+ Equations) & 4 Real-Time Solvers:** Instant debounced search, 1-click LaTeX copy, plus live verification calculators for *Rolling Down an Incline*, *Elasticity & Wire Elongation*, *Hydrostatic Pressure & Buoyancy*, and *Mechanical Waves & SHM*.
- **Mobile-First & Add to Home Screen (PWA):** Fixed thumb-friendly bottom navigation bar on phones, bundled KaTeX fonts (zero CDN lag), and `localStorage` persistence with graceful fallback.
- **Standalone Google Sites Embeds:** Clean, self-contained HTML embed files are preserved under [`public/google-sites/`](./public/google-sites/) (and accessible directly at `/physcore-ia/google-sites/`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
