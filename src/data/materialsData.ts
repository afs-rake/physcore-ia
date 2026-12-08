import type { ModuleItem } from '../types/physics';

export const materialsData: ModuleItem[] = [
  // =========================================================================
  // MODUL 05 — MOMENTUM LINEAR, IMPULS & TUMBUKAN
  // =========================================================================
  {
    id: 'mod-01-momentum',
    number: '05',
    weekNumber: '05',
    shortTitle: 'Momentum & Impuls',
    chapterCode: 'FI-1101 · MINGGU 05',
    title: 'Momentum Linear, Impuls, Tumbukan & Roket',
    subtitle: 'Pusat Massa (COM), Kekekalan Momentum, Tumbukan 1D/2D & Sistem Massa Variabel',
    category: 'Momentum Linear',
    examWeight: '10–15% Bobot',
    estimatedMinutes: 25,
    phenomena: [
      'Lintasan Parabola COM',
      'Impuls Luas Kurva F(t)',
      'Tumbukan 1D (e = 0 → 1)',
      'Tumbukan Biliar 2D',
      'Roket Tsiolkovsky',
    ],
    overview:
      'Gerak translasi benda tegar yang berputar liar tetap diringkas oleh satu titik representatif: pusat massa (COM) yang mematuhi Hukum II Newton. Dalam sistem terisolasi, momentum total dan kecepatan COM selalu kekal saat tumbukan, sedangkan perubahan energi kinetik bergantung pada elastisitas tumbukan (e).',
    visualLabTitle: 'Sandbox Tumbukan 1D & Luas Impuls F(t)',
    visualLabSubtitle:
      'Atur massa, kecepatan awal bertanda, dan koefisien restitusi e untuk melihat kekekalan momentum vs hilangnya energi kinetik serta luas kurva gaya-waktu.',
    visualLabInsight:
      'Perhatikan: berapa pun nilai e (dari 0 hingga 1), titik Pusat Massa (COM) terus meluncur konstan dan batang p_total tidak berubah — hanya ΔE_k yang berubah menjadi panas/deformasi saat e < 1.',
    coreConcepts: [
      {
        heading: 'Pusat Massa (COM) Diskrit & Kontinu',
        body: 'Untuk $N$ partikel dengan vektor satuan $(\\hat{x}, \\hat{y}, \\hat{z})$ berlaku $\\vec{r}_{\\text{com}} = \\frac{1}{M}\\sum_{i=1}^N m_i\\vec{r}_i$. Untuk benda padat kontinu ($\\rho = dm/dV$), bentuk integral volume hanya sah bila benda **homogen** ($\\rho = \\text{konstan}$):',
        formula:
          'x_{\\text{com}} = \\frac{1}{M}\\int_V x\\,dm \\;\\xrightarrow{\\rho = \\text{konstan}}\\; \\frac{1}{V}\\int x\\,dV, \\qquad \\sum\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}_{\\text{sys}}}{dt} = M\\vec{a}_{\\text{com}}',
      },
      {
        heading: 'Teorema Impuls–Momentum & Tumbukan 1D/2D',
        body: 'Impuls $\\vec{J}$ sama dengan **luas di bawah kurva $F(t)$**. Pada sistem terisolasi ($\\sum\\vec{F}_{\\text{ext}}=0$), $\\vec{p}_{\\text{sys}}$ dan $\\vec{v}_{\\text{com}}$ konstan. Pada tumbukan 1D, koefisien restitusi $e = -\\frac{v_{2f}-v_{1f}}{v_{2i}-v_{1i}}$ menghubungkan kondisi tak lenting total ($e=0$) hingga lenting sempurna ($e=1$):',
        formula:
          '\\vec{J} = \\int_{t_i}^{t_f}\\vec{F}(t)\\,dt = F_{\\text{avg}}\\Delta t = \\Delta\\vec{p}, \\qquad v_{1f} = \\frac{(m_1 - e m_2)v_{1i} + (1+e)m_2 v_{2i}}{m_1 + m_2}',
      },
      {
        heading: 'Sistem Massa Variabel (Persamaan Roket Tsiolkovsky)',
        body: 'Saat massa sistem berubah ($dm/dt < 0$), gunakan bentuk fundamental $\\sum\\vec{F}=d\\vec{p}/dt$. Di ruang bebas gaya dengan laju gas buang relatif $v_e$ konstan (kimia $\\sim 2500\\text{–}4500\\text{ m/s}$, mesin ion $\\sim 10^5\\text{ m/s}$):',
        formula:
          'm\\frac{dv}{dt} = -v_e\\frac{dm}{dt} \\implies \\Delta v = -v_e\\ln\\!\\left(\\frac{m}{m_0}\\right), \\qquad m(t) = m_0 e^{-\\Delta v/v_e}',
      },
    ],
    formulaDissections: [
      {
        id: 'm05-f1',
        title: 'Teorema Impuls–Momentum (Luas Kurva F–t)',
        latex: '\\vec{J} = \\int_{t_i}^{t_f} \\vec{F}(t)\\,dt = F_{\\text{avg}}\\,\\Delta t = \\Delta\\vec{p} = m(\\vec{v}_f - \\vec{v}_i)',
        boundaryCondition: 'Selalu berlaku untuk gaya konstan maupun gaya sesaat yang berubah cepat terhadap waktu (tumbukan).',
        boundaryTone: 'emerald',
        derivationFlow: ['Hukum II Newton: F = dp/dt', 'Integrasikan terhadap t', 'Luas F(t) = Δp (Vektor!)'],
        parts: [
          { symbol: '\\vec{J}', meaning: 'Impuls vektor (luas di bawah kurva F–t)', unit: 'N·s = kg·m/s', accent: 'cyan' },
          { symbol: 'F_{\\text{avg}}', meaning: 'Gaya rata-rata ekuivalen selama kontak', unit: 'N', accent: 'amber' },
          { symbol: '\\Delta t', meaning: 'Durasi kontak tumbukan', unit: 's', accent: 'indigo' },
          { symbol: '\\Delta\\vec{p}', meaning: 'Selisih vektor momentum (akhir − awal)', unit: 'kg·m/s', accent: 'rose' },
        ],
      },
      {
        id: 'm05-f2',
        title: 'Kekekalan Momentum & Restitusi Tumbukan 1D',
        latex: 'm_1 v_{1x,i} + m_2 v_{2x,i} = m_1 v_{1x,f} + m_2 v_{2x,f}, \\qquad e = -\\frac{v_{2x,f} - v_{1x,f}}{v_{2x,i} - v_{1x,i}}',
        boundaryCondition: 'Momentum kekal jika ΣF_ext = 0 (sistem terisolasi). Energi kinetik HANYA kekal jika e = 1 (lenting sempurna).',
        boundaryTone: 'amber',
        derivationFlow: ['ΣF_ext = 0 ⇒ dP/dt = 0', 'p_awal = p_akhir', 'Gabung rasio kecepatan relatif e'],
        parts: [
          { symbol: 'v_{1x}, v_{2x}', meaning: 'Kecepatan bertanda (+ kanan, − kiri)', unit: 'm/s', accent: 'cyan' },
          { symbol: 'e', meaning: 'Koefisien restitusi (0 tak lenting, 1 lenting)', unit: 'tak berdimensi', accent: 'emerald' },
          { symbol: 'm_1, m_2', meaning: 'Massa benda penumbuk dan target', unit: 'kg', accent: 'indigo' },
        ],
      },
      {
        id: 'm05-f3',
        title: 'Persamaan Roket (Massa Variabel)',
        latex: '\\Delta v = -v_e \\ln\\!\\left(\\frac{m}{m_0}\\right) \\iff m(t) = m_0 e^{-\\Delta v / v_e}',
        boundaryCondition: 'Berlaku di ruang bebas gaya luar (g = 0, tanpa hambatan udara) dengan laju gas buang relatif v_e konstan.',
        boundaryTone: 'cyan',
        derivationFlow: ['dP_sys/dt = 0 (roket + gas)', 'm dv = −v_e dm', 'Integrasi m₀ → m'],
        parts: [
          { symbol: '\\Delta v', meaning: 'Pertambahan kelajuan roket', unit: 'm/s', accent: 'emerald' },
          { symbol: 'v_e', meaning: 'Kelajuan gas buang relatif terhadap roket', unit: 'm/s', accent: 'amber' },
          { symbol: 'm_0, m', meaning: 'Massa awal & massa tersisa saat t', unit: 'kg', accent: 'indigo' },
        ],
      },
    ],
    keyFormulas: [
      { label: 'COM 3D', latex: '\\vec{r}_{\\text{com}} = \\frac{1}{M}\\sum_{i=1}^N m_i\\vec{r}_i' },
      { label: 'Impuls–Momentum', latex: '\\vec{J} = \\int \\vec{F}(t)\\,dt = \\Delta\\vec{p}' },
      { label: 'Tidak Lenting Total (e=0)', latex: 'v_{x,f} = \\frac{m_1 v_{1x,i} + m_2 v_{2x,i}}{m_1 + m_2}' },
      { label: 'Lenting 1D Target Diam', latex: 'v_{1x,f}=\\frac{m_1-m_2}{m_1+m_2}v_{1x,i}, \\; v_{2x,f}=\\frac{2m_1}{m_1+m_2}v_{1x,i}' },
      { label: 'Tumbukan 2D (sumbu-y)', latex: '0 = -m_1 v_{1,f}\\sin\\theta_1 + m_2 v_{2,f}\\sin\\theta_2' },
      { label: 'Roket Tsiolkovsky', latex: 'm(t) = m_0 e^{-\\Delta v/v_e}' },
    ],
    variables: [
      { symbol: '\\vec{r}_{\\text{com}}, \\vec{v}_{\\text{com}}', meaning: 'Posisi & kecepatan pusat massa', unit: 'm, m/s' },
      { symbol: '\\vec{p}_{\\text{sys}}, \\vec{J}', meaning: 'Momentum total sistem & impuls', unit: 'kg·m/s (N·s)' },
      { symbol: 'v_{1x,i}, v_{2x,i}, e', meaning: 'Kecepatan bertanda & koefisien restitusi', unit: 'm/s, —' },
      { symbol: 'm_0, m_p, v_e', meaning: 'Massa awal, propelan & laju gas buang', unit: 'kg, m/s' },
    ],
    fbdCase: {
      title: 'Dekomposisi Tumbukan 2D (Glancing) & Sistem Impuls',
      subtitle: 'Pecah momentum ke sumbu x dan y secara terpisah — setiap sumbu kekal bila tidak ada gaya luar.',
      coordinateNote: 'Sumbu +x searah kecepatan awal proyektil v₁,ᵢ; sudut θ₁ ke atas (+y) dan θ₂ ke bawah (−y).',
      vectorLegend: [
        { symbol: 'p₁ᵢ', label: 'Momentum awal m₁v₁ᵢ (+x)', colorHex: '#06b6d4' },
        { symbol: 'p₁f', label: 'Proyektil membelok sudut θ₁', colorHex: '#6366f1' },
        { symbol: 'p₂f', label: 'Target terlempar sudut θ₂', colorHex: '#10b981' },
        { symbol: 'F(t)', label: 'Gaya impuls internal saling meniadakan', colorHex: '#f59e0b' },
      ],
      secondaryNote: 'Ingat hitung derajat kebebasan 2D: ada 3 persamaan (p_x, p_y, K) dan 7 variabel — minimal 4 variabel harus diketahui!',
    },
    playbook: [
      'Cek isolasi sistem: jika resultan gaya luar nol, kunci kekekalan momentum dan v_com = konstan.',
      'Tetapkan arah sumbu +x bertanda sejak awal (kecepatan ke kiri wajib diberi tanda minus!).',
      'Untuk tumbukan lenting 1D, kombinasikan kekekalan momentum dengan pembalikan kecepatan relatif (v1x,i − v2x,i) = (v2x,f − v1x,f).',
      'Uji hasil dengan 3 limit fisis target diam: m1 = m2 (tukar laju), m1 ≪ m2 (memantul −v1), m1 ≫ m2 (target melesat 2v1).',
    ],
    examTraps: [
      'Momentum adalah VEKTOR: bola $+v$ menumbuk dinding lalu memantul $-v$ mengalami $|\\Delta p| = 2mv$, BUKAN nol!',
      'Jangan pakai $x_{\\text{com}} = \\frac{1}{V}\\int x\\,dV$ jika rapat massa $\\rho(x)$ tidak homogen.',
      'Pada tumbukan lenting 2D target diam, terdapat 3 persamaan ($p_x, p_y, K$) dan 7 variabel sehingga minimal 4 variabel harus diketahui.',
      'Pada persamaan roket, $\\ln(m/m_0) < 0$ karena $m < m_0$, sehingga tanda minus di depan $-v_e\\ln(m/m_0)$ menghasilkan $\\Delta v > 0$.',
    ],
    examTrapPairs: [
      {
        id: 't05-1',
        title: 'Tanda Vektor Saat Benda Memantul Dinding',
        wrongLabel: 'Mengurangkan Besar Laju (Skalar)',
        wrongBody: 'Bola datang dengan laju $v$ lalu memantul dengan laju $v$, dianggap $\\Delta p = mv - mv = 0$.',
        wrongLatex: '|\\Delta p| = mv - mv = 0 \\;\\text{(SALAH)}',
        rightLabel: 'Gunakan Kecepatan Bertanda (Vektor)',
        rightBody: 'Kecepatan berbalik tanda dari $+v$ ke $-v$ sehingga perubahan momentum menjadi dua kali lipat!',
        rightLatex: 'J = m(-v) - m(+v) = -2mv \\implies |J| = 2mv',
      },
      {
        id: 't05-2',
        title: 'Kekekalan Energi Kinetik di Semua Tumbukan',
        wrongLabel: 'Menyamakan K_awal = K_akhir Saat Menempel',
        wrongBody: 'Memakai $\\frac{1}{2}m_1 v_1^2 = \\frac{1}{2}(m_1+m_2)v_f^2$ pada tumbukan tidak lenting (peluru bersarang di balok).',
        wrongLatex: 'K_i = K_f \\text{ saat } e = 0 \\;\\text{(SALAH)}',
        rightLabel: 'Momentum Selalu Kekal, Energi Kinetik Berkurang',
        rightBody: 'Gunakan kekekalan momentum untuk mencari $v_f$, lalu hitung energi hilang $\\Delta K = K_f - K_i < 0$.',
        rightLatex: 'v_f = \\frac{m_1 v_{1i} + m_2 v_{2i}}{m_1 + m_2}, \\quad \\Delta K < 0',
      },
      {
        id: 't05-3',
        title: 'Pusat Massa Benda Tak Homogen & Roket',
        wrongLabel: 'Memakai Integral Volume untuk ρ(x) Berubah',
        wrongBody: 'Menggunakan $x_{\\text{com}} = \\frac{1}{V}\\int x\\,dV$ padahal massa jenis batang bervariasi $\\rho(x) = \\alpha x$.',
        wrongLatex: 'x_{\\text{com}} = \\frac{1}{V}\\int x\\,dV \\;\\text{(Hanya jika } \\rho \\text{ konstan)}',
        rightLabel: 'Integralkan Elemen Massa dm = ρ(x) dV',
        rightBody: 'Substitusikan fungsi rapat massa ke $dm$ baik di pembilang maupun penyebut $M = \\int dm$.',
        rightLatex: 'x_{\\text{com}} = \\frac{\\int x\\,\\rho(x)\\,dV}{\\int \\rho(x)\\,dV}',
      },
    ],
    workedMicroExample: {
      prompt:
        'Balok $m_1 = 2\\text{ kg}$ ($v_{1x,i} = 6\\text{ m/s}$) menumbuk lenting sempurna balok diam $m_2 = 4\\text{ kg}$. Tentukan $v_{1x,f}$ dan $v_{2x,f}$!',
      solution:
        '$v_{1x,f} = \\frac{2-4}{2+4}(6) = -2\\text{ m/s}$ (memantul ke kiri) dan $v_{2x,f} = \\frac{2(2)}{2+4}(6) = +4\\text{ m/s}$. Cek kecepatan relatif: $4 - (-2) = 6 = 6 - 0$ (valid!).',
    },
  },

  // =========================================================================
  // MODUL 06 — GERAK ROTASI (PART I)
  // =========================================================================
  {
    id: 'mod-02-rotasi-1',
    number: '06',
    weekNumber: '06',
    shortTitle: 'Rotasi I & Inersia',
    chapterCode: 'FI-1101 · MINGGU 06',
    title: 'Gerak Rotasi Part I — Kinematika, Torsi & Momen Inersia',
    subtitle: 'Besaran Sudut, Percepatan Tangensial + Sentripetal, Torsi & Teorema Sumbu Sejajar',
    category: 'Dinamika Rotasi I',
    examWeight: '15–20% Bobot',
    estimatedMinutes: 30,
    phenomena: [
      'Lintasan Konsentris Benda Tegar',
      'Kaidah Tangan Kanan',
      'Non-Komutatif Rotasi 3D',
      'Dekomposisi a_t + a_cp',
      'Teorema Sumbu Sejajar I_com + Ml²',
      'Lengan Torsi r⊥ = r sin θ',
    ],
    overview:
      'Semua elemen massa benda tegar berbagi nilai sudut (θ, ω, α) yang identik, sementara besaran linearnya membesar sebanding jarak r dari poros. Hambatan benda terhadap percepatan sudut ditentukan oleh distribusi massa (Momen Inersia I = ∫r² dm), yang selalu membesar kuadratik saat poros digeser menjauhi pusat massa.',
    visualLabTitle: 'Playground Momen Inersia (Sumbu Sejajar) & Kunci Pas Torsi',
    visualLabSubtitle:
      'Ganti bentuk benda tegar dan geser jarak poros d (l) untuk melihat lonjakan I = I_com + Md², lalu putar sudut gaya kunci pas untuk merasakan puncak torsi di 90°.',
    visualLabInsight:
      'Menggeser poros menjauhi pusat massa menaikkan momen inersia secara kuadratik (+Md²). Pada kunci pas, hanya komponen tegak lurus F⊥ = F sin θ yang memutar baut; komponen F∥ hanya menarik engsel!',
    coreConcepts: [
      {
        heading: 'Kinematika Sudut & Jembatan Skalar–Vektor 3D',
        body: 'Posisi sudut $\\theta = s/r$ **wajib dalam radian**. Percepatan total elemen adalah jumlah vektor percepatan tangensial dan sentripetal ($\\vec{a} = \\vec{a}_t + \\vec{a}_{\\text{cp}}$), dengan arah $\\vec{\\omega}, \\vec{\\alpha}$ mengikuti Kaidah Tangan Kanan ($\\text{CCW} \\Rightarrow +\\hat{z}$):',
        formula:
          '\\omega(t) = \\omega_0 + \\alpha t, \\quad \\theta(t) = \\theta_0 + \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\qquad \\vec{v}_t = \\vec{\\omega}\\times\\vec{r}, \\quad \\vec{a}_t = \\vec{\\alpha}\\times\\vec{r}, \\quad a_{\\text{cp}} = r\\omega^2',
      },
      {
        heading: 'Energi Kinetik Rotasi, Momen Inersia & Teorema Sumbu Sejajar',
        body: 'Penjumlahan energi kinetik translasi tiap elemen $m_i$ dengan $v_{ti}=\\omega r_i$ mendefinisikan momen inersia $I$. Untuk poros sejajar berjarak $l$ (atau $d$) dari pusat massa ($l^2 = l_x^2 + l_y^2$):',
        formula:
          'K_{\\text{rot}} = \\frac{1}{2}I\\omega^2, \\qquad I = \\sum_i m_i r_i^2 = \\int r^2\\,dm, \\qquad I = I_{\\text{com}} + M l^2',
      },
      {
        heading: 'Torsi (Momen Gaya) & Lengan Momen',
        body: 'Efektivitas gaya $\\vec{F}$ memutar benda terhadap poros $O$ bergantung pada jarak $r$ dan sudut $\\theta$ antara $\\vec{r}$ dan $\\vec{F}$ — mencapai maksimum pada $\\theta = 90^\\circ$ dan nol pada $0^\\circ$ atau $180^\\circ$:',
        formula:
          '\\vec{\\tau} = \\vec{r}\\times\\vec{F}, \\qquad \\tau = r F \\sin\\theta = r_\\perp F = r F_\\perp',
      },
    ],
    formulaDissections: [
      {
        id: 'm06-f1',
        title: 'Teorema Sumbu Sejajar (Parallel-Axis Theorem)',
        latex: 'I = I_{\\text{com}} + M l^2',
        boundaryCondition: 'WAJIB berangkat dari I_com (poros lewat Pusat Massa) dan kedua sumbu harus sejajar!',
        boundaryTone: 'amber',
        derivationFlow: ['I = ∫((x+l_x)² + (y+l_y)²) dm', 'Suku silang 2l_x∫x dm = 0 di COM', 'I = I_com + M(l_x² + l_y²)'],
        parts: [
          { symbol: 'I', meaning: 'Momen inersia terhadap poros baru yang sejajar', unit: 'kg·m²', accent: 'cyan' },
          { symbol: 'I_{\\text{com}}', meaning: 'Momen inersia minimum (sumbu melalui COM)', unit: 'kg·m²', accent: 'emerald' },
          { symbol: 'M', meaning: 'Massa total benda tegar', unit: 'kg', accent: 'indigo' },
          { symbol: 'l\\;(d)', meaning: 'Jarak tegak lurus antara poros baru & COM', unit: 'm', accent: 'amber' },
        ],
      },
      {
        id: 'm06-f2',
        title: 'Torsi & Lengan Gaya Efektif',
        latex: '\\vec{\\tau} = \\vec{r}\\times\\vec{F} \\implies \\tau = r F \\sin\\theta = r_\\perp F',
        boundaryCondition: 'Sudut θ diukur antara perpanjangan vektor posisi r (dari poros ke titik kerja) dan vektor gaya F.',
        boundaryTone: 'emerald',
        derivationFlow: ['Pilih poros acuan O', 'Tarik vektor r dari O ke titik gaya', 'Ambil komponen tegak lurus F sin θ'],
        parts: [
          { symbol: '\\vec{\\tau}', meaning: 'Torsi (+ CCW keluar bidang, − CW masuk bidang)', unit: 'N·m', accent: 'cyan' },
          { symbol: 'r', meaning: 'Jarak dari poros O ke titik kerja gaya', unit: 'm', accent: 'indigo' },
          { symbol: 'F', meaning: 'Besar gaya yang bekerja', unit: 'N', accent: 'rose' },
          { symbol: '\\sin\\theta', meaning: 'Faktor efektivitas sudut (maks 1 di 90°, 0 di 0°/180°)', unit: 'tak berdimensi', accent: 'amber' },
        ],
      },
      {
        id: 'm06-f3',
        title: 'Energi Kinetik Rotasi & Percepatan Total Elemen',
        latex: 'K_{\\text{rot}} = \\frac{1}{2}I\\omega^2, \\qquad |\\vec{a}| = \\sqrt{a_t^2 + a_{\\text{cp}}^2} = r\\sqrt{\\alpha^2 + \\omega^4}',
        boundaryCondition: 'ω wajib dalam rad/s (bukan rpm) dan α dalam rad/s² agar satuan Joule dan m/s² konsisten.',
        boundaryTone: 'cyan',
        derivationFlow: ['v_t = rω, a_t = rα, a_cp = rω²', 'a_t ⊥ a_cp (ortogonal)', 'Pythagoras percepatan total'],
        parts: [
          { symbol: 'K_{\\text{rot}}', meaning: 'Energi kinetik rotasi murni', unit: 'J', accent: 'emerald' },
          { symbol: 'a_t = r\\alpha', meaning: 'Percepatan tangensial (mengubah besar laju)', unit: 'm/s²', accent: 'cyan' },
          { symbol: 'a_{\\text{cp}} = r\\omega^2', meaning: 'Percepatan sentripetal (menuju poros)', unit: 'm/s²', accent: 'rose' },
        ],
      },
    ],
    keyFormulas: [
      { label: 'Hubungan Linear–Sudut', latex: 's = r\\theta, \\; v_t = r\\omega, \\; a_t = r\\alpha, \\; a_{\\text{cp}} = r\\omega^2' },
      { label: 'Vektor 3D', latex: '\\vec{\\omega} = \\frac{1}{r^2}(\\vec{r}\\times\\vec{v}), \\; \\vec{\\alpha} = \\frac{1}{r^2}(\\vec{r}\\times\\vec{a})' },
      { label: 'Energi Kinetik Rotasi', latex: 'K = \\frac{1}{2}I\\omega^2' },
      { label: 'Momen Inersia Kontinu', latex: 'I = \\int r^2\\,dm' },
      { label: 'Teorema Sumbu Sejajar', latex: 'I = I_{\\text{com}} + l^2 M' },
      { label: 'Torsi Vektor', latex: '\\vec{\\tau} = \\vec{r}\\times\\vec{F}, \\; \\tau = rF\\sin\\theta' },
    ],
    variables: [
      { symbol: '\\theta, \\omega, \\alpha', meaning: 'Posisi, kecepatan & percepatan sudut', unit: 'rad, rad/s, rad/s²' },
      { symbol: 'v_t, a_t, a_{\\text{cp}}', meaning: 'Laju tangensial, percepatan tangensial & sentripetal', unit: 'm/s, m/s²' },
      { symbol: 'I, I_{\\text{com}}, l', meaning: 'Momen inersia total, COM & jarak poros sejajar', unit: 'kg·m², m' },
    ],
    inertiaTable: [
      { shape: 'Silinder berongga tebal ($R_{\\text{in}}, R_{\\text{out}}$)', axis: 'Sumbu simetri pusat', formula: 'I = \\frac{1}{2}M(R_{\\text{in}}^2 + R_{\\text{out}}^2)' },
      { shape: 'Silinder pejal / Cakram pejal', axis: 'Sumbu simetri pusat', formula: 'I = \\frac{1}{2}MR^2' },
      { shape: 'Cincin tipis / Kulit silinder tipis', axis: 'Sumbu simetri pusat', formula: 'I = MR^2' },
      { shape: 'Silinder pejal (panjang $L$, jari-jari $R$)', axis: 'Sumbu melintang melalui pusat', formula: 'I = \\frac{1}{4}MR^2 + \\frac{1}{12}ML^2' },
      { shape: 'Batang tipis panjang $L$', axis: 'Tegak lurus pusat / ujung', formula: 'I_{\\text{cm}} = \\frac{1}{12}ML^2, \\; I_{\\text{ujung}} = \\frac{1}{3}ML^2' },
      { shape: 'Bola pejal', axis: 'Diameter melalui pusat', formula: 'I = \\frac{2}{5}MR^2' },
      { shape: 'Kulit bola tipis (berongga)', axis: 'Diameter melalui pusat', formula: 'I = \\frac{2}{3}MR^2' },
    ],
    fbdCase: {
      title: 'Dekomposisi Percepatan Titik Tepi & Pergeseran Poros Sejajar',
      subtitle: 'Setiap titik pada roda berputar dipercepat memiliki dua komponen percepatan saling tegak lurus (a_t dan a_cp).',
      coordinateNote: 'Arah +z keluar bidang (+CCW) sesuai Kaidah Tangan Kanan; a_cp selalu menunjuk ke pusat poros O.',
      vectorLegend: [
        { symbol: 'v_t', label: 'Kecepatan tangensial rω (menyinggung tepi)', colorHex: '#06b6d4' },
        { symbol: 'a_t', label: 'Percepatan tangensial rα (searah/berlawanan v_t)', colorHex: '#6366f1' },
        { symbol: 'a_cp', label: 'Percepatan sentripetal rω² (ke pusat poros)', colorHex: '#f43f5e' },
        { symbol: 'a_tot', label: 'Resultan √(a_t² + a_cp²)', colorHex: '#10b981' },
      ],
      secondaryNote: 'Untuk poros bergeser sejajar sejauh l dari COM, hitung I_com dahulu baru tambahkan Ml².',
    },
    playbook: [
      'Konversi satuan sudut ke SI dulu: rpm × (2π/60) → rad/s; derajat × (π/180) → rad.',
      'Jika diminta besar percepatan total, hitung kedua komponen lalu gabungkan: a_tot = √(a_t² + a_cp²).',
      'Untuk benda gabungan atau poros bergeser: pecah jadi bentuk dasar, ambil I_com tiap bagian, geser ke poros target memakai I = I_com + l²M, lalu jumlahkan.',
    ],
    examTraps: [
      'Rotasi 3D berhingga BUKAN vektor ($R_1 + R_2 \\neq R_2 + R_1$); hanya pergeseran sudut infinitesimal $d\\vec{\\theta}$ yang mematuhi penjumlahan vektor.',
      'Jangan pernah melompat langsung antara dua sumbu non-COM ($I_2 \\neq I_1 + l_{12}^2 M$)! Suku silang $\\int x\\,dm = 0$ hanya lenyap bila berangkat dari $I_{\\text{com}}$.',
      'Catatan Errata Referensi: Untuk silinder PEJAL diputar terhadap sumbu melintang tengah, rumus eksaknya adalah $\\frac{1}{4}MR^2 + \\frac{1}{12}ML^2$ (bukan $\\frac{1}{2}MR^2 + \\frac{1}{12}ML^2$, yang merupakan rumus kulit silinder tipis!).',
    ],
    examTrapPairs: [
      {
        id: 't06-1',
        title: 'Melompat Langsung Antar Dua Poros Non-COM',
        wrongLabel: 'Pakai Sumbu Sejajar dari Ujung ke Titik Lain',
        wrongBody: 'Menghitung $I$ di titik $B$ langsung dari $I_A$ (padahal $A$ bukan pusat massa) dengan $I_B = I_A + M l_{AB}^2$.',
        wrongLatex: 'I_B = I_A + M l_{AB}^2 \\;\\text{(SALAH jika } A \\neq \\text{COM)}',
        rightLabel: 'Selalu Transit Lewat Pusat Massa (I_com)',
        rightBody: 'Turunkan dulu ke $I_{\\text{com}} = I_A - M l_A^2$, baru geser ke $B$ menggunakan jarak $l_B$ dari COM!',
        rightLatex: 'I_B = I_{\\text{com}} + M l_B^2 = (I_A - M l_A^2) + M l_B^2',
      },
      {
        id: 't06-2',
        title: 'Mengira Percepatan Total Hanya a_t = rα',
        wrongLabel: 'Melupakan Komponen Sentripetal a_cp',
        wrongBody: 'Menulis percepatan titik di tepi roda berputar sebagai $a = r\\alpha$ saja, padahal roda sudah punya $\\omega \\neq 0$.',
        wrongLatex: '|\\vec{a}| = r\\alpha \\;\\text{(Kurang } a_{\\text{cp}}!)',
        rightLabel: 'Gabungkan Ortogonal a_t dan a_cp',
        rightBody: 'Komponen tangensial $r\\alpha$ dan sentripetal $r\\omega^2$ selalu tegak lurus — gabungkan dengan Pythagoras.',
        rightLatex: '|\\vec{a}| = \\sqrt{(r\\alpha)^2 + (r\\omega^2)^2}',
      },
      {
        id: 't06-3',
        title: 'Errata Slide: Silinder Pejal Sumbu Melintang Tengah',
        wrongLabel: 'Koefisien 1/2 MR² (Kulit Silinder Tipis)',
        wrongBody: 'Beberapa catatan salah mencetak $\\frac{1}{2}MR^2 + \\frac{1}{12}ML^2$ untuk silinder pejal diputar melintang.',
        wrongLatex: 'I = \\tfrac{1}{2}MR^2 + \\tfrac{1}{12}ML^2 \\;\\text{(Itu kulit tipis!)}',
        rightLabel: 'Rumus Eksak Silinder Pejal Melintang',
        rightBody: 'Karena massa terdistribusi dari $0$ sampai $R$, suku radialnya adalah $\\frac{1}{4}MR^2$ (seperti cakram terhadap diameter).',
        rightLatex: 'I_{\\text{pejal, melintang}} = \\tfrac{1}{4}MR^2 + \\tfrac{1}{12}ML^2',
      },
    ],
    workedMicroExample: {
      prompt:
        'Batang tipis homogen $M = 3\\text{ kg}, L = 2\\text{ m}$ diputar pada poros berjarak $l = 0{,}5\\text{ m}$ dari COM dengan $\\omega = 4\\text{ rad/s}$. Hitung $I$ dan $K$!',
      solution:
        '$I_{\\text{com}} = \\frac{1}{12}(3)(2^2) = 1{,}0\\text{ kg}\\cdot\\text{m}^2 \\implies I = 1{,}0 + (0{,}5)^2(3) = 1{,}75\\text{ kg}\\cdot\\text{m}^2$. Energi kinetik rotasi: $K = \\frac{1}{2}(1{,}75)(4^2) = 14\\text{ J}$.',
    },
  },

  // =========================================================================
  // MODUL 07 — GERAK ROTASI (PART II)
  // =========================================================================
  {
    id: 'mod-03-rotasi-2',
    number: '07',
    weekNumber: '07',
    shortTitle: 'Menggelinding & Statik',
    chapterCode: 'FI-1101 · MINGGU 07',
    title: 'Gerak Rotasi Part II — Menggelinding Murni & Kesetimbangan Statik',
    subtitle: 'Dinamika Rotasi Στ = Iα, Syarat Tanpa Slip μ_s,min & Kesetimbangan Benda Tegar',
    category: 'Dinamika Rotasi II',
    examWeight: '20–25% Bobot (Sangat Tinggi)',
    estimatedMinutes: 35,
    phenomena: [
      'Pure Rolling = Rotasi + Translasi',
      'Poros Sesaat P (v_top = 2v_com)',
      'Silinder di Bidang Miring (Soal 1 UAS)',
      'Ambang Slip μ_s,min = c/(1+c) tan θ',
      'Batang Tak Homogen (Soal 2 UAS)',
      'Aturan Titik Acuan COM',
    ],
    overview:
      'Topik berbobot tertinggi di Ujian 2 FI-1101! Memadukan dinamika rotasi (Στ = Iα), gerak menggelinding tanpa slip (di mana titik kontak P diam sesaat sehingga gesekan statis f_s mengarah ke atas bidang dan tidak menghilangkan energi mekanik), serta kesetimbangan statik benda tegar.',
    visualLabTitle: 'Simulator Menggelinding Tanpa Slip & Detektor Ambang Slip (μ_s,min)',
    visualLabSubtitle:
      'Ubah sudut bidang miring θ, pilih bentuk benda (Silinder Pejal, Bola Pejal, Cincin), dan geser kekasaran permukaan μ_s untuk melihat FBD real-time, status slip, dan pembagian energi translasi vs rotasi.',
    visualLabInsight:
      'Gaya gesek statis f_s menunjuk KE ATAS bidang miring — bukan untuk menghambat semata, melainkan untuk memberi torsi searah gerak! Untuk silinder pejal (c = 1/2), tanpa slip menuntut μ_s ≥ ⅓ tan θ.',
    coreConcepts: [
      {
        heading: 'Dinamika Rotasi, Momentum Sudut & Syarat Titik Acuan',
        body: 'Untuk benda tegar tak terdeformasi berlaku $\\sum\\vec{\\tau} = \\frac{d\\vec{L}}{dt} = I\\vec{\\alpha}$ dengan $L_z = I\\omega$. **Aturan wajib:** bila pusat massa dipercepat, titik acuan torsi dan momentum sudut **harus di pusat massa** (atau poros sesaat yang tepat).',
        formula:
          '\\sum\\vec{\\tau} = \\frac{d\\vec{L}}{dt} = I\\vec{\\alpha}, \\qquad L_z = I\\omega, \\qquad I_i\\vec{\\omega}_i = I_f\\vec{\\omega}_f',
      },
      {
        heading: 'Menggelinding Murni (Tanpa Slip) di Bidang Miring',
        body: 'Menggelinding tanpa slip = *Rotasi terhadap $O$ + Translasi $O$* = *Rotasi murni sesaat terhadap titik kontak $P$* ($v_P = 0, v_O = v_{\\text{com}}, v_{\\text{top}} = 2v_{\\text{com}}$). Gesekan statis $f_s$ **tidak mendisipasi energi**, sehingga Kekekalan EM berlaku:',
        formula:
          'a_{\\text{com}} = \\frac{g\\sin\\theta}{1 + c}, \\qquad \\mu_{s,\\min} = \\frac{c}{1 + c}\\tan\\theta, \\qquad Mgh = \\frac{1}{2}Mv_{\\text{com}}^2(1 + c) \\quad \\left(c = \\frac{I_{\\text{com}}}{MR^2}\\right)',
      },
      {
        heading: 'Kesetimbangan Statik Benda Tegar Planar',
        body: 'Benda tegar diam sempurna bila resultan gaya translasi dan resultan torsi terhadap **sembarang titik poros $O$** bernilai nol. Pilih poros $O$ tepat di titik kerja gaya tak diketahui terbanyak agar torsinya nol!',
        formula:
          '\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum \\tau_O = 0',
      },
    ],
    formulaDissections: [
      {
        id: 'm07-f1',
        title: 'Syarat Koefisien Gesek Minimum Tanpa Slip',
        latex: '\\mu_{s,\\min} = \\frac{c}{1 + c}\\tan\\theta \\quad \\xrightarrow{\\text{Silinder } c=1/2} \\quad \\mu_{s,\\min} = \\frac{1}{3}\\tan\\theta',
        boundaryCondition: 'HANYA berlaku jika menggelinding tanpa slip (a = αR dan f_s ≤ μ_s N). Jika μ_s < μ_s,min, benda slip!',
        boundaryTone: 'amber',
        derivationFlow: ['Mg sin θ − f_s = Ma', 'f_s R = (cMR²)(a/R) ⇒ f_s = cMa', 'Syarat f_s ≤ μ_s Mg cos θ'],
        parts: [
          { symbol: 'c = I_{\\text{com}}/MR^2', meaning: 'Faktor bentuk inersia (Bola 2/5, Silinder 1/2, Cincin 1)', unit: 'tak berdimensi', accent: 'cyan' },
          { symbol: '\\tan\\theta', meaning: 'Kemiringan bidang miring (Soal 1 UAS: 3/4)', unit: 'tak berdimensi', accent: 'amber' },
          { symbol: '\\mu_{s,\\min}', meaning: 'Batas minimum gesek statis agar tidak selip', unit: 'tak berdimensi', accent: 'emerald' },
        ],
      },
      {
        id: 'm07-f2',
        title: 'Kekekalan Energi Mekanik Menggelinding Murni',
        latex: 'MgH = \\frac{1}{2}Mv_{\\text{com}}^2 + \\frac{1}{2}I_{\\text{com}}\\omega^2 = \\frac{1}{2}(1 + c)Mv_{\\text{com}}^2',
        boundaryCondition: 'Berlaku karena titik kontak P diam sesaat (v_P = 0) sehingga usaha gesekan statis f_s sama dengan nol!',
        boundaryTone: 'emerald',
        derivationFlow: ['K_tot = K_trans + K_rot', 'Substitusi ω = v_com / R', 'v_com = √(2gH / (1+c))'],
        parts: [
          { symbol: 'MgH', meaning: 'Energi potensial gravitasi awal di puncak', unit: 'J', accent: 'amber' },
          { symbol: '\\frac{1}{2}Mv_{\\text{com}}^2', meaning: 'Porsi energi kinetik translasi = 1/(1+c)', unit: 'J', accent: 'cyan' },
          { symbol: '\\frac{1}{2}I_{\\text{com}}\\omega^2', meaning: 'Porsi energi kinetik rotasi = c/(1+c)', unit: 'J', accent: 'indigo' },
        ],
      },
      {
        id: 'm07-f3',
        title: 'Kesetimbangan Statik & Strategi Pemilihan Poros O',
        latex: '\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum \\tau_O = \\sum (r_\\perp F) = 0',
        boundaryCondition: 'Poros O boleh dipilih di mana saja; pilih di ujung batang atau engsel agar gaya tak diketahui langsung tereliminasi.',
        boundaryTone: 'cyan',
        derivationFlow: ['Letakkan mg di COM (x ≠ L/2 jika tak homogen)', 'Pilih O di ujung kiri (τ_Tθ = 0)', 'Cari T_φ langsung dari Στ_O = 0'],
        parts: [
          { symbol: '\\sum F_x, \\sum F_y', meaning: 'Keseimbangan gaya horizontal & vertikal', unit: 'N', accent: 'emerald' },
          { symbol: '\\sum \\tau_O', meaning: 'Keseimbangan torsi (+CCW, −CW) terhadap poros O', unit: 'N·m', accent: 'rose' },
          { symbol: 'x_{\\text{com}}', meaning: 'Posisi pusat massa dari poros O', unit: 'm', accent: 'amber' },
        ],
      },
    ],
    keyFormulas: [
      { label: 'Dinamika Rotasi', latex: '\\vec{\\tau} = \\vec{r}\\times\\vec{F}, \\quad \\sum\\vec{\\tau} = I\\vec{\\alpha}' },
      { label: 'Syarat Tanpa Slip', latex: 'v_{\\text{com}} = r\\omega, \\; a_{\\text{com}} = r\\alpha, \\; v_{\\text{top}} = 2v_{\\text{com}}' },
      { label: 'Percepatan Bidang Miring', latex: 'a_{\\text{com}} = \\frac{g\\sin\\theta}{1+c}' },
      { label: 'Syarat Gesek Min.', latex: '\\mu_{s,\\min} = \\frac{c}{1+c}\\tan\\theta' },
      { label: 'Energi Menggelinding', latex: 'E_m = \\frac{1}{2}Mv_{\\text{com}}^2 + \\frac{1}{2}I_{\\text{com}}\\omega^2 + Mgh' },
      { label: 'Kesetimbangan Planar', latex: '\\sum F_x = 0, \\; \\sum F_y = 0, \\; \\sum\\tau_O = 0' },
    ],
    variables: [
      { symbol: '\\vec{\\tau}, \\vec{L}, L_z', meaning: 'Torsi & momentum sudut', unit: 'N·m, kg·m²/s' },
      { symbol: 'I_{\\text{com}}, I_P, c', meaning: 'Inersia di COM, di titik kontak P, & rasio I/MR²', unit: 'kg·m², —' },
      { symbol: '\\vec{f}_s, \\vec{f}_k', meaning: 'Gesekan statis (tanpa slip) vs kinetis (slip)', unit: 'N' },
    ],
    fbdCase: {
      title: 'FBD Ganda Klasik UAS: (1) Silinder Bidang Miring & (2) Batang Tak Homogen',
      subtitle: 'Dua konfigurasi paling sering muncul di Ujian 2 FI-1101 (40% total nilai!). Perhatikan arah f_s dan lokasi poros O.',
      coordinateNote: 'Bidang miring: +x sejajar bidang ke bawah, +y tegak lurus bidang ke atas, +CW searah gelinding. Batang gantung: poros O di ujung kiri.',
      vectorLegend: [
        { symbol: 'N (F_N)', label: 'Gaya normal tegak lurus bidang dari titik kontak P', colorHex: '#10b981' },
        { symbol: 'f_s', label: 'Gesekan statis KE ATAS bidang di titik kontak P', colorHex: '#06b6d4' },
        { symbol: 'Mg', label: 'Gaya berat vertikal ke bawah di COM (dipecah sin θ & cos θ)', colorHex: '#f43f5e' },
        { symbol: 'T_θ, T_φ', label: 'Tegangan tali ujung kiri & kanan (poros O hapus T_θ)', colorHex: '#6366f1' },
      ],
      secondaryNote: 'Pada batang tak homogen (Soal 2 UAS), COM berada di x ≠ L/2 — meletakkan poros O di ujung kiri langsung menghapus T_θ dari persamaan torsi!',
    },
    playbook: [
      'Menggelinding bidang miring: (1) Gambar FBD lengkap (f_s KE ATAS bidang di kontak P, Mg ke bawah, N tegak lurus) → (2) ΣF_x = Ma → (3) Στ_com = Iα → (4) Substitusi a = αR & syarat f_s ≤ μ_s N → (5) Cari v di dasar lewat Kekekalan EM.',
      'Kesetimbangan statik: (1) Letakkan mg tepat di posisi COM (x ≠ L/2 bila tak homogen!) → (2) ΣF_x = 0, ΣF_y = 0 → (3) Pilih poros O tepat di ujung yang memotong gaya tak diketahui terbanyak untuk Στ_O = 0.',
    ],
    examTraps: [
      'JANGAN asal substitusi $f_s = \\mu_s N$ untuk gerak menggelinding sembarang — persamaan batas itu hanya dipakai untuk mencari $\\mu_{s,\\min}$!',
      'Begitu benda tergelincir (slip), gesekan berubah menjadi $f_k$, syarat $v_{\\text{com}}=r\\omega$ & $a_{\\text{com}}=r\\alpha$ BATAL, dan energi mekanik tidak kekal.',
      'Jangan melakukan double-counting energi kinetik: $\\frac{1}{2}I_P\\omega^2$ sudah sama dengan $\\frac{1}{2}I_{\\text{com}}\\omega^2 + \\frac{1}{2}mv_{\\text{com}}^2$.',
      'Jaga konsistensi tanda: jika $+x$ mengarah turun bidang miring, maka arah rotasi searah jarum jam (CW) harus diambil positif agar $a_{\\text{com},x} = +r\\alpha$.',
    ],
    examTrapPairs: [
      {
        id: 't07-1',
        title: 'Memakai f_s = μ_s N Secara Membabi Buta',
        wrongLabel: 'Langsung Menulis f_s = μ_s Mg cos θ',
        wrongBody: 'Mengira gesekan statis selalu bernilai maksimum $\\mu_s N$ setiap kali benda menggelinding di bidang miring.',
        wrongLatex: 'f_s = \\mu_s N \\;\\text{(SALAH jika } \\mu_s > \\mu_{s,\\min}\\text{!)}',
        rightLabel: 'Cari f_s dari Dinamika, Batas μ_s N Hanya untuk Ambang',
        rightBody: 'Nilai aktual gesekan statis menyesuaikan percepatan: $f_s = \\frac{c}{1+c}Mg\\sin\\theta$. Baru bandingkan dengan $\\mu_s N$ untuk syarat tanpa slip.',
        rightLatex: 'f_s = c M a_{\\text{com}} \\le \\mu_s Mg\\cos\\theta',
      },
      {
        id: 't07-2',
        title: 'Mengabaikan Energi Rotasi di Dasar Bidang Miring',
        wrongLabel: 'Pakai Rumus Balok Licin v = √(2gH)',
        wrongBody: 'Menyamakan $MgH = \\frac{1}{2}Mv^2$ saja sehingga mendapat $v = \\sqrt{2gH}$ (terlalu cepat, melupakan rotasi!).',
        wrongLatex: 'v = \\sqrt{2gH} \\;\\text{(Itu meluncur tanpa berputar!)}',
        rightLabel: 'Bagi Energi ke Translasi + Rotasi',
        rightBody: 'Sebagian $MgH$ diubah menjadi $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$. Untuk silinder pejal ($c=1/2$): $v = \\sqrt{\\frac{4}{3}gH}$.',
        rightLatex: 'MgH = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2 \\implies v = \\sqrt{\\frac{2gH}{1+c}}',
      },
      {
        id: 't07-3',
        title: 'Meletakkan Berat Batang Tak Homogen di Tengah (L/2)',
        wrongLabel: 'Asumsi COM Selalu di x = L/2',
        wrongBody: 'Langsung menggambar $mg$ di tengah batang meski soal menyatakan batang **tak homogen** dengan COM di $x = 1{,}5\\text{ m}$.',
        wrongLatex: '\\tau_{mg} = -\\tfrac{L}{2}mg \\;\\text{(SALAH untuk tak homogen)}',
        rightLabel: 'Gunakan Posisi COM Eksplisit x dari Poros O',
        rightBody: 'Gaya berat bekerja tepat di koordinat pusat massa $x$, menghasilkan persamaan torsi $-x\\,mg + L T_\\varphi\\cos\\varphi = 0$.',
        rightLatex: '\\sum\\tau_O = -x\\,mg + L\\,T_\\varphi\\cos\\varphi = 0',
      },
    ],
    workedMicroExample: {
      prompt:
        'Bola pejal ($c = 2/5$) dan silinder pejal ($c = 1/2$) menggelinding tanpa slip dari puncak bidang miring sama tinggi. Mana yang lebih cepat dan berapa $\\mu_{s,\\min}$ masing-masing?',
      solution:
        'Karena $a = \\frac{g\\sin\\theta}{1+c}$, bola pejal ($a = \\frac{5}{7}g\\sin\\theta$, $\\mu_{s,\\min} = \\frac{2}{7}\\tan\\theta$) tiba lebih dulu dibanding silinder pejal ($a = \\frac{2}{3}g\\sin\\theta$, $\\mu_{s,\\min} = \\frac{1}{3}\\tan\\theta$).',
    },
  },

  // =========================================================================
  // MODUL 08 — ELASTISITAS & HUKUM HOOKE
  // =========================================================================
  {
    id: 'mod-04-elastisitas',
    number: '08',
    weekNumber: '08',
    shortTitle: 'Elastisitas & Modulus',
    chapterCode: 'FI-1101 · MINGGU 08',
    title: 'Elastisitas & Hukum Hooke — Kurva Stress–Strain & 3 Modulus',
    subtitle: 'Deformasi Elastis vs Plastis (Titik a–d), Modulus Young (E/Y), Geser (G) & Bulk (B)',
    category: 'Elastisitas',
    examWeight: '10% Bobot',
    estimatedMinutes: 20,
    phenomena: [
      'Kurva Stress–Strain (a, b, c, d)',
      'Gradien Linear = Modulus Young E',
      'Deformasi Tarik (Tensile)',
      'Deformasi Geser (Shear)',
      'Kompresi Hidrolik (Bulk)',
    ],
    overview:
      'Semua bahan padat nyata terdeformasi saat menerima tegangan (stress = gaya per luas). Di daerah linear elastis (a–b), regangan (strain) sebanding lurus dengan tegangan melalui Modulus Young (E/Y), Geser (G), atau Bulk (B). Melampaui Yield Point (c), bahan cacat permanen hingga patah di Ultimate Strength / Fracture (d).',
    visualLabTitle: 'Kurva Stress–Strain (σ–ε) Interaktif & Switcher 3 Modulus (E, G, B)',
    visualLabSubtitle:
      'Tarik slider Gaya (F) untuk meregangkan kawat logam sambil mengamati titik hidup meluncur sepanjang kurva σ–ε hingga patah, lalu bandingkan geometri deformasi Tarik, Geser, dan Bulk.',
    visualLabInsight:
      'Modulus Young E adalah KEMIRINGAN (gradien) bagian lurus a–b pada kurva σ–ε. Begitu titik melewati Yield Point (c), melepas gaya tidak lagi mengembalikan panjang kawat ke L₀!',
    coreConcepts: [
      {
        heading: 'Kurva Stress–Strain (a–b–c–d) & Hukum Hooke Linear',
        body: 'Pada kurva tegangan ($\\sigma = F/A$) vs regangan ($\\varepsilon = \\Delta L/L$): **$a\\text{–}b$** adalah daerah **linear elastis** (kembali ke bentuk semula), **$c$** adalah *Yield strength* (awal deformasi plastis permanen), dan **$d$** adalah *Ultimate strength / Fracture*. Di daerah linear (soal Ujian 2 memakai $Y$ untuk $E$):',
        formula: '\\sigma = E\\,\\varepsilon \\iff \\frac{F}{A} = E\\frac{\\Delta L}{L_0} \\iff \\Delta L = \\frac{F L_0}{A Y}, \\qquad A = \\pi r^2',
      },
      {
        heading: 'Tegangan Geser (Shear Modulus G) & Hidrolik (Bulk Modulus B)',
        body: 'Gaya tangensial sejajar luas penampang $A$ memiringkan balok dengan regangan geser $\\Delta x / L$, sedangkan tekanan fluida seragam $\\Delta p$ dari segala arah menyusutkan volume dengan regangan volume $\\Delta V / V$:',
        formula: '\\frac{F}{A} = G\\frac{\\Delta x}{L}, \\qquad p = B\\frac{\\Delta V}{V} \\;\\left(B = -\\frac{\\Delta p}{\\Delta V / V_0}\\right)',
      },
    ],
    formulaDissections: [
      {
        id: 'm08-f1',
        title: 'Hukum Hooke Tarik / Tekan (Modulus Young)',
        latex: '\\Delta L = \\frac{F L_0}{A E} = \\frac{F L_0}{\\pi r^2 Y}',
        boundaryCondition: 'HANYA berlaku di daerah linear elastis (titik a sampai b, sebelum Yield Point c)!',
        boundaryTone: 'emerald',
        derivationFlow: ['σ = F / A', 'ε = ΔL / L₀', 'E = σ / ε ⇒ ΔL = F L₀ / (A E)'],
        parts: [
          { symbol: 'F', meaning: 'Gaya tarik/tekan tegak lurus penampang', unit: 'N', accent: 'rose' },
          { symbol: 'L_0', meaning: 'Panjang mula-mula batang/kawat', unit: 'm', accent: 'indigo' },
          { symbol: 'A = \\pi r^2', meaning: 'Luas penampang (pakai jari-jari r, bukan diameter!)', unit: 'm²', accent: 'amber' },
          { symbol: 'E\\;(Y)', meaning: 'Modulus Young (gradien kurva σ–ε)', unit: 'N/m² (Pa)', accent: 'cyan' },
        ],
      },
      {
        id: 'm08-f2',
        title: 'Modulus Geser (Shear) & Modulus Bulk (Hidrolik)',
        latex: '\\frac{F_{\\parallel}}{A} = G\\frac{\\Delta x}{L}, \\qquad B = -\\frac{\\Delta P}{\\Delta V / V_0}',
        boundaryCondition: 'Geser: F sejajar bidang A (tinggi L tegak lurus F). Bulk: tanda minus agar B > 0 saat tekanan naik (ΔV < 0).',
        boundaryTone: 'amber',
        derivationFlow: ['Modulus = Tegangan / Regangan', 'Shear: sudut geser Δx/L', 'Bulk: kompresi seragam ΔV/V₀'],
        parts: [
          { symbol: 'G', meaning: 'Modulus Geser (kekakuan terhadap kemiringan)', unit: 'Pa', accent: 'indigo' },
          { symbol: '\\Delta x / L', meaning: 'Regangan geser (pergeseran puncak / tinggi)', unit: 'tak berdimensi', accent: 'cyan' },
          { symbol: 'B', meaning: 'Modulus Bulk (ketahanan kompresi volume)', unit: 'Pa', accent: 'emerald' },
          { symbol: '\\Delta P', meaning: 'Perubahan tekanan hidrostatik seragam', unit: 'Pa', accent: 'rose' },
        ],
      },
    ],
    keyFormulas: [
      { label: 'Tegangan & Regangan', latex: '\\sigma = \\frac{F}{A}, \\quad \\varepsilon = \\frac{\\Delta L}{L_0}' },
      { label: 'Modulus Young / Hooke', latex: '\\Delta L = \\frac{F L_0}{A E} = \\frac{F L_0}{\\pi r^2 Y}' },
      { label: 'Modulus Geser', latex: '\\frac{F}{A} = G\\frac{\\Delta x}{L}' },
      { label: 'Modulus Bulk', latex: 'p = B\\frac{\\Delta V}{V}' },
    ],
    variables: [
      { symbol: 'F/A\\;(\\sigma)', meaning: 'Tegangan (stress) tarik, tekan, atau geser', unit: 'N/m² (Pa)' },
      { symbol: '\\Delta L/L, \\Delta x/L, \\Delta V/V', meaning: 'Regangan linear, geser & volume', unit: 'tak berdimensi' },
      { symbol: 'E\\;(Y), G, B', meaning: 'Modulus Young, Geser & Bulk', unit: 'N/m² (Pa)' },
    ],
    fbdCase: {
      title: 'Skema Penampang Kawat Tarik & Perbandingan Arah Gaya 3 Deformasi',
      subtitle: 'Bedakan dengan tegas arah vektor gaya relatif terhadap bidang luas A agar tidak salah memilih modulus.',
      coordinateNote: 'Tarik/Tekan: F ⊥ bidang A; Geser: F ∥ bidang A; Bulk: P masuk tegak lurus dari seluruh permukaan.',
      vectorLegend: [
        { symbol: 'F⊥', label: 'Gaya normal penampang → Tensile (E/Y)', colorHex: '#06b6d4' },
        { symbol: 'F∥', label: 'Gaya tangensial permukaan → Shear (G)', colorHex: '#6366f1' },
        { symbol: 'P', label: 'Tekanan isotropik segala sisi → Bulk (B)', colorHex: '#10b981' },
        { symbol: 'A = πr²', label: 'Luas penampang efektif (hati-hati r vs d!)', colorHex: '#f59e0b' },
      ],
    },
    playbook: [
      'Identifikasi mode deformasi: tarik/tekan memanjang → E/Y; geser menyamping → G; tekanan segala arah → B.',
      'Konversi jari-jari kawat ke meter terlebih dahulu (1 mm = 10⁻³ m ⇒ r² dalam 10⁻⁶ m²) sebelum menghitung A = πr².',
      'Jika soal meminta jawaban "dalam π" (seperti Soal 2c Ujian 2), biarkan π di penyebut secara eksak tanpa dibulatkan ke 3,14.',
    ],
    examTraps: [
      'Tertukar jari-jari $r$ dengan diameter $d$ pada $A = \\pi r^2 = \\frac{1}{4}\\pi d^2$ (kesalahan faktor $4\\times$!).',
      'Lupa mengkuadratkan pangkat sepuluh: $(2\\times 10^{-3}\\text{ m})^2 = 4\\times 10^{-6}\\text{ m}^2$.',
      'Jangan samakan titik $b$ (batas linear elastis), $c$ (*yield strength*), dan $d$ (*ultimate strength / fracture*).',
    ],
    examTrapPairs: [
      {
        id: 't08-1',
        title: 'Tertukar Jari-Jari (r) dan Diameter (d) Kawat',
        wrongLabel: 'Memasukkan Diameter Langsung ke πr²',
        wrongBody: 'Soal memberi diameter $d = 4\\text{ mm}$, lalu langsung dihitung $A = \\pi(4\\times 10^{-3})^2$ — luas meleset $4\\times$!',
        wrongLatex: 'A = \\pi d^2 \\;\\text{(SALAH 4× terlalu besar!)}',
        rightLabel: 'Bagi Dua Dulu: r = d/2 ⇒ A = ¼πd²',
        rightBody: 'Selalu tulis $r = d/2$ secara eksplisit sebelum mengkuadratkan pangkat sepuluh.',
        rightLatex: 'A = \\pi r^2 = \\frac{1}{4}\\pi d^2, \\quad (2\\times 10^{-3})^2 = 4\\times 10^{-6}\\text{ m}^2',
      },
      {
        id: 't08-2',
        title: 'Memakai Hukum Hooke Setelah Melewati Yield Point',
        wrongLabel: 'Menganggap σ = Eε Berlaku Hingga Putus',
        wrongBody: 'Menghitung pertambahan panjang di daerah plastis ($c\\text{–}d$) dengan rumus linear $\\Delta L = FL_0/(AE)$.',
        wrongLatex: '\\sigma = E\\varepsilon \\text{ di daerah } c\\text{–}d \\;\\text{(SALAH)}',
        rightLabel: 'Hooke Hanya Berlaku di Zona Linear (a–b)',
        rightBody: 'Setelah batas elastis $b$ dan *yield strength* $c$, hubungan menjadi nonlinear dan deformasi bersifat permanen.',
        rightLatex: '\\text{Linear Elastis: } 0 \\le \\sigma \\le \\sigma_b \\;\\text{(kembali ke } L_0\\text{)}',
      },
      {
        id: 't08-3',
        title: 'Membulatkan π Saat Soal Meminta Bentuk Eksak',
        wrongLabel: 'Mengubah 1/(4π) Menjadi Desimal Acak',
        wrongBody: 'Pada Soal 2c Ujian 2 yang meminta "nyatakan $\\Delta l$ dalam $\\pi$", siswa membulatkan $3{,}14$ sehingga kehilangan ketepatan simbolik.',
        wrongLatex: '\\Delta l \\approx 0{,}000796\\text{ m (tanpa } \\pi\\text{)}',
        rightLabel: 'Pertahankan π Secara Eksak',
        rightBody: 'Coret faktor numerik $700 / (4 \\times 7 \\times 10^4) = 1/400$, lalu tinggalkan $\\pi$ utuh di penyebut.',
        rightLatex: '\\Delta l = \\frac{1}{4\\pi}\\times 10^{-2}\\text{ m}',
      },
    ],
    workedMicroExample: {
      prompt:
        'Kawat silinder berjari-jari $r = 2\\times 10^{-3}\\text{ m}$, $L_0 = 1\\text{ m}$, $Y = 7\\times 10^{10}\\text{ N/m}^2$ menahan beban $700\\text{ N}$. Hitung $\\Delta l$ dalam $\\pi$!',
      solution:
        '$\\Delta l = \\frac{700\\times 1}{\\pi(4\\times 10^{-6})(7\\times 10^{10})} = \\frac{1}{4\\pi}\\times 10^{-2}\\text{ m} \\approx 0{,}796\\text{ mm}$.',
    },
  },

  // =========================================================================
  // MODUL 09 — OSILASI (GERAK HARMONIK SEDERHANA)
  // =========================================================================
  {
    id: 'mod-05-osilasi',
    number: '09',
    weekNumber: '09',
    shortTitle: 'Osilasi (GHS)',
    chapterCode: 'FI-1101 · MINGGU 09',
    title: 'Osilasi (GHS) — Pegas, Bandul, Fase, Energi & Redaman',
    subtitle: 'PDB GHS, Hubungan Fase x–v–a, Partisi Energi, Bandul Fisis, Redaman & Resonansi',
    category: 'Osilasi (GHS)',
    examWeight: '20% Bobot',
    estimatedMinutes: 35,
    phenomena: [
      'Fase x(t), v(t), a(t)',
      'Tukar Energi E_k ↔ E_p',
      'Proyeksi UCM ke GHS',
      'Bandul Torsi & Bandul Fisis',
      '3 Rezim Redaman Dashpot',
      'Resonansi Osilasi Paksaan',
    ],
    overview:
      'Sistem dengan gaya/torsi pemulih linear berosilasi harmonik sederhana dengan solusi kosinus x(t) = x_m cos(ωt + φ₀). Frekuensi sudut ω hanya ditentukan sifat fisis sistem (k/m untuk pegas, g/L untuk bandul), bukan oleh amplitudo — sementara energi kinetik dan potensial terus bertukar menjaga E_total konstan.',
    visualLabTitle: 'Osilator Massa–Pegas Tersinkronisasi, Grafik Fase x–v–a & Bar Energi',
    visualLabSubtitle:
      'Ubah konstanta pegas k, massa m, dan amplitudo A untuk mengamati gerak pegas secara live bersama kurva simpangan x(t), kecepatan v(t), percepatan a(t), dan pertukaran energi E_k ↔ E_p.',
    visualLabInsight:
      'Lihat grafik secara langsung: saat simpangan x maksimum (ujung), v = 0 dan a maksimum berlawanan arah (fase 180°). Saat melewati x = 0, v maksimum (mendahului x sebesar π/2) dan seluruh energi menjadi E_k!',
    coreConcepts: [
      {
        heading: 'Kinematika & Partisi Energi GHS (Pegas)',
        body: 'Dari $\\vec{F}_P = -(k\\Delta x)\\hat{x}$ diperoleh persamaan diferensial GHS dengan solusi kosinus dan periode yang tak bergantung amplitudo:',
        formula:
          '\\frac{d^2x}{dt^2}+\\omega^2 x=0 \\implies x(t)=x_m\\cos(\\omega t+\\varphi_0), \\quad \\omega=\\sqrt{\\frac{k}{m}}, \\quad E = K+U_P = \\frac{1}{2}kx_m^2',
      },
      {
        heading: 'Bandul Torsi, Bandul Sederhana & Bandul Fisis',
        body: 'Bandul torsi ($\\tau = -\\kappa\\theta$) tidak perlu sudut kecil. Pada bandul fisis (aproksimasi $\\sin\\theta \\approx \\theta$), **$l$ adalah jarak poros ke COM** (bukan panjang total batang $l_r$!):',
        formula:
          'T_{\\text{torsi}} = 2\\pi\\sqrt{\\frac{I}{\\kappa}}, \\quad T_{\\text{fisis}} = 2\\pi\\sqrt{\\frac{I}{lmg}}, \\quad T_{\\text{sederhana}} = 2\\pi\\sqrt{\\frac{L}{g}}, \\quad T_{\\text{batang ujung}} = 2\\pi\\sqrt{\\frac{2l_r}{3g}}',
      },
      {
        heading: 'GHS Teredam (3 Rezim) & Osilasi Paksaan (Resonansi)',
        body: 'Dengan gaya redaman $\\vec{F}_D = -(bv)\\hat{x}$, ambang kritisnya adalah $b_c = 2\\sqrt{mk}$ (*underdamped* $b<b_c$, *critical* $b=b_c$, *overdamped* $b>b_c$). Pada osilasi paksaan $F_e(t)=F_{e,\\max}\\cos(\\omega_e t)$, daya rata-rata maksimum (resonansi) terjadi tepat saat $\\omega_e = \\sqrt{k/m}$:',
        formula:
          '\\omega_D = \\sqrt{\\frac{k}{m} - \\frac{b^2}{4m^2}}, \\qquad P_{e,\\text{avg}} = \\frac{\\omega_e^2 b F_{e,\\max}^2/(2m^2)}{(k/m-\\omega_e^2)^2 + (b\\omega_e/m)^2}',
      },
    ],
    formulaDissections: [
      {
        id: 'm09-f1',
        title: 'Persamaan Diferensial & Solusi Kinematika GHS',
        latex: '\\frac{d^2 x}{dt^2} + \\omega^2 x = 0 \\implies x(t) = A\\cos(\\omega t + \\varphi_0)',
        boundaryCondition: 'Berlaku untuk gaya pemulih linear F = −kx (atau sudut kecil sin θ ≈ θ pada bandul).',
        boundaryTone: 'emerald',
        derivationFlow: ['F = −kx = ma', 'd²x/dt² = −(k/m)x', 'Turunkan: v = −ωA sin, a = −ω²x'],
        parts: [
          { symbol: 'A\\;(x_m)', meaning: 'Amplitudo maksimum (tidak memengaruhi T atau ω!)', unit: 'm', accent: 'indigo' },
          { symbol: '\\omega', meaning: 'Frekuensi sudut alami (√(k/m) atau √(g/L))', unit: 'rad/s', accent: 'cyan' },
          { symbol: '\\varphi_0', meaning: 'Konstanta fase awal — dikunci oleh x(0) DAN tanda v(0)', unit: 'rad', accent: 'amber' },
          { symbol: '-\\omega^2 x', meaning: 'Percepatan selalu berlawanan tanda dengan simpangan', unit: 'm/s²', accent: 'rose' },
        ],
      },
      {
        id: 'm09-f2',
        title: 'Partisi Energi & Shortcut Rasio U = nK (Soal 4 UAS)',
        latex: 'E_{\\text{total}} = \\frac{1}{2}mv^2 + \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2 \\implies v = \\pm\\omega\\sqrt{A^2 - x^2}',
        boundaryCondition: 'Hanya kekal bila tanpa redaman (b = 0). Jika U = nK, langsung dapatkan v = v_max / √(n+1)!',
        boundaryTone: 'cyan',
        derivationFlow: ['E = K + U = ½kA² = ½mv_max²', 'Jika U = nK ⇒ E = (n+1)K', 'v = v_max / √(n+1)'],
        parts: [
          { symbol: 'E_{\\text{total}}', meaning: 'Energi mekanik konstan (sebanding kuadrat A)', unit: 'J', accent: 'emerald' },
          { symbol: 'K = \\frac{1}{2}mv^2', meaning: 'Energi kinetik (maksimum di x = 0)', unit: 'J', accent: 'cyan' },
          { symbol: 'U = \\frac{1}{2}kx^2', meaning: 'Energi potensial pegas (maksimum di x = ±A)', unit: 'J', accent: 'amber' },
        ],
      },
      {
        id: 'm09-f3',
        title: 'Bandul Fisis & Ambang Redaman Kritis',
        latex: 'T_{\\text{fisis}} = 2\\pi\\sqrt{\\frac{I}{lmg}}, \\qquad b_c = 2\\sqrt{mk}',
        boundaryCondition: 'Bandul fisis: syarat sudut kecil & l adalah jarak poros ke COM. Overdamping: akar memakai tanda minus!',
        boundaryTone: 'amber',
        derivationFlow: ['τ = −lmg sin θ ≈ −lmg θ = Iα', 'ω = √(lmg/I)', 'Redaman: b < b_c (under), b = b_c (kritis)'],
        parts: [
          { symbol: 'I', meaning: 'Momen inersia terhadap POROS gantung (bukan COM!)', unit: 'kg·m²', accent: 'indigo' },
          { symbol: 'l', meaning: 'Jarak poros ke pusat massa (batang ujung: l_r/2)', unit: 'm', accent: 'amber' },
          { symbol: 'b_c', meaning: 'Koefisien redaman kritis (batas tidak berosilasi)', unit: 'kg/s', accent: 'rose' },
        ],
      },
    ],
    keyFormulas: [
      { label: 'Solusi & Laju GHS', latex: 'x = x_m\\cos(\\omega t+\\varphi_0), \\; v_{\\max} = \\omega x_m' },
      { label: 'Energi & Laju(x)', latex: 'E = \\frac{1}{2}kx_m^2, \\; v = \\pm\\omega\\sqrt{x_m^2 - x^2}' },
      { label: 'Bandul Torsi', latex: 'T = 2\\pi\\sqrt{\\frac{I}{\\kappa}}' },
      { label: 'Bandul Fisis', latex: 'T = 2\\pi\\sqrt{\\frac{I}{lmg}} \\; (I = I_{\\text{com}}+l^2m)' },
      { label: 'Redaman Underdamped', latex: 'x(t) = x_0 e^{-\\frac{b}{2m}t}\\cos(\\omega_D t + \\phi)' },
      { label: 'Ambang Kritis & Resonansi', latex: 'b_c = 2\\sqrt{mk}, \\; \\omega_{e,\\text{res}} = \\sqrt{\\frac{k}{m}}' },
    ],
    variables: [
      { symbol: 'x_0\\;(A, x_m), \\varphi_0', meaning: 'Amplitudo & sudut fasa awal', unit: 'm, rad' },
      { symbol: '\\kappa, l, l_r', meaning: 'Konstanta torsi, jarak poros–COM & panjang batang', unit: 'N·m/rad, m' },
      { symbol: 'b, \\omega_D, \\omega_e', meaning: 'Koefisien redaman, ω teredam & ω paksaan', unit: 'kg/s, rad/s' },
    ],
    fbdCase: {
      title: 'Proyeksi Lingkaran UCM → GHS & FBD Bandul Fisis Batang Homogen',
      subtitle: 'GHS setara dengan bayangan titik gerak melingkar beraturan pada sumbu-x — cara paling cepat membaca fase awal φ₀!',
      coordinateNote: 'Di lingkaran UCM jari-jari A: x = A cos(ωt + φ₀), arah CCW. Pada kuadran atas (φ₀ = +π/2), proyeksi bergerak ke −x!',
      vectorLegend: [
        { symbol: 'F_p = −kx', label: 'Gaya pemulih selalu menunjuk ke titik setimbang x = 0', colorHex: '#f43f5e' },
        { symbol: 'v(0)', label: 'Arah kecepatan awal mengunci kuadran φ₀ (+π/2 vs −π/2)', colorHex: '#06b6d4' },
        { symbol: 'l = l_r/2', label: 'Jarak poros ujung ke COM pada bandul fisis batang', colorHex: '#f59e0b' },
        { symbol: 'mg sin θ', label: 'Komponen tangensial pemberi torsi pemulih bandul', colorHex: '#10b981' },
      ],
    },
    playbook: [
      'Cari ω = √(k/m) dan amplitudo x_m = v_max/ω terlebih dahulu.',
      'Tentukan φ0 dari DUA syarat awal sekaligus: x(0) = x_m cos φ0 DAN arah v(0) = −ωx_m sin φ0.',
      'Untuk waktu positif pertama kali mencapai simpangan tertentu, jika cabang sudut 0 memberi t < 0, geser ke cabang 2π!',
      'Shortcut rasio energi U = nK: E = (n+1)K = ½kx_m² ⇒ v = v_max / √(n+1) dan |x| = x_m √(n/(n+1)).',
    ],
    examTraps: [
      'Saat $x(0)=0$ dan $v(0)=-v_{\\max}$ (ke arah $-x$), $-\\sin\\varphi_0 = -1 \\implies \\varphi_0 = +\\frac{\\pi}{2}$ (bukan $-\\frac{\\pi}{2}$).',
      'Pada bandul fisis batang homogen di ujung, gunakan $l = l_r/2$ dan $I = \\frac{1}{3}ml_r^2$ sehingga $T = 2\\pi\\sqrt{\\frac{2l_r}{3g}}$.',
      'Catatan Errata Redaman: Pada rezim *overdamping* ($b > 2\\sqrt{mk}$), akar karakteristik yang benar memakai tanda **minus** $\\sqrt{\\frac{b^2}{4m^2} - \\frac{k}{m}}$ (bukan tanda `+`, yang membuat solusi divergen!).',
    ],
    examTrapPairs: [
      {
        id: 't09-1',
        title: 'Salah Tanda Fase Awal φ₀ Saat x(0) = 0 (Soal 4a UAS)',
        wrongLabel: 'Menulis φ₀ = −π/2 Saat v(0) Negatif',
        wrongBody: 'Karena $v(0)$ bertanda negatif, siswa mengira $\\varphi_0$ ikut negatif — padahal turunan kosinus adalah **minus** sinus!',
        wrongLatex: 'v(0) = -\\omega A\\sin(-\\tfrac{\\pi}{2}) = +v_{\\max} \\;\\text{(Arah terbalik!)}',
        rightLabel: 'Cek −sin φ₀: v(0) = −v_max ⇒ φ₀ = +π/2',
        rightBody: 'Substitusikan ke $v(0) = -\\omega x_m\\sin\\varphi_0 = -v_{\\max} \\implies \\sin\\varphi_0 = +1 \\implies \\varphi_0 = +\\frac{\\pi}{2}$.',
        rightLatex: 'x(t) = x_m\\cos\\!\\left(\\omega t + \\frac{\\pi}{2}\\right) \\implies v(0) = -v_{\\max}',
      },
      {
        id: 't09-2',
        title: 'Mengambil Waktu Negatif Saat Cari Waktu Pertama (Soal 4b UAS)',
        wrongLabel: 'Memilih Cabang cos(θ) = 1 di θ = 0',
        wrongBody: 'Menulis $10t + \\frac{\\pi}{2} = 0 \\implies t = -\\frac{\\pi}{20}\\text{ s}$ (waktu negatif tidak fisis setelah $t=0$!).',
        wrongLatex: '10t + \\tfrac{\\pi}{2} = 0 \\implies t < 0 \\;\\text{(SALAH)}',
        rightLabel: 'Geser ke Cabang Positif Pertama (2π)',
        rightBody: 'Karena fase awal sudah $\\pi/2 > 0$, puncak $\\cos(\\dots)=+1$ pertama untuk $t > 0$ terjadi di $2\\pi$.',
        rightLatex: '10t + \\frac{\\pi}{2} = 2\\pi \\implies t = \\frac{3\\pi}{20}\\text{ s}',
      },
      {
        id: 't09-3',
        title: 'Errata Overdamping & Jarak l Bandul Fisis',
        wrongLabel: 'Memakai l = l_r & Tanda (+) di Akar Overdamping',
        wrongBody: 'Memasukkan panjang penuh $l_r$ ke rumus bandul fisis atau memakai $+\\frac{k}{m}$ di akar *overdamped* (membuat $x(t) \\to \\infty$!).',
        wrongLatex: 'T = 2\\pi\\sqrt{I/(l_r mg)}, \\; \\sqrt{\\tfrac{b^2}{4m^2}+\\tfrac{k}{m}} \\;\\text{(SALAH)}',
        rightLabel: 'Jarak Poros–COM l = l_r/2 & Tanda (−) Overdamping',
        rightBody: 'Untuk batang diputar di ujung, $l = l_r/2$ dan $I = \\frac{1}{3}ml_r^2$. Untuk *overdamping* ($b>2\\sqrt{mk}$), akar wajib bertanda minus.',
        rightLatex: 'T = 2\\pi\\sqrt{\\frac{2l_r}{3g}}, \\qquad \\sqrt{\\frac{b^2}{4m^2} - \\frac{k}{m}}',
      },
    ],
    workedMicroExample: {
      prompt:
        'Pada GHS dengan $v_{\\max} = 1\\text{ m/s}$, berapakah kelajuan benda saat energi potensial $U = 8K$?',
      solution:
        'Karena $E = U + K = 9K \\implies K = \\frac{1}{9}E$, maka $v = \\frac{v_{\\max}}{\\sqrt{9}} = \\frac{1}{3}\\text{ m/s} \\approx 0{,}33\\text{ m/s}$.',
    },
  },

  // =========================================================================
  // MODUL 10 — GELOMBANG MEKANIK
  // =========================================================================
  {
    id: 'mod-06-gelombang',
    number: '10',
    weekNumber: '10',
    shortTitle: 'Gelombang Mekanik',
    chapterCode: 'FI-1101 · MINGGU 10',
    title: 'Gelombang Mekanik — Berjalan, Stasioner, Fasor & Bunyi',
    subtitle: 'PDE Gelombang, Energi Tali, Superposisi & Simpul/Perut, Intensitas Bunyi & Doppler',
    category: 'Gelombang Mekanik',
    examWeight: '20% Bobot',
    estimatedMinutes: 35,
    phenomena: [
      'Partikel Vertikal vs Puncak Horizontal',
      'PE & KE Maksimum di y = 0',
      'Superposisi & Metode Fasor',
      'Simpul (Node) & Perut (Antinode)',
      'Gelombang Tekanan Bunyi Δp',
      'Efek Doppler (P/S)',
    ],
    overview:
      'Gelombang mekanik merambatkan energi tanpa memindahkan partikel medium secara neto: partikel tali hanya berosilasi naik-turun saat puncak melesat horizontal dengan laju v = √(F_T/μ). Superposisi dua gelombang berlawanan arah membentuk gelombang stasioner dengan posisi Simpul (Node) dan Perut (Antinode) yang tetap.',
    visualLabTitle: 'Synthesizer Gelombang Berjalan vs. Gelombang Stasioner (Simpul & Perut)',
    visualLabSubtitle:
      'Kendalikan amplitudo A, panjang gelombang λ, frekuensi f, dan arah rambat (kx − ωt vs kx + ωt), lalu beralih ke mode Stasioner untuk melihat Simpul, Perut, dan harmonik n = 1, 2, 3.',
    visualLabInsight:
      'Pada mode Berjalan, amati manik biru yang hanya bergerak VERTIKAL sementara puncak kuning melaju HORIZONTAL! Pada mode Stasioner, jarak antar-Simpul (atau antar-Perut) selalu tepat λ/2.',
    coreConcepts: [
      {
        heading: 'PDE Gelombang Tali, Laju Rambat & Daya Rata-Rata',
        body: 'Pada gelombang berjalan $y(x,t) = A\\sin(kx \\mp \\omega t + \\phi)$ (atau basis kosinus di slide kuliah), tanda `(-)` merambat ke $+x$ dan `(+)` ke $-x$. Berbeda dari pegas GHS, pada tali berjalan **energi kinetik DAN energi potensial elastis sama-sama maksimum di $y = 0$**:',
        formula:
          '\\frac{\\partial^2 y}{\\partial x^2} - \\frac{\\mu}{F_T}\\frac{\\partial^2 y}{\\partial t^2} = 0, \\quad v = \\frac{\\omega}{k} = \\lambda f = \\sqrt{\\frac{F_T}{\\mu}}, \\quad P_{\\text{avg}} = \\frac{1}{2}\\mu v(\\omega y_m)^2',
      },
      {
        heading: 'Superposisi, Fasor & Gelombang Stasioner (Harmonik Tali)',
        body: 'Superposisi dua gelombang berlawanan arah menghasilkan faktor ruang $\\sin(kx)$ atau $\\cos(kx)$ dikali faktor waktu $\\cos(\\omega t)$. Cek langsung apakah $x=0$ menghasilkan Simpul ($\\sin 0 = 0$) atau Perut ($\\cos 0 = 1$)!',
        formula:
          'y(x,t) = 2A\\sin(kx)\\cos(\\omega t) \\;\\text{atau}\\; 2A\\cos(kx)\\cos(\\omega t), \\qquad f_n = n\\frac{v}{2L}\\;(n=1,2,3,\\dots)',
      },
      {
        heading: 'Gelombang Bunyi, Intensitas & Efek Doppler',
        body: 'Gelombang tekanan $\\Delta p$ berbeda fase $90^\\circ$ terhadap simpangan longitudinal $s(x,t)$. Pada Efek Doppler ($P$ = Pengamat, $S$ = Sumber), pilih tanda agar gerak **saling mendekat** menaikkan $f_P$:',
        formula:
          'v = \\sqrt{\\frac{B}{\\rho}}, \\quad \\Delta p_m = v\\rho s_m\\omega, \\quad I = \\frac{P_S}{4\\pi r^2}, \\quad \\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right), \\quad f_P = f_s\\frac{v\\pm v_P}{v\\mp v_S}',
      },
    ],
    formulaDissections: [
      {
        id: 'm10-f1',
        title: 'Persamaan Gelombang Berjalan & Tanda Arah Rambat',
        latex: 'y(x,t) = A\\sin(kx \\mp \\omega t + \\phi), \\qquad v = \\frac{\\omega}{k} = \\lambda f = \\sqrt{\\frac{F_T}{\\mu}}',
        boundaryCondition: 'Tanda (−ωt) = merambat ke kanan (+x); tanda (+ωt) = merambat ke kiri (−x). Laju v ditentukan medium!',
        boundaryTone: 'cyan',
        derivationFlow: ['k = 2π/λ, ω = 2πf', 'Fase konstan: kx − ωt = C', 'dx/dt = +ω/k = +v'],
        parts: [
          { symbol: 'A\\;(y_m)', meaning: 'Amplitudo osilasi transversal partikel', unit: 'm', accent: 'indigo' },
          { symbol: 'k = 2\\pi/\\lambda', meaning: 'Bilangan gelombang sudut', unit: 'rad/m', accent: 'cyan' },
          { symbol: '\\omega = 2\\pi f', meaning: 'Frekuensi sudut osilasi', unit: 'rad/s', accent: 'amber' },
          { symbol: 'F_T, \\mu', meaning: 'Tegangan tali & massa per satuan panjang', unit: 'N, kg/m', accent: 'emerald' },
        ],
      },
      {
        id: 'm10-f2',
        title: 'Gelombang Stasioner & Posisi Simpul / Perut (Soal 5 UAS)',
        latex: 'y_{\\text{tot}}(x,t) = \\underbrace{2A\\sin(kx)}_{A_{\\text{lokal}}(x)}\\cos(\\omega t), \\qquad f_n = n\\frac{v}{2L}',
        boundaryCondition: 'Simpul saat faktor ruang = 0; Perut saat |faktor ruang| = 1. Jangan hafal x = 0 tanpa cek sin vs cos!',
        boundaryTone: 'amber',
        derivationFlow: ['sin(kx+ωt) + sin(kx−ωt)', 'Identitas 2 sin a cos b', 'Amplitudo ruang × osilasi waktu'],
        parts: [
          { symbol: '2A\\sin(kx)', meaning: 'Amplitudo lokal bergantung posisi x (maks 2A di perut)', unit: 'm', accent: 'emerald' },
          { symbol: '\\cos(\\omega t)', meaning: 'Semua titik berosilasi serempak (nol bersamaan saat cos = 0)', unit: 'tak berdimensi', accent: 'cyan' },
          { symbol: 'n = 1, 2, 3, \\dots', meaning: 'Orde harmonik = jumlah perut (loop) pada tali ujung terikat', unit: 'bilangan bulat', accent: 'indigo' },
        ],
      },
      {
        id: 'm10-f3',
        title: 'Gelombang Bunyi & Efek Doppler Umum',
        latex: 'v_{\\text{bunyi}} = \\sqrt{\\frac{B}{\\rho}}, \\qquad f_P = f_s\\frac{v \\pm v_P}{v \\mp v_S}',
        boundaryCondition: 'Aturan tanda cepat: MENDEKAT ⇒ frekuensi NAIK (+v_P di atas, −v_S di bawah); MENJAUH ⇒ frekuensi TURUN.',
        boundaryTone: 'emerald',
        derivationFlow: ['S mendekat ⇒ λ memendek', 'P mendekat ⇒ laju relatif v+v_P', 'Gabungkan rasio f_P / f_s'],
        parts: [
          { symbol: 'f_P, f_s', meaning: 'Frekuensi didengar pengamat (P) & sumber (S)', unit: 'Hz', accent: 'cyan' },
          { symbol: 'v', meaning: 'Cepat rambat bunyi di medium (udara ~340 m/s)', unit: 'm/s', accent: 'indigo' },
          { symbol: 'v_P, v_S', meaning: 'Kelajuan pengamat & sumber terhadap medium', unit: 'm/s', accent: 'rose' },
        ],
      },
    ],
    keyFormulas: [
      { label: 'Gelombang Berjalan', latex: 'y(x,t) = y_m\\cos(kx \\mp \\omega t + \\phi)' },
      { label: 'Laju Tali & Bunyi', latex: 'v_{\\text{tali}} = \\sqrt{\\frac{F_T}{\\mu}}, \\; v_{\\text{bunyi}} = \\sqrt{\\frac{B}{\\rho}}' },
      { label: 'Daya Gelombang Tali', latex: 'P_{\\text{avg}} = \\frac{1}{2}\\mu v(\\omega y_m)^2' },
      { label: 'Harmonik Tali Terikat', latex: 'f_n = n\\frac{v}{2L}, \\; \\lambda_n = \\frac{2L}{n}' },
      { label: 'Amplitudo Tekanan Bunyi', latex: '\\Delta p_m = v\\rho s_m\\omega' },
      { label: 'Efek Doppler', latex: 'f_P = f_s\\frac{v \\pm v_P}{v \\mp v_S}' },
    ],
    variables: [
      { symbol: 'y_m\\;(A), s_m, \\Delta p_m', meaning: 'Amplitudo transversal, longitudinal & tekanan', unit: 'm, m, Pa' },
      { symbol: 'F_T, \\mu, B, \\rho', meaning: 'Tegangan tali, rapat massa linear, bulk & massa jenis', unit: 'N, kg/m, Pa, kg/m³' },
      { symbol: 'I, \\beta, f_P, f_s', meaning: 'Intensitas, taraf intensitas & frekuensi Doppler', unit: 'W/m², dB, Hz' },
    ],
    fbdCase: {
      title: 'Geometri Simpul–Perut Gelombang Stasioner & Kompresi Muka Gelombang Doppler',
      subtitle: 'Peta jarak kuarter panjang gelombang (λ/4) untuk menentukan posisi antinode dan efek pemadatan λ pada Doppler.',
      coordinateNote: 'Jarak Simpul–Perut berdekatan = λ/4; jarak antar-Simpul (atau antar-Perut) = λ/2.',
      vectorLegend: [
        { symbol: 'N (Simpul)', label: 'Amplitudo lokal selalu 0 (titik diam)', colorHex: '#f43f5e' },
        { symbol: 'A (Perut)', label: 'Amplitudo lokal maks 2y_m (osilasi terbesar)', colorHex: '#10b981' },
        { symbol: 'λ/4', label: 'Jarak terpendek antara Simpul & Perut', colorHex: '#06b6d4' },
        { symbol: 'v_S →', label: 'Sumber bergerak memadatkan λ di depan (f naik)', colorHex: '#f59e0b' },
      ],
    },
    playbook: [
      'Superposisi gelombang berdiri: cocokkan y1 + y2 dengan identitas trigonometri (sin a + sin b atau cos a + cos b), pisahkan faktor ruang A(x) dan faktor waktu cos(ωt).',
      'Cari posisi antinode dari |sin(kx)| = 1 atau |cos(kx)| = 1 langsung dari persamaan hasil superposisi (jangan menghafal x = 0 secara buta!).',
      'Sketsa kurva y(x, t0): evaluasi cos(ωt0) dulu (bisa +1, −1, atau 0 ⇒ garis datar!), tentukan λ = 2π/k, lalu gambar minimal 1 panjang gelombang penuh.',
    ],
    examTraps: [
      'Beda fungsi $\\cos(kx)$ vs $\\sin(kx)$: penjumlahan kosinus menempatkan **antinode** di $x=0$ ($x=n\\lambda/2$), sedangkan penjumlahan sinus menempatkan **node** di $x=0$ dan antinode di $x=(2n+1)\\lambda/4$!',
      'Energi potensial tali berjalan MAKSIMUM di $y=0$ (kemiringan paling curam) dan NOL di puncak $y=\\pm y_m$ — berkebalikan dari pegas GHS!',
      'Efek Doppler: mendekat selalu menaikkan frekuensi ($+v_P$ di pembilang, $-v_S$ di penyebut); menjauh selalu menurunkannya.',
      'Beda lintasan $\\Delta L$ adalah selisih jarak skalar $|r_2 - r_1|$, bukan panjang vektor selisih $|\\vec{r}_2 - \\vec{r}_1|$.',
    ],
    examTrapPairs: [
      {
        id: 't10-1',
        title: 'Menghafal Posisi Antinode Tanpa Cek sin(kx) vs cos(kx)',
        wrongLabel: 'Selalu Memakai x = nλ/2 untuk Antinode',
        wrongBody: 'Pada Soal 5 UAS ($y = 6\\sin(\\frac{\\pi}{2}x)\\cos(50\\pi t)$), siswa menebak antinode di $x = 0, 2, 4\\text{ m}$ — padahal itu SIMPUL!',
        wrongLatex: '\\sin(\\tfrac{\\pi}{2} \\cdot 2) = \\sin\\pi = 0 \\;\\text{(Itu Node!)}',
        rightLabel: 'Evaluasi |faktor ruang| = 1 Langsung',
        rightBody: 'Untuk $\\sin(\\frac{\\pi}{2}x) = \\pm 1$, argumen harus kelipatan ganjil $\\frac{\\pi}{2}$, sehingga antinode berada di $x = 1, 3, 5\\text{ m}$.',
        rightLatex: '\\frac{\\pi}{2}x = (2n+1)\\frac{\\pi}{2} \\implies x = 1, 3, 5\\text{ m}',
      },
      {
        id: 't10-2',
        title: 'Salah Menebak Energi Potensial Tali Berjalan',
        wrongLabel: 'Mengira PE Tali Maksimum di Puncak (y = ±A)',
        wrongBody: 'Menyamakan tali berjalan dengan pegas GHS sehingga mengira $U$ maksimum di puncak dan $K$ maksimum di $y=0$.',
        wrongLatex: 'U_{\\text{tali}} \\text{ maks di } y = A \\;\\text{(SALAH!)}',
        rightLabel: 'Pada Tali Berjalan, K dan U Sama-Sama Maks di y = 0',
        rightBody: 'Di puncak, tali mendatar ($\\partial y/\\partial x = 0$) sehingga regangan nol ($U=0$); di $y=0$, kemiringan paling curam ($U$ & $K$ maks!).',
        rightLatex: 'dU \\propto \\left(\\frac{\\partial y}{\\partial x}\\right)^2 \\;\\text{maks saat } y = 0',
      },
      {
        id: 't10-3',
        title: 'Tertukar Tanda (+/−) Arah Rambat & Efek Doppler',
        wrongLabel: 'Mengira kx + ωt Merambat ke Kanan (+x)',
        wrongBody: 'Melihat tanda `+` di depan $\\omega t$ lalu menyimpulkan gelombang bergerak ke $+x$.',
        wrongLatex: 'y = A\\sin(kx + \\omega t) \\to +x \\;\\text{(TERBALIK!)}',
        rightLabel: 'Kunci Fase Konstan: kx + ωt = C ⇒ x = −(ω/k)t',
        rightBody: 'Saat $t$ bertambah, $x$ harus berkurang agar fase tetap — artinya `+ωt` merambat ke **kiri (−x)**, sedangkan `−ωt` ke **kanan (+x)**.',
        rightLatex: 'kx - \\omega t \\;(\\text{ke } +x), \\qquad kx + \\omega t \\;(\\text{ke } -x)',
      },
    ],
    workedMicroExample: {
      prompt:
        'Sirene $f_s = 660\\text{ Hz}$ mendekati pengamat diam dengan $v_S = 10\\text{ m/s}$ ($v = 340\\text{ m/s}$). Hitung frekuensi dengar $f_P$!',
      solution:
        'Sumber mendekat memperpendek panjang gelombang $\\lambda_P$ sehingga penyebut bertanda minus: $f_P = 660\\frac{340}{340 - 10} = 680\\text{ Hz}$.',
    },
  },

  // =========================================================================
  // MODUL 11 — MEKANIKA FLUIDA
  // =========================================================================
  {
    id: 'mod-07-fluida',
    number: '11',
    weekNumber: '11',
    shortTitle: 'Mekanika Fluida',
    chapterCode: 'FI-1101 · MINGGU 11',
    title: 'Mekanika Fluida — Hidrostatika, Archimedes, Pascal & Bernoulli',
    subtitle: 'Tekanan Hidrostatik, Pipa-U, Gaya Apung, Berat Semu, Kontinuitas, Bernoulli & Bendungan',
    category: 'Mekanika Fluida',
    examWeight: '20% Bobot',
    estimatedMinutes: 35,
    phenomena: [
      'Tekanan Absolut P₀ + ρgy',
      'Archimedes & Berat Semu (Soal 3 UAS)',
      'Pipa-U Minyak & Air',
      'Dongkrak Hidrolik Pascal',
      'Pipa Venturi / Bernoulli',
      'Bendungan (r_eff = D/3)',
    ],
    overview:
      'Fluida diam tidak menahan tegangan geser sehingga tekanan statis meningkat linear terhadap kedalaman y (P = P₀ + ρgy). Selisih tekanan atas-bawah melahirkan Gaya Apung Archimedes (F_B = ρ_f g V_celup), sementara pada fluida ideal mengalir penyempitan pipa mempercepat aliran (Kontinuitas) dan menurunkan tekanan (Bernoulli).',
    visualLabTitle: 'Tangki Imersi Hidrostatik & Neraca Pegas Archimedes (Soal 3 UAS)',
    visualLabSubtitle:
      'Turunkan silinder logam secara halus dari udara → setengah tercelup → tercelup penuh untuk melihat kenaikan muka air, panah tekanan hidrostatik, vektor W vs F_B, dan bacaan neraca pegas W′.',
    visualLabInsight:
      'Perhatikan perbedaan drastis antara tekanan gauge (ρgh = 500 Pa) dan tekanan absolut (P₀ + ρgh = 100.500 Pa)! Saat menghitung gaya tekan air pada alas silinder di wadah terbuka, P₀ = 10⁵ Pa TIDAK BOLEH dilupakan.',
    coreConcepts: [
      {
        heading: 'Tekanan Hidrostatik, Pipa-U & Hukum Pascal',
        body: 'Dengan sumbu $+y$ mengarah **ke bawah** dari permukaan bebas, $P(y) = P_0 + \\rho g y$. Tekanan pada kedalaman sama bernilai sama **hanya dalam satu fluida kontinu**. Pada Pipa-U terbuka berisi minyak ($\\rho_M$) dan air ($\\rho_A$) serta dongkrak Pascal:',
        formula:
          'P(y) = P_0 + \\rho g y, \\qquad \\rho_M h_M = \\rho_A h_A, \\qquad \\frac{F_1}{A_1} = \\frac{F_2}{A_2}',
      },
      {
        heading: 'Prinsip Archimedes, Berat Semu & Bendungan (Dam)',
        body: 'Gaya apung bergantung pada volume **tercelup** $V_{\\text{celup}}$. Pada bendungan lebar $W$ menahan air sedalam $D$, integrasi tekanan **gauge** $\\rho g y$ menghasilkan gaya horizontal $F_h$ dan lengan kerja efektif $r_{\\text{eff}} = \\frac{1}{3}D$ di atas dasar $O$:',
        formula:
          'F_B = \\rho_f g V_{\\text{celup}}, \\quad W\' = W - F_B, \\qquad F_h = \\frac{1}{2}\\rho g W D^2, \\quad \\tau_h = \\frac{1}{6}\\rho g W D^3, \\quad r_{\\text{eff}} = \\frac{1}{3}D',
      },
      {
        heading: 'Dinamika Fluida Ideal: Kontinuitas & Bernoulli',
        body: 'Untuk fluida ideal (tunak, inkompresibel, non-viskos, irrotasional) dengan sumbu $+y$ mengarah **ke atas** (elevasi), penyempitan pipa menaikkan laju aliran $v$ sekaligus menurunkan tekanan statis $P$:',
        formula:
          'A_1 v_1 = A_2 v_2, \\qquad P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g y_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g y_2',
      },
    ],
    formulaDissections: [
      {
        id: 'm11-f1',
        title: 'Tekanan Absolut Hidrostatik & Gaya pada Alas',
        latex: 'P(y) = P_0 + \\rho_f g y, \\qquad F_{\\text{alas}} = P(y)\\,A = (P_0 + \\rho_f g y)A',
        boundaryCondition: 'Sumbu +y mengarah KE BAWAH dari permukaan bebas! Pada wadah terbuka, P₀ = 1 atm ≈ 10⁵ Pa WAJIB ikut.',
        boundaryTone: 'amber',
        derivationFlow: ['Kesetimbangan elemen: dP/dy = ρg', 'Integrasi dari permukaan y = 0', 'Kalikan A untuk gaya tekan alas'],
        parts: [
          { symbol: 'P_0', meaning: 'Tekanan atmosfer di permukaan (10⁵ Pa)', unit: 'Pa', accent: 'rose' },
          { symbol: '\\rho_f', meaning: 'Massa jenis fluida (air = 1000 kg/m³)', unit: 'kg/m³', accent: 'cyan' },
          { symbol: 'y\\;(h)', meaning: 'Kedalaman vertikal di bawah permukaan bebas', unit: 'm', accent: 'amber' },
          { symbol: 'A', meaning: 'Luas permukaan bidang tekan (1 cm² = 10⁻⁴ m²)', unit: 'm²', accent: 'indigo' },
        ],
      },
      {
        id: 'm11-f2',
        title: 'Gaya Apung Archimedes & Berat Semu Neraca Pegas',
        latex: 'F_B = \\rho_f g V_{\\text{celup}}, \\qquad W\' = T = W - F_B = (\\rho_s V - \\rho_f V_{\\text{celup}})g',
        boundaryCondition: 'Gunakan massa jenis FLUIDA (ρ_f) dan volume yang TERCELUP saja (V_celup), bukan massa jenis benda!',
        boundaryTone: 'emerald',
        derivationFlow: ['Selisih tekanan alas & tutup silinder', 'F_B = (P_bawah − P_atas)A = ρ_f g h_celup A', 'ΣF_y = T + F_B − W = 0'],
        parts: [
          { symbol: 'F_B\\;(F_A)', meaning: 'Gaya apung ke atas oleh fluida', unit: 'N', accent: 'cyan' },
          { symbol: 'V_{\\text{celup}}', meaning: 'Volume bagian benda di bawah permukaan air', unit: 'm³', accent: 'indigo' },
          { symbol: 'W\'\\;(T)', meaning: 'Berat semu terbaca pada neraca pegas', unit: 'N', accent: 'emerald' },
        ],
      },
      {
        id: 'm11-f3',
        title: 'Persamaan Kontinuitas & Bernoulli (Aliran Ideal)',
        latex: 'A_1 v_1 = A_2 v_2, \\qquad P + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{konstan}',
        boundaryCondition: 'Hanya untuk fluida ideal (tunak, tak termampatkan, non-viskos, irrotasional) dengan +y mengarah KE ATAS!',
        boundaryTone: 'cyan',
        derivationFlow: ['Debit Q = A·v konstan', 'Pipa menyempit (A₂ < A₁) ⇒ v₂ > v₁', 'Energi tetap ⇒ P₂ turun!'],
        parts: [
          { symbol: 'A_1 v_1', meaning: 'Debit volume aliran fluida (Q)', unit: 'm³/s', accent: 'cyan' },
          { symbol: '\\frac{1}{2}\\rho v^2', meaning: 'Tekanan dinamik (energi kinetik per volume)', unit: 'Pa', accent: 'indigo' },
          { symbol: '\\rho g y', meaning: 'Potensial gravitasi per volume (+y ke ATAS)', unit: 'Pa', accent: 'amber' },
        ],
      },
    ],
    keyFormulas: [
      { label: 'Tekanan Absolut & Gauge', latex: 'P(y) = P_0 + \\rho g y, \\; P_{\\text{gauge}} = \\rho g y' },
      { label: 'Pipa-U Tak Tercampur', latex: '\\rho_1 h_1 = \\rho_2 h_2' },
      { label: 'Hukum Pascal', latex: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2}' },
      { label: 'Gaya Apung & Berat Semu', latex: 'F_B = \\rho_f g V_{\\text{celup}}, \\; W\' = W - F_B' },
      { label: 'Kontinuitas & Bernoulli', latex: 'A_1 v_1 = A_2 v_2, \\; P + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{konstan}' },
      { label: 'Bendungan (Dam)', latex: 'F_h = \\frac{1}{2}\\rho g W D^2, \\; r_{\\text{eff}} = \\frac{1}{3}D' },
    ],
    variables: [
      { symbol: '\\rho_f, \\rho_s, \\rho_M, \\rho_A', meaning: 'Massa jenis fluida, benda, minyak & air', unit: 'kg/m³' },
      { symbol: 'P_0, F_B, W\'', meaning: 'Tekanan atmosfer (10⁵ Pa), gaya apung & berat semu', unit: 'Pa, N' },
      { symbol: 'W, D, F_h, r_{\\text{eff}}', meaning: 'Lebar dam, kedalaman air, gaya & lengan efektif', unit: 'm, N, m' },
    ],
    fbdCase: {
      title: 'Tiga Konfigurasi Klasik Fluida: Pipa-U, Dongkrak Pascal & Pipa Venturi/Bernoulli',
      subtitle: 'Pahami garis referensi tekanan sama di Pipa-U, amplifikasi gaya Pascal, serta penurunan tekanan di leher pipa Venturi.',
      coordinateNote: 'Waspadai arah +y: Statika & Bendungan memakai +y ke BAWAH; Bernoulli memakai +y ke ATAS (elevasi).',
      vectorLegend: [
        { symbol: 'ρ₁h₁ = ρ₂h₂', label: 'Garis datum di batas bawah fluida atas (1 fluida kontinu!)', colorHex: '#06b6d4' },
        { symbol: 'F₂ = F₁(A₂/A₁)', label: 'Amplifikasi gaya Pascal (tekanan ΔP sama di semua titik)', colorHex: '#10b981' },
        { symbol: 'v₂ > v₁ ⇒ P₂ < P₁', label: 'Efek Venturi: pipa sempit → laju naik → kolom tekanan turun', colorHex: '#6366f1' },
        { symbol: 'r_eff = D/3', label: 'Titik kerja gaya total bendungan dari dasar O', colorHex: '#f59e0b' },
      ],
    },
    playbook: [
      'Konversi luas & volume ke SI sejak langkah pertama: 1 cm² = 10⁻⁴ m², 1 cm³ = 10⁻⁶ m³.',
      'Penimbangan benda tercelup: hitung W = ρ_s V g, lalu F_B = ρ_f V_celup g, lalu berat semu W′ = W − F_B.',
      'Gaya tekan fluida pada alas benda di wadah terbuka WAJIB memakai tekanan absolut: F = (P_0 + ρ_f g h)A.',
      'Aliran pipa Venturi: hitung v_2 dari Kontinuitas (A_1 v_1 = A_2 v_2) dulu, baru substitusikan ke Persamaan Bernoulli.',
    ],
    examTraps: [
      'JEBAKAN FATAL: Melupakan $P_0 = 10^5\\text{ Pa}$ pada gaya tekan alas silinder! $P_0 A = 100\\text{ N}$ jauh lebih besar dari $\\rho ghA = 0{,}5\\text{ N}$ (total $100{,}5\\text{ N}$).',
      'Perubahan arah sumbu $+y$: Statika & Bendungan memakai $+y$ **ke bawah** ($P = P_0 + \\rho gy$), sedangkan Bernoulli memakai $+y$ **ke atas** ($P + \\frac{1}{2}\\rho v^2 + \\rho gy = \\text{konstan}$).',
      'Paradoks Hidrostatik: tekanan pada kedalaman sama hanya sama dalam **satu fluida kontinu** ($P_H \\neq P_I$ antara raksa dan air).',
      'Lengan efektif bendungan $r_{\\text{eff}} = \\frac{1}{3}D$ diukur **ke atas dari dasar $O$** (bukan $\\frac{1}{3}D$ dari permukaan air!).',
    ],
    examTrapPairs: [
      {
        id: 't11-1',
        title: 'Melupakan Tekanan Atmosfer P₀ pada Gaya Alas (Soal 3b UAS)',
        wrongLabel: 'Hanya Memakai Tekanan Gauge ρghA',
        wrongBody: 'Menghitung gaya tekan air pada alas silinder setengah tercelup sebagai $F = \\rho gh A = 0{,}5\\text{ N}$ — meleset $200\\times$!',
        wrongLatex: 'F = \\rho g h A = 0{,}5\\text{ N} \\;\\text{(Lupa } P_0\\text{!)}',
        rightLabel: 'Gunakan Tekanan Absolut P = P₀ + ρgh',
        rightBody: 'Permukaan air terbuka menerima $P_0 = 10^5\\text{ Pa}$ yang diteruskan Pascal ke seluruh fluida hingga alas silinder.',
        rightLatex: 'F = (P_0 + \\rho g h)A = 100{,}5\\text{ N}',
      },
      {
        id: 't11-2',
        title: 'Mengira Pipa Sempit Bertekanan Lebih Tinggi',
        wrongLabel: 'Berpikir "Ruang Sempit = Fluida Terjepit = P Naik"',
        wrongBody: 'Intuisi sehari-hari sering menebak bagian pipa Venturi yang menyempit memiliki tekanan statis paling besar.',
        wrongLatex: 'A_2 < A_1 \\implies P_2 > P_1 \\;\\text{(TERBALIK!)}',
        rightLabel: 'Kontinuitas + Bernoulli: A Turun ⇒ v Naik ⇒ P Turun',
        rightBody: 'Agar fluida dipercepat masuk leher sempit ($v_2 > v_1$), tekanan di belakang ($P_1$) harus mendorong lebih besar dari $P_2$!',
        rightLatex: 'P_2 = P_1 - \\frac{1}{2}\\rho(v_2^2 - v_1^2) < P_1',
      },
      {
        id: 't11-3',
        title: 'Salah Ukur Lengan Bendungan & Garis Sama Tekanan',
        wrongLabel: 'Mengukur r_eff = D/3 dari Permukaan Air',
        wrongBody: 'Atau menyamakan tekanan di dua titik sama kedalaman yang dipisahkan oleh dua fluida berbeda ($\\rho_1 \\neq \\rho_2$).',
        wrongLatex: 'r_{\\text{eff}} = \\tfrac{1}{3}D \\text{ dari atas} \\;\\text{(SALAH)}',
        rightLabel: 'r_eff = D/3 dari Dasar O & 1 Fluida Kontinu',
        rightBody: 'Distribusi tekanan air berbentuk segitiga (paling besar di dasar), sehingga pusat tekan terletak di $\\frac{1}{3}D$ **di atas dasar $O$**.',
        rightLatex: 'r_{\\text{eff}} = \\frac{\\tau_h}{F_h} = \\frac{1}{3}D \\;\\text{(diukur ke atas dari dasar } O\\text{)}',
      },
    ],
    workedMicroExample: {
      prompt:
        'Bendungan lebar $W = 10\\text{ m}$ menahan air ($\\rho = 1000\\text{ kg/m}^3, g = 10\\text{ m/s}^2$) sedalam $D = 6\\text{ m}$. Hitung $F_h$ dan $r_{\\text{eff}}$!',
      solution:
        '$F_h = \\frac{1}{2}(1000)(10)(10)(6^2) = 1{,}8\\times 10^6\\text{ N} = 1{,}8\\text{ MN}$, dengan titik kerja efektif $r_{\\text{eff}} = \\frac{1}{3}(6) = 2\\text{ m}$ di atas dasar bendungan.',
    },
  },
];
