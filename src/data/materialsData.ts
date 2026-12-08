import type { ModuleItem } from '../types/physics';

export const materialsData: ModuleItem[] = [
  {
    id: 'mod-01-momentum',
    number: '01',
    chapterCode: 'FI-1101 · MINGGU 05',
    title: 'Pusat Massa, Momentum Linear, Impuls & Roket',
    subtitle: 'COM Diskrit/Kontinu, Kekekalan Momentum, Tumbukan 1D/2D & Sistem Massa Variabel',
    category: 'Momentum Linear',
    examWeight: '10–15% Bobot',
    estimatedMinutes: 25,
    phenomena: [
      'Cangkir Kopi Lintasan Parabola COM',
      'Model Kontinuum & Rapat Massa',
      'Impuls Pemukul Baseball',
      'Tumbukan Biliar 2D',
      'Roket Kimia vs Mesin Ion',
    ],
    overview:
      'Gerak translasi benda tegar yang berputar liar tetap diringkas oleh satu titik representatif: pusat massa (COM) yang mengikuti Hukum II Newton. Pada tumbukan dalam sistem terisolasi, momentum total dan kecepatan COM selalu kekal, sedangkan pada sistem massa berubah (roket) hukum dasar dP/dt menurunkan persamaan roket Tsiolkovsky.',
    coreConcepts: [
      {
        heading: 'Pusat Massa (COM) Diskrit & Kontinu',
        body: 'Untuk $N$ partikel dengan vektor satuan $(\\hat{x}, \\hat{y}, \\hat{z})$ berlaku $\\vec{r}_{\\text{com}} = \\frac{1}{M}\\sum_{i=1}^N m_i\\vec{r}_i$. Untuk benda padat kontinu ($\\rho = dm/dV$), bentuk integral volume hanya berlaku bila benda **homogen** ($\\rho = \\text{konstan}$):',
        formula:
          'x_{\\text{com}} = \\frac{1}{M}\\int_V x\\,dm \\;\\xrightarrow{\\rho = \\text{konstan}}\\; \\frac{1}{V}\\int x\\,dV, \\qquad \\sum\\vec{F} = \\frac{d\\vec{p}_{\\text{sys}}}{dt} = M\\vec{a}_{\\text{com}}',
      },
      {
        heading: 'Teorema Impuls–Momentum & Tumbukan 1D/2D',
        body: 'Impuls $\\vec{J}$ sama dengan luas di bawah kurva $F(t)$ terhadap waktu. Pada sistem terisolasi ($\\sum\\vec{F}=0$), $\\vec{p}_{\\text{sys}}$ dan $\\vec{v}_{\\text{com}}$ konstan. Untuk tumbukan lenting sempurna 1D berlaku pembalikan kecepatan relatif $(v_{1x,i}-v_{2x,i}) = (v_{2x,f}-v_{1x,f})$:',
        formula:
          '\\vec{J} = \\int_{t_i}^{t_f}\\vec{F}(t)\\,dt = F_{\\text{avg}}\\Delta t = \\Delta\\vec{p}, \\qquad v_{1x,f} = \\frac{m_1-m_2}{m_1+m_2}v_{1x,i} + \\frac{2m_2}{m_1+m_2}v_{2x,i}',
      },
      {
        heading: 'Sistem Massa Variabel (Persamaan Roket Tsiolkovsky)',
        body: 'Ketika massa berubah ($dm/dt < 0$), gunakan bentuk dasar $\\sum\\vec{F}=d\\vec{p}/dt$. Di ruang bebas gaya dengan laju gas buang $v_e$ konstan (roket kimia $\\sim 2500\\text{–}4500\\text{ m/s}$, mesin ion $\\sim 10^5\\text{ m/s}$):',
        formula:
          'm\\frac{dv}{dt} = -v_e\\frac{dm}{dt} \\implies \\Delta v = -v_e\\ln\\!\\left(\\frac{m}{m_0}\\right), \\qquad m(t) = m_0 e^{-\\Delta v/v_e}, \\quad m_p(t) = m_0 - m(t)',
      },
    ],
    keyFormulas: [
      { label: 'COM 3D', latex: '\\vec{r}_{\\text{com}} = \\frac{1}{M}\\sum_{i=1}^N m_i\\vec{r}_i' },
      { label: 'Impuls–Momentum', latex: '\\vec{J} = \\int \\vec{F}(t)\\,dt = \\Delta\\vec{p}' },
      {
        label: 'Tidak Lenting Total',
        latex: 'v_{x,f} = \\frac{m_1 v_{1x,i} + m_2 v_{2x,i}}{m_1 + m_2}',
      },
      {
        label: 'Lenting 1D (Target Diam)',
        latex: 'v_{1x,f}=\\frac{m_1-m_2}{m_1+m_2}v_{1x,i}, \\; v_{2x,f}=\\frac{2m_1}{m_1+m_2}v_{1x,i}',
      },
      {
        label: 'Tumbukan 2D (3 Pers, 7 Var)',
        latex: '0 = -m_1 v_{1,f}\\sin\\theta_1 + m_2 v_{2,f}\\sin\\theta_2',
      },
      { label: 'Roket Tsiolkovsky', latex: 'm(t) = m_0 e^{-\\Delta v/v_e}' },
    ],
    variables: [
      { symbol: '\\vec{r}_{\\text{com}}, \\vec{v}_{\\text{com}}', meaning: 'Posisi & kecepatan pusat massa', unit: 'm, m/s' },
      { symbol: '\\vec{p}_{\\text{sys}}, \\vec{J}', meaning: 'Momentum total sistem & impuls', unit: 'kg·m/s (N·s)' },
      { symbol: 'v_{1x,i}, v_{2x,i}', meaning: 'Kecepatan bertanda sepanjang sumbu-x', unit: 'm/s' },
      { symbol: 'm_0, m_p, v_e', meaning: 'Massa awal, propelan & laju gas buang', unit: 'kg, m/s' },
    ],
    playbook: [
      'Cek isolasi sistem: jika resultan gaya luar nol, kunci kekekalan momentum dan v_com = konstan.',
      'Tetapkan arah sumbu +x bertanda sejak awal (kecepatan ke kiri wajib diberi tanda minus!).',
      'Untuk tumbukan lenting 1D, kombinasikan kekekalan momentum dengan kecepatan relatif (v1x,i − v2x,i) = (v2x,f − v1x,f).',
      'Uji hasil dengan 3 limit fisis target diam: m1 = m2 (tukar laju), m1 ≪ m2 (memantul −v1), m1 ≫ m2 (target melesat 2v1).',
    ],
    examTraps: [
      'Momentum adalah VEKTOR: bola $+v$ menumbuk dinding lalu memantul $-v$ mengalami $|\\Delta p| = 2mv$, BUKAN nol!',
      'Jangan pakai $x_{\\text{com}} = \\frac{1}{V}\\int x\\,dV$ jika rapat massa $\\rho(x)$ tidak homogen.',
      'Pada tumbukan lenting 2D target diam, terdapat 3 persamaan ($p_x, p_y, K$) dan 7 variabel sehingga minimal 4 variabel harus diketahui.',
      'Pada persamaan roket, $\\ln(m/m_0) < 0$ karena $m < m_0$, sehingga tanda minus di depan $-v_e\\ln(m/m_0)$ menghasilkan $\\Delta v > 0$.',
    ],
    workedMicroExample: {
      prompt:
        'Balok $m_1 = 2\\text{ kg}$ ($v_{1x,i} = 6\\text{ m/s}$) menumbuk lenting sempurna balok diam $m_2 = 4\\text{ kg}$. Tentukan $v_{1x,f}$ dan $v_{2x,f}$!',
      solution:
        '$v_{1x,f} = \\frac{2-4}{2+4}(6) = -2\\text{ m/s}$ (memantul ke kiri) dan $v_{2x,f} = \\frac{2(2)}{2+4}(6) = +4\\text{ m/s}$. Cek kecepatan relatif: $4 - (-2) = 6 = 6 - 0$ (valid!).',
    },
  },
  {
    id: 'mod-02-rotasi-1',
    number: '02',
    chapterCode: 'FI-1101 · MINGGU 06',
    title: 'Gerak Rotasi Part I — Kinematika Sudut & Momen Inersia',
    subtitle: 'Besaran Sudut, Non-Komutatif Rotasi 3D, Vektor 3D & Teorema Sumbu Sejajar',
    category: 'Dinamika Rotasi I',
    examWeight: '15–20% Bobot',
    estimatedMinutes: 30,
    phenomena: [
      'Lintasan Konsentris Benda Tegar',
      'Kaidah Tangan Kanan',
      'Non-Komutatif Rotasi 3D (R1+R2 ≠ R2+R1)',
      'Dekomposisi Kartesius a_t + a_cp',
      'Tabel 6 Momen Inersia',
      'Teorema Sumbu Sejajar',
    ],
    overview:
      'Semua elemen massa benda tegar berbagi nilai sudut (θ, ω, α) yang identik, sementara besaran linearnya (s, v_t, a_t, a_cp) membesar sebanding jarak tegak lurus r dari sumbu putar. Hambatan benda terhadap percepatan sudut ditentukan oleh momen inersia I = ∫r² dm dan Teorema Sumbu Sejajar I = I_com + l²M.',
    coreConcepts: [
      {
        heading: 'Kinematika Sudut & Jembatan Skalar–Vektor 3D',
        body: 'Posisi sudut $\\theta = s/r$ **wajib dalam radian**. Percepatan total elemen adalah jumlah vektor percepatan tangensial dan sentripetal ($\\vec{a} = \\vec{a}_t + \\vec{a}_{\\text{cp}}$), dengan arah $\\vec{\\omega}, \\vec{\\alpha}$ mengikuti Kaidah Tangan Kanan ($\\text{CCW} \\Rightarrow +\\hat{z}$):',
        formula:
          '\\omega(t) = \\omega_0 + \\alpha t, \\quad \\theta(t) = \\theta_0 + \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\qquad \\vec{v}_t = \\vec{\\omega}\\times\\vec{r}, \\quad \\vec{a}_t = \\vec{\\alpha}\\times\\vec{r}, \\quad a_{\\text{cp}} = \\frac{v_t^2}{r} = r\\omega^2',
      },
      {
        heading: 'Energi Kinetik Rotasi, Momen Inersia & Teorema Sumbu Sejajar',
        body: 'Penjumlahan energi kinetik translasi tiap elemen $m_i$ dengan $v_{ti}=\\omega r_i$ mendefinisikan momen inersia $I$. Untuk poros sejajar berjarak $l$ dari pusat massa ($l^2 = l_x^2 + l_y^2$):',
        formula:
          'K = \\frac{1}{2}I\\omega^2, \\qquad I = \\sum_i m_i r_i^2 = \\int r^2\\,dm, \\qquad I = I_{\\text{com}} + l^2 M',
      },
    ],
    keyFormulas: [
      { label: 'Hubungan Linear–Sudut', latex: 's = r\\theta, \\; v_t = r\\omega, \\; a_t = r\\alpha, \\; a_{\\text{cp}} = r\\omega^2' },
      { label: 'Vektor 3D', latex: '\\vec{\\omega} = \\frac{1}{r^2}(\\vec{r}\\times\\vec{v}), \\; \\vec{\\alpha} = \\frac{1}{r^2}(\\vec{r}\\times\\vec{a})' },
      { label: 'Energi Kinetik Rotasi', latex: 'K = \\frac{1}{2}I\\omega^2' },
      { label: 'Momen Inersia Kontinu', latex: 'I = \\int r^2\\,dm' },
      { label: 'Teorema Sumbu Sejajar', latex: 'I = I_{\\text{com}} + l^2 M' },
    ],
    variables: [
      { symbol: '\\theta, \\omega, \\alpha', meaning: 'Posisi, kecepatan & percepatan sudut', unit: 'rad, rad/s, rad/s²' },
      { symbol: 'v_t, a_t, a_{\\text{cp}}', meaning: 'Laju tangensial, percepatan tangensial & sentripetal', unit: 'm/s, m/s²' },
      { symbol: 'I, I_{\\text{com}}, l', meaning: 'Momen inersia total, COM & jarak poros sejajar', unit: 'kg·m², m' },
    ],
    inertiaTable: [
      { shape: 'Silinder berongga tebal ($R_{\\text{in}}, R_{\\text{out}}$)', axis: 'Sumbu simetri pusat', formula: 'I = \\frac{1}{2}M(R_{\\text{in}}^2 + R_{\\text{out}}^2)' },
      { shape: 'Silinder pejal / Cakram pejal', axis: 'Sumbu simetri pusat', formula: 'I = \\frac{1}{2}MR^2' },
      { shape: 'Silinder pejal (panjang $L$, jari-jari $R$)', axis: 'Sumbu melintang melalui pusat', formula: 'I = \\frac{1}{4}MR^2 + \\frac{1}{12}ML^2' },
      { shape: 'Batang tipis panjang $L$', axis: 'Tegak lurus pusat / ujung', formula: 'I_{\\text{cm}} = \\frac{1}{12}ML^2, \\; I_{\\text{ujung}} = \\frac{1}{3}ML^2' },
      { shape: 'Bola pejal', axis: 'Diameter melalui pusat', formula: 'I = \\frac{2}{5}MR^2' },
      { shape: 'Kulit bola tipis (berongga)', axis: 'Diameter melalui pusat', formula: 'I = \\frac{2}{3}MR^2' },
    ],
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
    workedMicroExample: {
      prompt:
        'Batang tipis homogen $M = 3\\text{ kg}, L = 2\\text{ m}$ diputar pada poros berjarak $l = 0{,}5\\text{ m}$ dari COM dengan $\\omega = 4\\text{ rad/s}$. Hitung $I$ dan $K$!',
      solution:
        '$I_{\\text{com}} = \\frac{1}{12}(3)(2^2) = 1{,}0\\text{ kg}\\cdot\\text{m}^2 \\implies I = 1{,}0 + (0{,}5)^2(3) = 1{,}75\\text{ kg}\\cdot\\text{m}^2$. Energi kinetik rotasi: $K = \\frac{1}{2}(1{,}75)(4^2) = 14\\text{ J}$.',
    },
  },
  {
    id: 'mod-03-rotasi-2',
    number: '03',
    chapterCode: 'FI-1101 · MINGGU 07',
    title: 'Gerak Rotasi Part II — Torsi, Kesetimbangan & Menggelinding',
    subtitle: 'Torsi, Momentum Sudut, Kesetimbangan Statik & Gerak Menggelinding Tanpa Slip',
    category: 'Dinamika Rotasi II',
    examWeight: '20–25% Bobot (Sangat Tinggi)',
    estimatedMinutes: 35,
    phenomena: [
      'Bukti Vektor τ = Iα',
      'Aturan Titik Acuan COM',
      'Kesetimbangan Statik Planar',
      'Pure Rolling = Rotasi + Translasi',
      'Poros Sesaat P (v_top = 2v_com)',
      'Silinder di Bidang Miring',
    ],
    overview:
      'Topik paling krusial untuk Ujian 2: memadukan dinamika rotasi (τ = r × F, Στ = dL/dt = Iα), kesetimbangan statik benda tegar, dan gerak menggelinding tanpa slip (di mana titik kontak P diam sesaat sehingga gesekan statis tidak mendisipasi energi mekanik).',
    coreConcepts: [
      {
        heading: 'Torsi, Momentum Sudut & Syarat Titik Acuan',
        body: 'Untuk benda tegar tak terdeformasi ($\\vec{v}_{r,i} = 0$), $\\sum\\vec{\\tau} = \\frac{d\\vec{L}}{dt} = I\\vec{\\alpha}$ dengan $L_z = I\\omega$. **Aturan wajib:** bila pusat massa dipercepat, titik acuan torsi dan momentum sudut **harus di pusat massa**.',
        formula:
          '\\vec{\\tau} = \\vec{r}\\times\\vec{F}, \\quad \\tau = r_\\perp F, \\qquad \\sum\\vec{\\tau} = \\frac{d\\vec{L}}{dt} = I\\vec{\\alpha}, \\qquad I_i\\vec{\\omega}_i = I_f\\vec{\\omega}_f',
      },
      {
        heading: 'Dua Sudut Pandang Menggelinding Murni (Tanpa Slip)',
        body: 'Menggelinding tanpa slip = *Rotasi terhadap $O$ + Translasi $O$* = *Rotasi murni sesaat terhadap titik kontak $P$* ($v_P = 0, v_O = v_{\\text{com}}, v_{\\text{top}} = 2v_{\\text{com}}$). Melalui Teorema Sumbu Sejajar ($I_P = I_{\\text{com}} + mr^2$):',
        formula:
          'v_{\\text{com}} = r\\omega, \\quad a_{\\text{com}} = r\\alpha, \\qquad K = \\frac{1}{2}I_P\\omega^2 = \\frac{1}{2}I_{\\text{com}}\\omega^2 + \\frac{1}{2}mv_{\\text{com}}^2',
      },
      {
        heading: 'Menggelinding di Bidang Miring & Kesetimbangan Statik',
        body: 'Menuruni bidang miring sudut $\\theta$ tanpa slip menghasilkan percepatan lebih kecil dari $g\\sin\\theta$ dan membutuhkan koefisien gesek statis minimum. Untuk kesetimbangan statik planar berlaku 3 persamaan skalar:',
        formula:
          'a_{\\text{com},x} = \\frac{g\\sin\\theta}{1 + I_O/(mr^2)}, \\quad \\mu_{s,\\min} = \\frac{I_O/(mr^2)}{1 + I_O/(mr^2)}\\tan\\theta, \\qquad \\sum F_x = 0, \\; \\sum F_y = 0, \\; \\sum\\tau_z = 0',
      },
    ],
    keyFormulas: [
      { label: 'Torsi & Dinamika', latex: '\\vec{\\tau} = \\vec{r}\\times\\vec{F}, \\quad \\sum\\vec{\\tau} = I\\vec{\\alpha}' },
      { label: 'Usaha & Daya Rotasi', latex: 'W = \\int\\tau\\,d\\theta = \\Delta K, \\quad P = \\tau\\omega' },
      { label: 'Syarat Tanpa Slip', latex: 'v_{\\text{com}} = r\\omega, \\; a_{\\text{com}} = r\\alpha, \\; v_{\\text{top}} = 2v_{\\text{com}}' },
      { label: 'Energi Menggelinding', latex: 'E_m = \\frac{1}{2}mv_{\\text{com}}^2 + \\frac{1}{2}I_{\\text{com}}\\omega^2 + mgh' },
      { label: 'Syarat Gesek Min.', latex: '\\mu_{s,\\min} = \\frac{c}{1+c}\\tan\\theta \\; (c = I_O/mr^2)' },
      { label: 'Kesetimbangan Planar', latex: '\\sum F_x = 0, \\; \\sum F_y = 0, \\; \\sum\\tau_z = 0' },
    ],
    variables: [
      { symbol: '\\vec{\\tau}, \\vec{L}, L_z', meaning: 'Torsi & momentum sudut', unit: 'N·m, kg·m²/s' },
      { symbol: 'I_{\\text{com}} (I_O), I_P', meaning: 'Inersia di COM & di titik kontak P', unit: 'kg·m²' },
      { symbol: '\\vec{f}_s, \\vec{f}_k', meaning: 'Gesekan statis (tanpa slip) vs kinetis (slip)', unit: 'N' },
    ],
    playbook: [
      'Menggelinding bidang miring: (1) Gambar FBD (f_s KE ATAS bidang, F_g ke bawah, F_N tegak lurus) → (2) ΣF = Ma → (3) Στ = Iα → (4) Substitusi a = αR & cek f_s ≤ μ_s N → (5) Cari v di dasar lewat Kekekalan EM.',
      'Kesetimbangan statik: (1) Letakkan mg tepat di posisi COM (x ≠ L/2 bila tak homogen!) → (2) ΣF_x = 0, ΣF_y = 0 → (3) Pilih poros O di ujung yang memotong gaya tak diketahui terbanyak untuk Στ_O = 0.',
    ],
    examTraps: [
      'JANGAN asal substitusi $f_s = \\mu_s N$ untuk gerak menggelinding sembarang — persamaan batas itu hanya dipakai untuk mencari $\\mu_{s,\\min}$!',
      'Begitu benda tergelincir (slip), gesekan berubah menjadi $f_k$, syarat $v_{\\text{com}}=r\\omega$ & $a_{\\text{com}}=r\\alpha$ BATAL, dan energi mekanik tidak kekal.',
      'Jangan melakukan double-counting energi kinetik: $\\frac{1}{2}I_P\\omega^2$ sudah sama dengan $\\frac{1}{2}I_{\\text{com}}\\omega^2 + \\frac{1}{2}mv_{\\text{com}}^2$.',
      'Jaga konsistensi tanda: jika $+x$ mengarah turun bidang miring, maka arah rotasi searah jarum jam (CW) harus diambil positif agar $a_{\\text{com},x} = +r\\alpha$.',
    ],
    workedMicroExample: {
      prompt:
        'Bola pejal ($c = 2/5$) dan silinder pejal ($c = 1/2$) menggelinding tanpa slip dari puncak bidang miring sama tinggi. Mana yang lebih cepat dan berapa $\\mu_{s,\\min}$ masing-masing?',
      solution:
        'Karena $a = \\frac{g\\sin\\theta}{1+c}$, bola pejal ($a = \\frac{5}{7}g\\sin\\theta$, $\\mu_{s,\\min} = \\frac{2}{7}\\tan\\theta$) tiba lebih dulu dibanding silinder pejal ($a = \\frac{2}{3}g\\sin\\theta$, $\\mu_{s,\\min} = \\frac{1}{3}\\tan\\theta$).',
    },
  },
  {
    id: 'mod-04-elastisitas',
    number: '04',
    chapterCode: 'FI-1101 · MINGGU 08',
    title: 'Elastisitas — Tegangan, Regangan & 3 Modulus',
    subtitle: 'Deformasi Kecil, Kurva Stress–Strain (a–d), Modulus Young, Geser & Bulk',
    category: 'Elastisitas',
    examWeight: '10% Bobot',
    estimatedMinutes: 20,
    phenomena: [
      'Deformasi Kecil Silinder',
      'Tensile vs Shearing vs Hydraulic Stress',
      'Kurva Stress–Strain (a, b, c, d)',
      'Daerah Linear Elastis vs Plastis Permanen',
    ],
    overview:
      'Bahan padat nyata mengalami regangan (strain) saat menerima tegangan (stress = gaya per satuan luas). Pada daerah linear elastis (a–b), berlaku Hukum Hooke linear dengan Modulus Young (E/Y), Geser (G), dan Bulk (B) sebelum masuk ke yield strength (c) dan ultimate strength / fracture (d).',
    coreConcepts: [
      {
        heading: 'Kurva Stress–Strain & Hukum Hooke (Modulus Young)',
        body: 'Pada kurva tegangan ($F/A$) vs regangan ($\\Delta L/L$): **$a\\text{–}b$** adalah daerah **linear elastis** (kembali ke bentuk semula), **$c$** adalah *Yield strength* (awal deformasi permanen), dan **$d$** adalah *Ultimate strength (fracture)*. Di daerah linear (soal Ujian 2 memakai simbol $Y$ untuk $E$):',
        formula: '\\frac{F}{A} = E\\frac{\\Delta L}{L} \\iff \\Delta L = \\frac{F L_0}{A Y}, \\qquad A = \\pi r^2',
      },
      {
        heading: 'Tegangan Geser (Shear) & Hidrolik (Bulk)',
        body: 'Gaya tangensial sejajar luas $A$ menghasilkan regangan geser $\\Delta x / L$, sedangkan tekanan hidrolik seragam $p$ menghasilkan regangan volume $\\Delta V / V$:',
        formula: '\\frac{F}{A} = G\\frac{\\Delta x}{L}, \\qquad p = B\\frac{\\Delta V}{V} \\;\\left(B = -\\frac{\\Delta p}{\\Delta V/V}\\right)',
      },
    ],
    keyFormulas: [
      { label: 'Tegangan & Regangan', latex: '\\sigma = \\frac{F}{A}, \\quad \\epsilon = \\frac{\\Delta L}{L_0}' },
      { label: 'Modulus Young / Hooke', latex: '\\Delta L = \\frac{F L_0}{A E} = \\frac{F L_0}{\\pi r^2 Y}' },
      { label: 'Modulus Geser', latex: '\\frac{F}{A} = G\\frac{\\Delta x}{L}' },
      { label: 'Modulus Bulk', latex: 'p = B\\frac{\\Delta V}{V}' },
    ],
    variables: [
      { symbol: 'F/A\\;(\\sigma)', meaning: 'Tegangan (stress) tarik, tekan, atau geser', unit: 'N/m² (Pa)' },
      { symbol: '\\Delta L/L, \\Delta x/L, \\Delta V/V', meaning: 'Regangan linear, geser & volume', unit: 'tak berdimensi' },
      { symbol: 'E\\;(Y), G, B', meaning: 'Modulus Young, Geser & Bulk', unit: 'N/m² (Pa)' },
    ],
    playbook: [
      'Identifikasi mode deformasi: tarik/tekan memanjang → E/Y; geser menyamping → G; tekanan segala arah → B.',
      'Konversi jari-jari kawat ke meter terlebih dahulu (1 mm = 10⁻³ m ⇒ r² dalam 10⁻⁶ m²) sebelum menghitung A = πr².',
      'Jika soal meminta jawaban "dalam π", biarkan π di penyebut secara eksak tanpa dibulatkan ke 3,14.',
    ],
    examTraps: [
      'Tertukar jari-jari $r$ dengan diameter $d$ pada $A = \\pi r^2 = \\frac{1}{4}\\pi d^2$ (kesalahan faktor $4\\times$!).',
      'Lupa mengkuadratkan pangkat sepuluh: $(2\\times 10^{-3}\\text{ m})^2 = 4\\times 10^{-6}\\text{ m}^2$.',
      'Jangan samakan titik $b$ (batas linear elastis), $c$ (*yield strength*), dan $d$ (*ultimate strength / fracture*).',
    ],
    workedMicroExample: {
      prompt:
        'Kawat silinder berjari-jari $r = 2\\times 10^{-3}\\text{ m}$, $L_0 = 1\\text{ m}$, $Y = 7\\times 10^{10}\\text{ N/m}^2$ menahan beban $700\\text{ N}$. Hitung $\\Delta l$ dalam $\\pi$!',
      solution:
        '$\\Delta l = \\frac{700\\times 1}{\\pi(4\\times 10^{-6})(7\\times 10^{10})} = \\frac{1}{4\\pi}\\times 10^{-2}\\text{ m} \\approx 0{,}796\\text{ mm}$.',
    },
  },
  {
    id: 'mod-05-osilasi',
    number: '05',
    chapterCode: 'FI-1101 · MINGGU 09',
    title: 'Gerak Osilasi — GHS, Bandul, Teredam & Paksaan',
    subtitle: 'PDB GHS, Partisi Energi, Bandul Torsi/Fisis, Proyeksi UCM, Redaman & Resonansi',
    category: 'Osilasi (GHS)',
    examWeight: '20% Bobot',
    estimatedMinutes: 35,
    phenomena: [
      'Ansatz Eksponensial & Euler',
      'Bandul Torsi (κ)',
      'Bandul Fisis Batang Homogen',
      'Proyeksi UCM ke GHS',
      '3 Rezim Redaman Dashpot',
      'Resonansi & Daya Paksaan',
    ],
    overview:
      'Sistem dengan gaya/torsi pemulih linear berosilasi secara harmonik sederhana dengan solusi kosinus x(t) = x₀ cos(ωt + φ) — identik dengan proyeksi gerak melingkar beraturan (UCM). Selain pegas dan bandul (torsi, sederhana, fisis), materi ini mencakup 3 rezim osilasi teredam serta daya rata-rata dan resonansi pada osilasi paksaan.',
    coreConcepts: [
      {
        heading: 'Kinematika & Energi GHS (Pegas)',
        body: 'Dari $\\vec{F}_P = -(k\\Delta x)\\hat{x}$ dan *ansatz* $Ce^{\\sigma t}$ diperoleh solusi kosinus dengan periode tak bergantung amplitudo:',
        formula:
          '\\frac{d^2x}{dt^2}+\\frac{k}{m}x=0 \\implies x(t)=x_0\\cos(\\omega t+\\phi), \\quad T=2\\pi\\sqrt{\\frac{m}{k}}, \\quad E = K+U_P = \\frac{1}{2}kx_0^2',
      },
      {
        heading: 'Bandul Torsi, Bandul Sederhana & Bandul Fisis',
        body: 'Bandul torsi ($\\tau = -\\kappa\\theta$) tidak butuh sudut kecil. Untuk bandul fisis dengan aproksimasi sudut kecil ($\\sin\\theta \\approx \\theta$), **$l$ adalah jarak poros ke COM** (bukan panjang total batang $l_r$!):',
        formula:
          'T_{\\text{torsi}} = 2\\pi\\sqrt{\\frac{I}{\\kappa}}, \\quad T_{\\text{fisis}} = 2\\pi\\sqrt{\\frac{I}{lmg}}, \\quad T_{\\text{sederhana}} = 2\\pi\\sqrt{\\frac{l}{g}}, \\quad T_{\\text{batang ujung}} = 2\\pi\\sqrt{\\frac{2l_r}{3g}}',
      },
      {
        heading: 'GHS Teredam (3 Rezim) & Osilasi Paksaan (Resonansi)',
        body: 'Dengan gaya redaman $\\vec{F}_D = -(bv)\\hat{x}$, ambang kritisnya adalah $b_c = 2\\sqrt{mk}$ (*underdamped* $b<b_c$, *critical* $b=b_c$, *overdamped* $b>b_c$). Pada osilasi paksaan $F_e(t)=F_{e,\\max}\\cos(\\omega_e t)$, daya rata-rata maksimum (resonansi) terjadi saat $\\omega_e = \\sqrt{k/m}$:',
        formula:
          '\\omega_D = \\sqrt{\\frac{k}{m} - \\frac{b^2}{4m^2}}, \\qquad P_{e,\\text{avg}} = \\frac{1}{2}A_2\\omega_e F_{e,\\max} = \\frac{\\omega_e^2 b F_{e,\\max}^2/(2m^2)}{(k/m-\\omega_e^2)^2 + (b\\omega_e/m)^2}',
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
      { symbol: 'x_0\\;(x_m), \\phi\\;(\\varphi_0)', meaning: 'Amplitudo & sudut fasa awal', unit: 'm, rad' },
      { symbol: '\\kappa, l, l_r', meaning: 'Konstanta torsi, jarak poros–COM & panjang batang', unit: 'N·m/rad, m' },
      { symbol: 'b, \\omega_D, \\omega_e', meaning: 'Koefisien redaman, ω teredam & ω paksaan', unit: 'kg/s, rad/s' },
    ],
    playbook: [
      'Cari ω = √(k/m) dan amplitudo x_m = v_max/ω terlebih dahulu.',
      'Tentukan φ0 dari DUA syarat awal: x(0) = x_m cos φ0 DAN arah v(0) = −ωx_m sin φ0.',
      'Untuk waktu positif pertama kali mencapai simpangan tertentu, jika cabang sudut 0 memberi t < 0, geser ke cabang 2π!',
      'Shortcut rasio energi U = nK: E = (n+1)K = ½kx_m² ⇒ v = v_max / √(n+1) dan |x| = x_m √(n/(n+1)).',
    ],
    examTraps: [
      'Saat $x(0)=0$ dan $v(0)=-v_{\\max}$ (ke arah $-x$), $-\\sin\\varphi_0 = -1 \\implies \\varphi_0 = +\\frac{\\pi}{2}$ (bukan $-\\frac{\\pi}{2}$).',
      'Pada bandul fisis batang homogen di ujung, gunakan $l = l_r/2$ dan $I = \\frac{1}{3}ml_r^2$ sehingga $T = 2\\pi\\sqrt{\\frac{2l_r}{3g}}$.',
      'Catatan Errata Redaman: Pada rezim *overdamping* ($b > 2\\sqrt{mk}$), akar karakteristik yang benar memakai tanda **minus** $\\sqrt{\\frac{b^2}{4m^2} - \\frac{k}{m}}$ (bukan tanda `+`, yang membuat solusi divergen!).',
    ],
    workedMicroExample: {
      prompt:
        'Pada GHS dengan $v_{\\max} = 1\\text{ m/s}$, berapakah kelajuan benda saat energi potensial $U = 8K$?',
      solution:
        'Karena $E = U + K = 9K \\implies K = \\frac{1}{9}E$, maka $v = \\frac{v_{\\max}}{\\sqrt{9}} = \\frac{1}{3}\\text{ m/s} \\approx 0{,}33\\text{ m/s}$.',
    },
  },
  {
    id: 'mod-06-gelombang',
    number: '06',
    chapterCode: 'FI-1101 · MINGGU 10',
    title: 'Gelombang Mekanik — Tali, Fasor, Gelombang Berdiri & Bunyi',
    subtitle: 'PDE Gelombang, Daya Tali, Interferensi & Fasor, Bunyi, Intensitas & Doppler',
    category: 'Gelombang Mekanik',
    examWeight: '20% Bobot',
    estimatedMinutes: 35,
    phenomena: [
      'PDE Gelombang & Pemisahan Variabel',
      'PE & KE Maksimum di y = 0',
      'Metode Fasor Amplitudo Beda',
      '6 Harmonik Tali Ujung Terikat',
      'Gelombang Tekanan Bunyi Δp',
      'Efek Doppler (P/S)',
    ],
    overview:
      'Gelombang mekanik merambatkan energi tanpa memindahkan medium secara neto, dengan laju rambat yang ditentukan sifat elastis dan inersia medium (tali vs bunyi). Linearitas persamaan gelombang melahirkan superposisi, metode fasor, gelombang berdiri, intensitas bunyi, dan Efek Doppler.',
    coreConcepts: [
      {
        heading: 'PDE Gelombang Tali, Laju Rambat & Daya Rata-Rata',
        body: 'Pada basis kosinus $y(x,t) = y_m\\cos(kx \\pm \\omega t + \\phi)$, tanda `(-)` merambat ke $+x$ dan `(+)` ke $-x$. Pada tali berjalan, **energi kinetik DAN energi potensial elastis elemen $dm$ sama-sama maksimum di $y = 0$**:',
        formula:
          '\\frac{\\partial^2 y}{\\partial x^2} - \\frac{\\mu}{F_T}\\frac{\\partial^2 y}{\\partial t^2} = 0, \\quad v = \\frac{\\omega}{k} = \\lambda f = \\sqrt{\\frac{F_T}{\\mu}}, \\quad P_{\\text{avg}} = \\frac{1}{2}\\mu v(\\omega y_m)^2',
      },
      {
        heading: 'Interferensi, Fasor & Gelombang Berdiri',
        body: 'Untuk dua gelombang beramplitudo tak sama gunakan metode fasor. Untuk gelombang berdiri, perhatikan apakah hasil superposisi mengandung $\\cos(kx)$ atau $\\sin(kx)$ (menentukan apakah $x=0$ berupa perut atau simpul!):',
        formula:
          'y_m^2 = (y_{m,1}+y_{m,2}\\cos\\phi)^2 + (y_{m,2}\\sin\\phi)^2, \\qquad f_n^{\\text{tali}} = n\\frac{v}{2L}\\;(n=1,2,3,\\dots)',
      },
      {
        heading: 'Gelombang Bunyi, Intensitas & Efek Doppler',
        body: 'Gelombang tekanan $\\Delta p$ berbeda fasa $90^\\circ$ terhadap simpangan longitudinal $s(x,t)$. Pada Efek Doppler ($P$ = Pengamat, $S$ = Sumber), pilih tanda agar gerak saling mendekat menaikkan $f_P$:',
        formula:
          'v = \\sqrt{\\frac{B}{\\rho}}, \\quad \\Delta p_m = v\\rho s_m\\omega, \\quad I = \\frac{P_S}{4\\pi r^2} = \\frac{1}{2}\\rho v\\omega^2 s_m^2, \\quad \\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right), \\quad f_P = f_s\\frac{v\\pm v_P}{v\\pm v_S}',
      },
    ],
    keyFormulas: [
      { label: 'Gelombang Berjalan', latex: 'y(x,t) = y_m\\cos(kx \\mp \\omega t + \\phi)' },
      { label: 'Laju Tali & Bunyi', latex: 'v_{\\text{tali}} = \\sqrt{\\frac{F_T}{\\mu}}, \\; v_{\\text{bunyi}} = \\sqrt{\\frac{B}{\\rho}}' },
      { label: 'Daya Gelombang Tali', latex: 'P_{\\text{avg}} = \\frac{1}{2}\\mu v(\\omega y_m)^2' },
      { label: 'Beda Fasa & Lintasan', latex: '\\phi = 2\\pi\\frac{\\Delta L}{\\lambda} \\; (\\text{konstr. } n\\lambda)' },
      { label: 'Amplitudo Tekanan Bunyi', latex: '\\Delta p_m = v\\rho s_m\\omega' },
      { label: 'Efek Doppler', latex: 'f_P = f_s\\frac{v \\pm v_P}{v \\mp v_S}' },
    ],
    variables: [
      { symbol: 'y_m, s_m, \\Delta p_m', meaning: 'Amplitudo transversal, longitudinal & tekanan', unit: 'm, m, Pa' },
      { symbol: 'F_T, \\mu, B, \\rho', meaning: 'Tegangan tali, rapat massa linear, bulk & massa jenis', unit: 'N, kg/m, Pa, kg/m³' },
      { symbol: 'I, \\beta, f_P, f_s', meaning: 'Intensitas, taraf intensitas & frekuensi Doppler', unit: 'W/m², dB, Hz' },
    ],
    playbook: [
      'Superposisi gelombang berdiri: cocokkan y1 + y2 dengan identitas trigonometri (sin a + sin b atau cos a + cos b), pisahkan faktor ruang A(x) dan faktor waktu cos(ωt).',
      'Cari posisi antinode dari |sin(kx)| = 1 atau |cos(kx)| = 1 langsung dari persamaan hasil superposisi (jangan menghafal x = 0 secara buta!).',
      'Sketsa kurva y(x, t0): evaluasi cos(ωt0) dulu (bisa +1, −1, atau 0), tentukan λ = 2π/k, lalu gambar minimal 1 panjang gelombang penuh.',
    ],
    examTraps: [
      'Beda fungsi $\\cos(kx)$ vs $\\sin(kx)$: penjumlahan kosinus menempatkan **antinode** di $x=0$ ($x=n\\lambda/2$), sedangkan penjumlahan sinus menempatkan **node** di $x=0$ dan antinode di $x=(2n+1)\\lambda/4$!',
      'Energi potensial tali berjalan MAKSIMUM di $y=0$ (kemiringan paling curam) dan NOL di puncak $y=\\pm y_m$ — berkebalikan dari pegas GHS!',
      'Efek Doppler: mendekat selalu menaikkan frekuensi ($+v_P$ di pembilang, $-v_S$ di penyebut); menjauh selalu menurunkannya.',
      'Beda lintasan $\\Delta L$ adalah selisih jarak skalar $|r_2 - r_1|$, bukan panjang vektor selisih $|\\vec{r}_2 - \\vec{r}_1|$.',
    ],
    workedMicroExample: {
      prompt:
        'Sirene $f_s = 660\\text{ Hz}$ mendekati pengamat diam dengan $v_S = 10\\text{ m/s}$ ($v = 340\\text{ m/s}$). Hitung frekuensi dengar $f_P$!',
      solution:
        'Sumber mendekat memperpendek panjang gelombang $\\lambda_P$ sehingga penyebut bertanda minus: $f_P = 660\\frac{340}{340 - 10} = 680\\text{ Hz}$.',
    },
  },
  {
    id: 'mod-07-fluida',
    number: '07',
    chapterCode: 'FI-1101 · MINGGU 11',
    title: 'Mekanika Fluida — Statika, Pipa-U, Archimedes, Bernoulli & Dam',
    subtitle: 'Hidrostatik, Paradoks Fluida, Pascal, Gaya Apung, Fluida Ideal & Bendungan',
    category: 'Mekanika Fluida',
    examWeight: '20% Bobot',
    estimatedMinutes: 35,
    phenomena: [
      'Rayleigh-Plateau Instability',
      'Efek Leidenfrost',
      'Lid-Driven Cavity (Re = 60)',
      'Paradoks Hidrostatik (P_H ≠ P_I)',
      'Pipa-U Minyak & Air',
      'Gaya & Torsi Bendungan (Dam)',
    ],
    overview:
      'Fluida tidak dapat menahan tegangan geser saat diam sehingga tekanan statis hanya bergantung kedalaman y dalam satu fluida kontinu. Konsep ini melahirkan Pipa-U, Hukum Pascal, Gaya Apung Archimedes, dan hidrostatika bendungan (dam), sementara pada fluida ideal mengalir berlaku Kontinuitas dan Persamaan Bernoulli.',
    coreConcepts: [
      {
        heading: 'Tekanan Hidrostatik, Pipa-U & Hukum Pascal',
        body: 'Dengan sumbu $+y$ mengarah **ke bawah** dari permukaan bebas, $dP/dy = \\rho g$. Tekanan pada kedalaman sama bernilai sama **hanya dalam satu fluida kontinu** ($P_H \\neq P_I$ antara raksa dan air). Pada Pipa-U terbuka berisi minyak ($\\rho_M$) dan air ($\\rho_A$):',
        formula:
          'P(y) = P_0 + \\rho g y, \\qquad \\rho_M y_M = \\rho_A y_A \\implies y_A = \\frac{\\rho_M}{\\rho_A}y_M, \\qquad \\frac{F_2}{F_1} = \\frac{A_2}{A_1}',
      },
      {
        heading: 'Prinsip Archimedes, Berat Semu & Hidrostatika Bendungan (Dam)',
        body: 'Gaya apung bergantung pada volume **tercelup** $V_{s,\\text{sub}}$. Pada bendungan lebar $W$ menahan air sedalam $D$, integrasi tekanan **gauge** $\\rho g y$ menghasilkan gaya horizontal $F_h$, torsi terhadap dasar $O$, dan lengan efektif $r_{\\text{eff}}$:',
        formula:
          'F_A = \\rho_f g V_{s,\\text{sub}}, \\; T = W - F_A, \\; \\gamma = \\frac{\\rho_s}{\\rho_f}, \\qquad F_h = \\frac{1}{2}\\rho g W D^2, \\; \\tau_h = \\frac{1}{6}\\rho g W D^3, \\; r_{\\text{eff}} = \\frac{1}{3}D',
      },
      {
        heading: 'Dinamika Fluida Ideal: Kontinuitas & Bernoulli',
        body: 'Memerlukan 4 asumsi fluida ideal (tunak, inkompresibel, non-viskos, irrotasional) dengan sumbu $+y$ mengarah **ke atas** (elevasi):',
        formula:
          'A_1 v_1 = A_2 v_2, \\qquad P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g y_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g y_2',
      },
    ],
    keyFormulas: [
      { label: 'Tekanan Absolut & Gauge', latex: 'P(y) = P_0 + \\rho g y, \\; P_{\\text{gauge}} = \\rho g y' },
      { label: 'Pipa-U Tak Tercampur', latex: 'y_A = \\frac{\\rho_M}{\\rho_A}y_M' },
      { label: 'Gaya Apung & Berat Semu', latex: 'F_A = \\rho_f g V_{s,\\text{sub}}, \\; T = W - F_A' },
      { label: 'Fraksi Mengapung', latex: '\\gamma = \\frac{V_{s,\\text{sub}}}{V_s} = \\frac{\\rho_s}{\\rho_f}' },
      { label: 'Kontinuitas & Bernoulli', latex: 'A_1 v_1 = A_2 v_2, \\; P + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{konstan}' },
      { label: 'Bendungan (Dam)', latex: 'F_h = \\frac{1}{2}\\rho g W D^2, \\; r_{\\text{eff}} = \\frac{1}{3}D' },
    ],
    variables: [
      { symbol: '\\rho_f, \\rho_s, \\rho_M, \\rho_A', meaning: 'Massa jenis fluida, benda, minyak & air', unit: 'kg/m³' },
      { symbol: 'P_0, F_A, T', meaning: 'Tekanan atmosfer (10⁵ Pa), gaya apung & berat semu', unit: 'Pa, N' },
      { symbol: 'W, D, F_h, r_{\\text{eff}}', meaning: 'Lebar dam, kedalaman air, gaya & lengan efektif', unit: 'm, N, m' },
    ],
    playbook: [
      'Konversi luas & volume ke SI sejak langkah pertama: 1 cm² = 10⁻⁴ m², 1 cm³ = 10⁻⁶ m³.',
      'Penimbangan benda tercelup: hitung W = ρ_s V g, lalu F_A = ρ_f V_sub g, lalu berat semu T = W − F_A.',
      'Gaya tekan fluida pada alas benda di wadah terbuka WAJIB memakai tekanan absolut: F = (P_0 + ρ_f g h)A.',
      'Aliran pipa: hitung v_2 dari Kontinuitas (A_1 v_1 = A_2 v_2) dulu, baru substitusikan ke Persamaan Bernoulli.',
    ],
    examTraps: [
      'JEBAKAN FATAL: Melupakan $P_0 = 10^5\\text{ Pa}$ pada gaya tekan alas silinder! $P_0 A = 100\\text{ N}$ jauh lebih besar dari $\\rho ghA = 0{,}5\\text{ N}$ (total $100{,}5\\text{ N}$).',
      'Perubahan arah sumbu $+y$: Statika & Bendungan memakai $+y$ **ke bawah** ($P = P_0 + \\rho gy$), sedangkan Bernoulli memakai $+y$ **ke atas** ($P + \\frac{1}{2}\\rho v^2 + \\rho gy = \\text{konstan}$).',
      'Paradoks Hidrostatik: tekanan pada kedalaman sama hanya sama dalam **satu fluida kontinu** ($P_H \\neq P_I$ antara raksa dan air).',
      'Lengan efektif bendungan $r_{\\text{eff}} = \\frac{1}{3}D$ diukur **ke atas dari dasar $O$** (bukan $\\frac{1}{3}D$ dari permukaan air!).',
    ],
    workedMicroExample: {
      prompt:
        'Bendungan lebar $W = 10\\text{ m}$ menahan air ($\\rho = 1000\\text{ kg/m}^3, g = 10\\text{ m/s}^2$) sedalam $D = 6\\text{ m}$. Hitung $F_h$ dan $r_{\\text{eff}}$!',
      solution:
        '$F_h = \\frac{1}{2}(1000)(10)(10)(6^2) = 1{,}8\\times 10^6\\text{ N} = 1{,}8\\text{ MN}$, dengan titik kerja efektif $r_{\\text{eff}} = \\frac{1}{3}(6) = 2\\text{ m}$ di atas dasar bendungan.',
    },
  },
];
