import type { AuthenticEssayProblem, PracticeQuestion } from '../types/physics';

export const authenticExamProblems: AuthenticEssayProblem[] = [
  {
    id: 'uas-soal-1',
    number: 1,
    title: 'Silinder Pejal Menggelinding Murni pada Bidang Miring',
    sourceLabel: 'LATIHAN UJIAN 2 FI-1101 · SET A',
    category: 'Dinamika Rotasi II',
    totalPoints: 20,
    difficulty: 'Klasik FI-1101',
    statement:
      'Sebuah silinder pejal bermassa $M$ menggelinding menuruni bidang miring tanpa tergelincir (tanpa slip) dari kondisi tidak bergerak di puncak permukaan bidang miring. Momen inersia silinder pejal adalah $I = \\frac{1}{2}MR^2$, sudut bidang miring terhadap horizontal memenuhi $\\tan\\theta = \\frac{3}{4}$, dan tinggi maksimum bidang miring adalah $H = 30\\text{ m}$. Gunakan percepatan gravitasi $g = 10\\text{ m/s}^2$.',
    givenData: [
      'I = \\frac{1}{2}MR^2',
      '\\tan\\theta = \\frac{3}{4}',
      'H = 30\\text{ m}',
      'g = 10\\text{ m/s}^2',
    ],
    problemDiagram: 'inclined-cylinder',
    solutionDiagram: 'inclined-cylinder-fbd',
    parts: [
      {
        partLabel: 'a',
        maxPoints: 5,
        cpmk: 'CPMK 1 & 2',
        prompt: 'Gambarkanlah gaya-gaya yang bekerja pada silinder ketika menuruni bidang miring.',
        solutionSteps: [
          'Terdapat 3 gaya eksternal yang bekerja pada silinder pejal:',
          '1. **Gaya gravitasi** $\\vec{F}_g = M\\vec{g}$ bekerja di pusat massa mengarah vertikal ke bawah.',
          '2. **Gaya normal** $\\vec{F}_N$ bekerja di titik kontak mengarah tegak lurus permukaan bidang miring ke atas.',
          '3. **Gaya gesek statis** $\\vec{f}_s$ bekerja di titik kontak sejajar permukaan mengarah **ke atas bidang miring** (menghasilkan torsi yang memutar silinder menuruni bidang).',
        ],
        rubricNote:
          'Catatan Penilaian Rubrik: gaya gesek statis 2 poin, gaya gravitasi 2 poin, dan gaya normal 1 poin.',
        rubricSteps: [
          { id: 's1-a-1', label: 'Menggambar gaya gesek statis f_s di titik kontak ke atas bidang', points: 2 },
          { id: 's1-a-2', label: 'Menggambar gaya gravitasi F_g = Mg dari pusat massa vertikal ke bawah', points: 2 },
          { id: 's1-a-3', label: 'Menggambar gaya normal F_N tegak lurus bidang miring', points: 1 },
        ],
      },
      {
        partLabel: 'b',
        maxPoints: 7,
        cpmk: 'CPMK 2',
        prompt:
          'Tentukanlah nilai koefisien gesek statik minimum antara permukaan silinder dan permukaan bidang miring supaya silinder tidak tergelincir.',
        quickCheckLabel: 'Nilai μ_s minimum',
        quickCheckUnit: '(tanpa satuan)',
        numericAnswer: { value: 0.25, tolerance: 0.01 },
        solutionSteps: [
          'Hukum II Newton untuk gerak translasi silinder:',
          '$$\\sum F = Ma \\implies Mg\\sin\\theta - f_s = Ma \\implies a = g\\sin\\theta - \\mu_s g\\cos\\theta \\quad \\text{...(1)}$$',
          'Hukum II Newton untuk gerak rotasi (gaya pemutar adalah gaya gesek statis $f_s$):',
          '$$\\tau = I\\alpha \\implies f_s R = \\left(\\frac{1}{2}MR^2\\right)\\alpha \\implies \\alpha = \\frac{2f_s}{MR} \\quad \\text{...(2)}$$',
          'Dengan syarat tanpa slip $a = \\alpha R$ dan substitusi Pers. (2) ke Pers. (1):',
          '$$2\\mu_s g\\cos\\theta = g\\sin\\theta - \\mu_s g\\cos\\theta \\implies 3\\mu_s\\cos\\theta = \\sin\\theta$$',
          '$$\\mu_s = \\frac{1}{3}\\tan\\theta = \\frac{1}{3}\\left(\\frac{3}{4}\\right) = \\frac{1}{4} = 0{,}25$$',
        ],
        rubricSteps: [
          { id: 's1-b-1', label: 'Persamaan translasi: a = g sin θ − μ_s g cos θ', points: 2 },
          { id: 's1-b-2', label: 'Persamaan rotasi: f_s R = (1/2)MR² α ⇒ α = 2f_s/(MR)', points: 2 },
          { id: 's1-b-3', label: 'Syarat tanpa slip a = αR dan substitusi ke persamaan translasi', points: 1 },
          { id: 's1-b-4', label: 'Hasil akhir μ_s = (1/3) tan θ = 1/4 = 0,25', points: 2 },
        ],
      },
      {
        partLabel: 'c',
        maxPoints: 8,
        cpmk: 'CPMK 3',
        prompt: 'Tentukanlah kecepatan silinder pejal saat silinder tepat menyentuh lantai.',
        quickCheckLabel: 'Kecepatan di dasar v',
        quickCheckUnit: 'm/s',
        numericAnswer: { value: 20, tolerance: 0.1 },
        solutionSteps: [
          'Menggunakan Hukum Kekekalan Energi Mekanik (gesekan statis tidak mendisipasi energi pada gerak menggelinding murni):',
          '$$E_{M1} = E_{M2} \\implies MgH = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2$$',
          'Substitusikan $I = \\frac{1}{2}MR^2$ dan $\\omega = v/R$:',
          '$$gH = \\frac{1}{2}v^2 + \\frac{1}{4}v^2 = \\frac{3}{4}v^2 \\implies v = \\sqrt{\\frac{4gH}{3}} = \\sqrt{\\frac{4(10)(30)}{3}} = 20\\text{ m/s}$$',
        ],
        rubricSteps: [
          { id: 's1-c-1', label: 'Menuliskan hukum kekekalan energi mekanik: MgH = ½Mv² + ½Iω²', points: 4 },
          { id: 's1-c-2', label: 'Substitusi I = ½MR², ω = v/R, dan memperoleh v = 20 m/s', points: 4 },
        ],
      },
    ],
  },

  {
    id: 'uas-soal-2',
    number: 2,
    title: 'Kesetimbangan Batang Non-Homogen & Regangan Elastis Kawat',
    sourceLabel: 'LATIHAN UJIAN 2 FI-1101 · SET A',
    category: 'Elastisitas',
    totalPoints: 20,
    difficulty: 'Tantangan UAS',
    statement:
      'Sebuah batang tak homogen dengan panjang $L = 6\\text{ m}$ dan massa $m = 3\\text{ kg}$, digantung dalam keadaan tidak bergerak pada posisi horizontal oleh dua kabel tak bermassa pada kedua ujungnya. Pusat massa batang berada pada jarak $x = 1{,}5\\text{ m}$ dari ujung kiri. Sudut kemiringan kedua tali terhadap vertikal memenuhi hubungan $\\theta + \\varphi = 90^\\circ$.',
    givenData: [
      'L = 6\\text{ m}, \\; m = 3\\text{ kg}',
      'x = 1{,}5\\text{ m}',
      '\\theta + \\varphi = 90^\\circ',
      'F = 700\\text{ N}, \\; r = 2\\times 10^{-3}\\text{ m}, \\; Y = 7\\times 10^{10}\\text{ N/m}^2',
    ],
    problemDiagram: 'non-homogeneous-beam',
    parts: [
      {
        partLabel: 'a',
        maxPoints: 6,
        cpmk: 'CPMK 1',
        prompt:
          'Tuliskanlah syarat kesetimbangan gaya-gaya pada arah horizontal dan vertikal serta syarat kesetimbangan torsi terhadap ujung kiri batang.',
        solutionSteps: [
          '1. Kesetimbangan horizontal: $$\\sum F_x = 0 \\implies -T_\\theta \\sin\\theta + T_\\varphi \\sin\\varphi = 0 \\quad \\text{...(1)}$$',
          '2. Kesetimbangan vertikal: $$\\sum F_y = 0 \\implies T_\\theta \\cos\\theta + T_\\varphi \\cos\\varphi - mg = 0 \\quad \\text{...(2)}$$',
          '3. Kesetimbangan torsi terhadap ujung kiri batang: $$\\sum \\tau = 0 \\implies -xmg + L T_\\varphi \\cos\\varphi = 0 \\quad \\text{...(3)}$$',
        ],
        rubricSteps: [
          { id: 's2-a-1', label: 'Kesetimbangan horizontal: −T_θ sin θ + T_φ sin φ = 0', points: 2 },
          { id: 's2-a-2', label: 'Kesetimbangan vertikal: T_θ cos θ + T_φ cos φ − mg = 0', points: 2 },
          { id: 's2-a-3', label: 'Kesetimbangan torsi di ujung kiri: −xmg + L T_φ cos φ = 0', points: 2 },
        ],
      },
      {
        partLabel: 'b',
        maxPoints: 8,
        cpmk: 'CPMK 3',
        prompt: 'Hitunglah besar sudut $\\theta$ (dalam derajat).',
        quickCheckLabel: 'Sudut θ',
        quickCheckUnit: 'derajat (°)',
        numericAnswer: { value: 30, tolerance: 0.2 },
        solutionSteps: [
          'Dari Pers. (1): $T_\\theta = \\frac{\\sin\\varphi}{\\sin\\theta}T_\\varphi$. Substitusi ke Pers. (2) memberi $T_\\varphi = \\frac{mg}{(\\sin\\varphi/\\tan\\theta)+\\cos\\varphi}$.',
          'Substitusikan ke Pers. (3): $$x = \\frac{\\cos\\varphi}{\\frac{\\sin\\varphi}{\\tan\\theta} + \\cos\\varphi} L$$',
          'Karena $\\theta + \\varphi = 90^\\circ$, maka $\\cos\\varphi = \\sin\\theta$ dan $\\sin\\varphi = \\cos\\theta$, sehingga: $$x = L\\sin^2\\theta \\implies \\sin^2\\theta = \\frac{1{,}5}{6} = \\frac{1}{4} \\implies \\sin\\theta = \\frac{1}{2} \\implies \\theta = 30^\\circ$$',
        ],
        rubricSteps: [
          { id: 's2-b-1', label: 'Eliminasi T_θ dan T_φ menghasilkan hubungan x dengan θ, φ, dan L', points: 4 },
          { id: 's2-b-2', label: 'Gunakan θ + φ = 90° ⇒ sin²θ = x/L = 1/4 ⇒ θ = 30°', points: 4 },
        ],
      },
      {
        partLabel: 'c',
        maxPoints: 6,
        cpmk: 'CPMK 2',
        prompt:
          'Kasus lain: sebuah tali silinder ($r = 2\\times 10^{-3}\\text{ m}$, $l_0 = 1\\text{ m}$, $Y = 7\\times 10^{10}\\text{ N/m}^2$) menggantung beban $700\\text{ N}$. Tentukanlah perubahan panjang $\\Delta l$ tali (nyatakan dalam $\\pi$).',
        quickCheckLabel: 'Δl (mm, mis. 0.796)',
        quickCheckUnit: 'mm (≈ 10/4π)',
        numericAnswer: { value: 0.796, tolerance: 0.03 },
        solutionSteps: [
          'Berdasarkan Hukum Hooke: $$\\Delta l = \\frac{F l_0}{A Y} = \\frac{(700\\text{ N})(1\\text{ m})}{\\pi (2\\times 10^{-3}\\text{ m})^2 (7\\times 10^{10}\\text{ N/m}^2)} = \\frac{1}{4\\pi}\\times 10^{-2}\\text{ m} \\approx 0{,}796\\text{ mm}$$',
        ],
        rubricSteps: [
          { id: 's2-c-1', label: 'Menuliskan rumus Δl = F l_0 / (A Y) dengan A = πr²', points: 3 },
          { id: 's2-c-2', label: 'Substitusi tepat dan hasil akhir Δl = (1 / 4π) × 10⁻² m', points: 3 },
        ],
      },
    ],
  },

  {
    id: 'uas-soal-3',
    number: 3,
    title: 'Penimbangan Silinder Padat & Tekanan Hidrostatik Fluida',
    sourceLabel: 'LATIHAN UJIAN 2 FI-1101 · SET A',
    category: 'Mekanika Fluida',
    totalPoints: 20,
    difficulty: 'Klasik FI-1101',
    statement:
      'Sebuah benda padat silinder memiliki luas tutup $A = 10\\text{ cm}^2$, tinggi $H = 10\\text{ cm}$, dan rapat massa $\\rho_s = 8000\\text{ kg/m}^3$. Benda ditimbang (i) sepenuhnya di udara, (ii) setengahnya di dalam air, dan (iii) sepenuhnya di dalam air. Diketahui tekanan udara $1\\text{ atm} \\approx 10^5\\text{ Pa}$, massa jenis air $\\rho_{\\text{air}} = 1000\\text{ kg/m}^3$, dan $g = 10\\text{ m/s}^2$.',
    givenData: [
      'A = 10\\text{ cm}^2 = 10^{-3}\\text{ m}^2',
      'H = 10\\text{ cm} = 0{,}1\\text{ m}',
      '\\rho_s = 8000\\text{ kg/m}^3',
      '\\rho_{\\text{air}} = 1000\\text{ kg/m}^3, \\; P_0 = 10^5\\text{ Pa}',
    ],
    problemDiagram: 'cylinder-immersion',
    parts: [
      {
        partLabel: 'a',
        maxPoints: 6,
        cpmk: 'CPMK 1',
        prompt: 'Tentukan berat silinder di udara (dalam N). Abaikan rapat massa udara.',
        quickCheckLabel: 'Berat di udara W',
        quickCheckUnit: 'N',
        numericAnswer: { value: 8, tolerance: 0.05 },
        solutionSteps: [
          '$$W = mg = \\rho_s V g = (8000\\text{ kg/m}^3)(10\\times 10\\times 10^{-6}\\text{ m}^3)(10\\text{ m/s}^2) = 8\\text{ N}$$',
        ],
        rubricSteps: [
          { id: 's3-a-1', label: 'Menuliskan rumus bobot W = mg = ρ_s V g', points: 3 },
          { id: 's3-a-2', label: 'Konversi satuan tepat dan memperoleh W = 8 N', points: 3 },
        ],
      },
      {
        partLabel: 'b',
        maxPoints: 8,
        cpmk: 'CPMK 3',
        prompt:
          'Tentukan berat silinder (dalam N) saat setengahnya di dalam air dan gaya tekan air pada alas silinder.',
        quickCheckLabel: 'Gaya tekan alas F (absolut)',
        quickCheckUnit: 'N',
        numericAnswer: { value: 100.5, tolerance: 0.2 },
        solutionSteps: [
          'Gaya Archimedes (50% volume tercelup): $F_a = \\rho_{\\text{air}}(0{,}5 V)g = 0{,}5\\text{ N} \\implies T = W - F_a = 7{,}5\\text{ N}$.',
          'Tekanan absolut pada alas ($h = 0{,}5H = 5\\text{ cm}$): $P = P_0 + \\rho_{\\text{air}}gh = 10^5 + 500 = 100\\,500\\text{ Pa}$.',
          'Gaya tekan total air pada alas: $$F_{\\text{alas}} = PA = (100\\,500\\text{ Pa})(10\\times 10^{-4}\\text{ m}^2) = 100{,}5\\text{ N}$$',
        ],
        rubricSteps: [
          { id: 's3-b-1', label: 'Gaya apung F_a = 0,5 N dan berat semu T = W − F_a = 7,5 N', points: 4 },
          { id: 's3-b-2', label: 'Tekanan absolut P = P_0 + ρgh dan gaya tekan F = PA = 100,5 N', points: 4 },
        ],
      },
      {
        partLabel: 'c',
        maxPoints: 6,
        cpmk: 'CPMK 2',
        prompt: 'Tentukan berat silinder (dalam N) yang sepenuhnya di dalam air.',
        quickCheckLabel: 'Berat semu W′ (penuh)',
        quickCheckUnit: 'N',
        numericAnswer: { value: 7, tolerance: 0.05 },
        solutionSteps: [
          '**Cara 1:** $F_a\' = \\rho_{\\text{air}} V g = 1\\text{ N} \\implies T = W - F_a\' = 8 - 1 = 7\\text{ N}$.',
        ],
        alternativeSolution: [
          '**Cara 2:** Volume tercelup $2\\times$ bagian (b) $\\implies F_a\' = 2F_a = 1\\text{ N} \\implies T = 8 - 1 = 7\\text{ N}$.',
        ],
        rubricSteps: [
          { id: 's3-c-1', label: 'Gaya apung penuh F_a′ = 1 N dan berat semu T = 7 N', points: 6 },
        ],
      },
    ],
  },

  {
    id: 'uas-soal-4',
    number: 4,
    title: 'Osilasi Harmonik Sederhana Sistem Balok–Pegas Horizontal',
    sourceLabel: 'LATIHAN UJIAN 2 FI-1101 · SET A',
    category: 'Osilasi (GHS)',
    totalPoints: 20,
    difficulty: 'Menengah',
    statement:
      'Sebuah balok bermassa $0{,}5\\text{ kg}$ terletak di permukaan lantai licin dan terhubung secara horizontal dengan pegas berkonstanta $k = 50\\text{ N/m}$. Pada waktu $t = 0$, benda bergerak dengan laju maksimum $1\\text{ m/s}$ ke arah $x$-negatif. Simpangan balok memenuhi fungsi $x(t) = x_m\\cos(\\omega t + \\varphi_0)$.',
    givenData: [
      'm = 0{,}5\\text{ kg}',
      'k = 50\\text{ N/m}',
      'v(0) = -1\\text{ m/s} = -v_{\\max}',
      'x(t) = x_m\\cos(\\omega t + \\varphi_0)',
    ],
    problemDiagram: 'spring-block-shm',
    parts: [
      {
        partLabel: 'a',
        maxPoints: 6,
        cpmk: 'CPMK 1',
        prompt:
          'Tentukanlah frekuensi sudut (angular) $\\omega$, amplitudo osilasi $x_m$, dan tetapan fasa $\\varphi_0$.',
        quickCheckLabel: 'Frekuensi sudut ω',
        quickCheckUnit: 'rad/s',
        numericAnswer: { value: 10, tolerance: 0.05 },
        solutionSteps: [
          '1. $\\omega = \\sqrt{k/m} = \\sqrt{50/0{,}5} = 10\\text{ rad/s}$.',
          '2. $x_m = v_{\\max}/\\omega = 1/10 = 0{,}1\\text{ m}$.',
          '3. Dari $v(0) = -\\omega x_m\\sin\\varphi_0 = -1\\text{ m/s} \\implies \\sin\\varphi_0 = 1 \\implies \\varphi_0 = \\frac{\\pi}{2}\\text{ rad}$.',
        ],
        rubricSteps: [
          { id: 's4-a-1', label: 'Frekuensi sudut ω = √(k/m) = 10 rad/s', points: 2 },
          { id: 's4-a-2', label: 'Amplitudo x_m = v_max/ω = 0,1 m', points: 2 },
          { id: 's4-a-3', label: 'Tetapan fasa φ_0 = π/2 rad dari v(0) = −1 m/s', points: 2 },
        ],
      },
      {
        partLabel: 'b',
        maxPoints: 6,
        cpmk: 'CPMK 2',
        prompt:
          'Kapankah simpangan balok mencapai $x = 0{,}1\\text{ m}$ untuk pertama kalinya? Nyatakan jawaban Anda dalam $\\pi$.',
        quickCheckLabel: 'Waktu t (s, mis. 0.471)',
        quickCheckUnit: 's (= 3π/20)',
        numericAnswer: { value: 0.471, tolerance: 0.015 },
        solutionSteps: [
          'Fungsi posisi: $x(t) = 0{,}1\\cos(10t + \\frac{\\pi}{2})$.',
          'Saat $x = 0{,}1\\text{ m}$: $\\cos(10t + \\frac{\\pi}{2}) = 1 = \\cos(2\\pi) \\implies 10t + \\frac{\\pi}{2} = 2\\pi \\implies t = \\frac{3\\pi}{20}\\text{ s} \\approx 0{,}471\\text{ s}$.',
        ],
        rubricSteps: [
          { id: 's4-b-1', label: 'Menuliskan fungsi posisi x(t) = 0,1 cos(10t + π/2)', points: 3 },
          { id: 's4-b-2', label: 'Menyelesaikan 10t + π/2 = 2π ⇒ t = 3π/20 s', points: 3 },
        ],
      },
      {
        partLabel: 'c',
        maxPoints: 8,
        cpmk: 'CPMK 3',
        prompt:
          'Tentukanlah besar kecepatan balok ketika energi potensialnya delapan kali energi kinetiknya ($U = 8K$).',
        quickCheckLabel: 'Laju balok v',
        quickCheckUnit: 'm/s (≈ 0.333)',
        numericAnswer: { value: 0.333, tolerance: 0.015 },
        solutionSteps: [
          'Energi total $E = \\frac{1}{2}kx_m^2$. Saat $U = 8K$: $$E = 9K = 9\\left(\\frac{1}{2}mv^2\\right) = \\frac{1}{2}kx_m^2 \\implies v = \\frac{x_m}{3}\\sqrt{\\frac{k}{m}} = \\frac{1}{3}\\text{ m/s} \\approx 0{,}33\\text{ m/s}$$',
        ],
        rubricSteps: [
          { id: 's4-c-1', label: 'Menuliskan energi mekanik sistem E = ½ k x_m²', points: 2 },
          { id: 's4-c-2', label: 'Substitusi U = 8K ⇒ 9(½mv²) = ½kx_m²', points: 4 },
          { id: 's4-c-3', label: 'Hasil akhir v = 1/3 m/s ≈ 0,33 m/s', points: 2 },
        ],
      },
    ],
  },

  {
    id: 'uas-soal-5',
    number: 5,
    title: 'Superposisi Dua Gelombang Transversal & Kurva Gelombang Berdiri',
    sourceLabel: 'LATIHAN UJIAN 2 FI-1101 · SET A',
    category: 'Gelombang Mekanik',
    totalPoints: 20,
    difficulty: 'Tantangan UAS',
    statement:
      'Dua gelombang transversal bergerak pada medium yang sama, masing-masing dideskripsikan oleh fungsi gelombang $y_1(x,t) = 3\\sin\\!\\left(\\frac{\\pi}{2}x + 50\\pi t\\right)$ dan $y_2(x,t) = 3\\sin\\!\\left(\\frac{\\pi}{2}x - 50\\pi t\\right)$ dengan $y_1, y_2, x$ dalam meter dan $t$ dalam sekon.',
    givenData: [
      'y_1 = 3\\sin\\left(\\frac{\\pi}{2}x + 50\\pi t\\right)',
      'y_2 = 3\\sin\\left(\\frac{\\pi}{2}x - 50\\pi t\\right)',
      't_1 = 20{,}0\\text{ ms}, \\; t_2 = 30{,}0\\text{ ms}',
    ],
    solutionDiagram: 'standing-wave-plots',
    parts: [
      {
        partLabel: 'a',
        maxPoints: 7,
        cpmk: 'CPMK 1',
        prompt: 'Tentukanlah amplitudo hasil superposisi kedua gelombang tersebut.',
        quickCheckLabel: 'Amplitudo maksimum di perut',
        quickCheckUnit: 'm',
        numericAnswer: { value: 6, tolerance: 0.05 },
        solutionSteps: [
          'Menggunakan $\\sin a + \\sin b = 2\\sin\\!\\left(\\frac{a+b}{2}\\right)\\cos\\!\\left(\\frac{a-b}{2}\\right)$:',
          '$$y_{\\text{tot}}(x,t) = 6\\sin(0{,}5\\pi x)\\cos(50\\pi t)$$',
          'Amplitudo gelombang berdiri bergantung pada posisi: $A(x) = 6\\sin(0{,}5\\pi x)\\text{ m}$ (maksimum $6\\text{ m}$).',
        ],
        rubricSteps: [
          { id: 's5-a-1', label: 'Menurunkan y_tot(x,t) = 6 sin(0,5πx) cos(50πt)', points: 4 },
          { id: 's5-a-2', label: 'Mengidentifikasi amplitudo bergantung posisi A = 6 sin(0,5πx) m', points: 3 },
        ],
      },
      {
        partLabel: 'b',
        maxPoints: 7,
        cpmk: 'CPMK 2',
        prompt:
          'Tentukanlah 3 (tiga) posisi antinode (perut) hasil superposisi yang terdekat dengan posisi $x = 0$ untuk $x > 0$.',
        quickCheckLabel: 'Posisi perut ketiga x_3',
        quickCheckUnit: 'm',
        numericAnswer: { value: 5, tolerance: 0.05 },
        solutionSteps: [
          'Syarat antinode: $|\\sin(0{,}5\\pi x)| = 1 \\implies 0{,}5\\pi x = n\\frac{\\pi}{2}$ ($n = 1, 3, 5, \\dots$) atau $x = 2n + 1$.',
          'Tiga posisi antinode terdekat: **$x_1 = 1\\text{ m}$, $x_2 = 3\\text{ m}$, dan $x_3 = 5\\text{ m}$.**',
        ],
        rubricSteps: [
          { id: 's5-b-1', label: 'Syarat antinode sin(0,5πx) = ±1 ⇒ x = 2n + 1 (atau n ganjil)', points: 3 },
          { id: 's5-b-2', label: 'Menuliskan tiga posisi: x₁ = 1 m, x₂ = 3 m, x₃ = 5 m', points: 4 },
        ],
      },
      {
        partLabel: 'c',
        maxPoints: 6,
        cpmk: 'CPMK 3',
        prompt:
          'Gambarkanlah kurva perpindahan (simpangan) $y$ dari gelombang hasil superposisi pada saat $t = 20{,}0\\text{ ms}$ dan $t = 30{,}0\\text{ ms}$ (minimal kurva satu panjang gelombang, $\\lambda = 4\\text{ m}$).',
        solutionSteps: [
          '1. **Saat $t = 20{,}0\\text{ ms}$:** $\\cos(\\pi) = -1 \\implies y_{\\text{tot}}(x) = -6\\sin(0{,}5\\pi x)$ (kurva sinus terbalik dengan amplitudo $6\\text{ m}$ dan $\\lambda = 4\\text{ m}$).',
          '2. **Saat $t = 30{,}0\\text{ ms}$:** $\\cos(1{,}5\\pi) = 0 \\implies y_{\\text{tot}}(x) = 0$ (garis lurus datar sepanjang sumbu-$x$).',
        ],
        rubricNote:
          'Catatan Penilaian Rubrik: sketsa grafik dibenarkan bila fitur utama periodik (minimal 1 panjang gelombang λ = 4 m) dan amplitudo (±6 m dan 0) sesuai.',
        rubricSteps: [
          { id: 's5-c-1', label: 'Evaluasi & sketsa kurva t = 20 ms: y(x) = −6 sin(0,5πx)', points: 3 },
          { id: 's5-c-2', label: 'Evaluasi & sketsa kurva t = 30 ms: garis mendatar y(x) = 0', points: 3 },
        ],
      },
    ],
  },
];

// SET B: 7 High-Yield Supplemental Drills covering Weeks 5, 6, 9, 10, 11 (100 pts total)
export const practiceQuestions: PracticeQuestion[] = [
  {
    id: 'cbt-01',
    number: 1,
    type: 'short',
    category: 'Momentum Linear',
    difficulty: 'Menengah',
    cpmk: 'CPMK 2',
    points: 15,
    prompt:
      'Balok $m_1 = 2\\text{ kg}$ bergerak ke arah $+x$ dengan $v_{1x,i} = 6\\text{ m/s}$ menumbuk **lenting sempurna** balok diam $m_2 = 4\\text{ kg}$ di lantai licin. Berapakah komponen kecepatan akhir $v_{1x,f}$ balok pertama (sertakan tanda minus jika memantul ke kiri)?',
    shortAnswer: {
      expectedValue: -2,
      tolerance: 0.05,
      unit: 'm/s',
      displayAnswer: '−2 m/s (memantul ke kiri)',
    },
    hint: 'Gunakan rumus target diam tumbukan lenting 1D: $v_{1x,f} = \\frac{m_1 - m_2}{m_1 + m_2} v_{1x,i}$.',
    explanationSteps: [
      '$$v_{1x,f} = \\frac{m_1 - m_2}{m_1 + m_2}v_{1x,i} = \\frac{2 - 4}{2 + 4}(6) = -2\\text{ m/s}$$',
      'Balok kedua bergerak ke kanan dengan $v_{2x,f} = \\frac{2(2)}{6}(6) = +4\\text{ m/s}$.',
    ],
  },
  {
    id: 'cbt-02',
    number: 2,
    type: 'short',
    category: 'Momentum Linear',
    difficulty: 'Level UAS',
    cpmk: 'CPMK 2',
    points: 15,
    prompt:
      'Sebuah roket kimia dengan laju gas buang konstan $v_e = 3000\\text{ m/s}$ meluncur dari diam di ruang bebas gaya hingga mencapai $\\Delta v = 3000\\ln(2)\\text{ m/s}$. Berapakah persentase massa awal yang terbakar menjadi propelan $\\frac{m_p}{m_0}\\times 100\\%$?',
    shortAnswer: {
      expectedValue: 50,
      tolerance: 0.5,
      unit: '%',
      displayAnswer: '50% (m = 0,5 m₀)',
    },
    hint: 'Gunakan persamaan massa roket $m(t) = m_0 e^{-\\Delta v/v_e}$ dan $m_p = m_0 - m(t)$.',
    explanationSteps: [
      '$$m(t) = m_0 e^{-\\Delta v/v_e} = m_0 e^{-\\ln(2)} = \\frac{1}{2}m_0$$',
      'Propelan terbakar: $m_p = m_0 - 0{,}5m_0 = 0{,}5m_0 \\implies 50\\%$.',
    ],
  },
  {
    id: 'cbt-03',
    number: 3,
    type: 'short',
    category: 'Dinamika Rotasi I',
    difficulty: 'Menengah',
    cpmk: 'CPMK 2',
    points: 15,
    prompt:
      'Sebuah batang tipis homogen bermassa $M = 3\\text{ kg}$ dan panjang $L = 2\\text{ m}$ ($I_{\\text{com}} = \\frac{1}{12}ML^2$) diputar pada poros tegak lurus berjarak $l = 0{,}5\\text{ m}$ dari pusat massa dengan $\\omega = 4\\text{ rad/s}$. Hitung energi kinetik rotasi $K$ batang tersebut (dalam Joule)!',
    shortAnswer: {
      expectedValue: 14,
      tolerance: 0.1,
      unit: 'J',
      displayAnswer: '14 J (I = 1,75 kg·m²)',
    },
    hint: 'Hitung $I = I_{\\text{com}} + l^2 M$ dulu, lalu masukkan ke $K = \\frac{1}{2}I\\omega^2$.',
    explanationSteps: [
      '$I_{\\text{com}} = \\frac{1}{12}(3)(2^2) = 1{,}0\\text{ kg}\\cdot\\text{m}^2 \\implies I = 1{,}0 + (0{,}5)^2(3) = 1{,}75\\text{ kg}\\cdot\\text{m}^2$.',
      '$K = \\frac{1}{2}(1{,}75)(4^2) = 14\\text{ J}$.',
    ],
  },
  {
    id: 'cbt-04',
    number: 4,
    type: 'mcq',
    category: 'Osilasi (GHS)',
    difficulty: 'Level UAS',
    cpmk: 'CPMK 3',
    points: 15,
    prompt:
      'Sebuah batang homogen tipis panjang $l_r = 1{,}5\\text{ m}$ digantung bebas pada salah satu ujungnya sebagai **bandul fisis** dan berayun sudut kecil ($g = 10\\text{ m/s}^2$, $I_{\\text{ujung}} = \\frac{1}{3}ml_r^2$). Berapakah frekuensi sudut osilasi $\\omega$ batang tersebut?',
    options: [
      { key: 'A', text: '$\\sqrt{10}\\text{ rad/s}$' },
      { key: 'B', text: '$\\sqrt{15}\\text{ rad/s}$' },
      { key: 'C', text: '$\\sqrt{5}\\text{ rad/s}$' },
      { key: 'D', text: '$\\sqrt{20/3}\\text{ rad/s}$' },
    ],
    correctOption: 'A',
    hint: 'Ingat jarak poros ke pusat massa adalah $l = l_r/2$, sehingga $T = 2\\pi\\sqrt{\\frac{2l_r}{3g}}$.',
    explanationSteps: [
      '$$\\omega = \\sqrt{\\frac{lmg}{I}} = \\sqrt{\\frac{(l_r/2)mg}{\\frac{1}{3}ml_r^2}} = \\sqrt{\\frac{3g}{2l_r}} = \\sqrt{\\frac{3(10)}{2(1{,}5)}} = \\sqrt{10}\\text{ rad/s}$$',
    ],
  },
  {
    id: 'cbt-05',
    number: 5,
    type: 'short',
    category: 'Gelombang Mekanik',
    difficulty: 'Menengah',
    cpmk: 'CPMK 2',
    points: 10,
    prompt:
      'Gelombang sinusoidal beramplitudo $y_m = 0{,}02\\text{ m}$ dan $\\omega = 100\\text{ rad/s}$ merambat pada tali dengan $\\mu = 5\\times 10^{-3}\\text{ kg/m}$ dan tegangan $F_T = 20\\text{ N}$. Hitung daya rata-rata $P_{\\text{avg}}$ gelombang tersebut (dalam Watt, 3 angka desimal)!',
    shortAnswer: {
      expectedValue: 0.632,
      tolerance: 0.02,
      unit: 'W',
      displayAnswer: '0,632 W (v = 20√10 m/s)',
    },
    hint: 'Cari $v = \\sqrt{F_T/\\mu}$, lalu hitung $P_{\\text{avg}} = \\frac{1}{2}\\mu v(\\omega y_m)^2$.',
    explanationSteps: [
      '$v = \\sqrt{20 / (5\\times 10^{-3})} = 20\\sqrt{10} \\approx 63{,}25\\text{ m/s}$.',
      '$P_{\\text{avg}} = \\frac{1}{2}(5\\times 10^{-3})(63{,}25)(100\\times 0{,}02)^2 = 0{,}632\\text{ W}$.',
    ],
  },
  {
    id: 'cbt-06',
    number: 6,
    type: 'short',
    category: 'Gelombang Mekanik',
    difficulty: 'Menengah',
    cpmk: 'CPMK 2',
    points: 15,
    prompt:
      'Sebuah sumber bunyi memancarkan frekuensi $f_s = 660\\text{ Hz}$ sambil bergerak **mendekati** pengamat $P$ yang diam dengan kelajuan $v_S = 10\\text{ m/s}$. Jika laju bunyi $v = 340\\text{ m/s}$, berapakah frekuensi $f_P$ yang didengar pengamat?',
    shortAnswer: {
      expectedValue: 680,
      tolerance: 0.5,
      unit: 'Hz',
      displayAnswer: '680 Hz',
    },
    hint: 'Sumber mendekati pengamat memperpendek panjang gelombang sehingga penyebut bertanda minus: $f_P = f_s\\frac{v}{v - v_S}$.',
    explanationSteps: [
      '$$f_P = 660\\frac{340}{340 - 10} = 660\\frac{340}{330} = 680\\text{ Hz}$$',
    ],
  },
  {
    id: 'cbt-07',
    number: 7,
    type: 'mcq',
    category: 'Mekanika Fluida',
    difficulty: 'Level UAS',
    cpmk: 'CPMK 3',
    points: 15,
    prompt:
      'Sebuah dinding bendungan (*dam*) tegak selebar $W = 10\\text{ m}$ menahan air ($\\rho = 1000\\text{ kg/m}^3, g = 10\\text{ m/s}^2$) sedalam $D = 6\\text{ m}$. Berapakah gaya horizontal total $F_h$ (tekanan gauge) dan tinggi lengan momen efektif $r_{\\text{eff}}$ di atas dasar $O$?',
    options: [
      { key: 'A', text: '$F_h = 1{,}8\\text{ MN},\\; r_{\\text{eff}} = 2\\text{ m}$' },
      { key: 'B', text: '$F_h = 3{,}6\\text{ MN},\\; r_{\\text{eff}} = 3\\text{ m}$' },
      { key: 'C', text: '$F_h = 1{,}8\\text{ MN},\\; r_{\\text{eff}} = 4\\text{ m}$' },
      { key: 'D', text: '$F_h = 0{,}9\\text{ MN},\\; r_{\\text{eff}} = 2\\text{ m}$' },
    ],
    correctOption: 'A',
    hint: 'Gunakan hasil integrasi hidrostatika bendungan: $F_h = \\frac{1}{2}\\rho g W D^2$ dan $r_{\\text{eff}} = \\frac{1}{3}D$ di atas dasar $O$.',
    explanationSteps: [
      '$F_h = \\frac{1}{2}(1000)(10)(10)(6^2) = 1{,}8\\times 10^6\\text{ N} = 1{,}8\\text{ MN}$.',
      '$r_{\\text{eff}} = \\frac{\\tau_h}{F_h} = \\frac{1}{3}D = 2\\text{ m}$ di atas dasar bendungan $O$.',
    ],
  },
];
