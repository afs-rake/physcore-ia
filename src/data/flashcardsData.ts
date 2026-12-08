import type { FlashcardItem } from '../types/physics';

export const flashcardsData: FlashcardItem[] = [
  {
    id: 'fc-01',
    category: 'Momentum Linear',
    kind: 'Jebakan UAS',
    frontPrompt:
      'Bola bermassa $m$ menumbuk dinding tegak lurus dengan laju $v$ dan memantul kembali dengan laju sama $v$. Berapakah besar impuls $|J|$ yang diterima bola?',
    backAnswer: 'Besar impuls adalah **$2mv$**, BUKAN nol!',
    backFormula: 'J = \\Delta p = m(-v) - m(+v) = -2mv \\implies |J| = 2mv',
    keyTakeaway: 'Momentum adalah besaran vektor; pembalikan arah menggandakan perubahan momentum.',
  },
  {
    id: 'fc-02',
    category: 'Momentum Linear',
    kind: 'Konsep',
    frontPrompt:
      'Kapan rumus pusat massa kontinu $x_{\\text{com}} = \\frac{1}{M}\\int x\\,dm$ boleh disederhanakan menjadi $\\frac{1}{V}\\int x\\,dV$?',
    backAnswer: 'Hanya ketika rapat massa benda **homogen (konstan di seluruh volume, $\\rho = M/V$)**.',
    backFormula: 'x_{\\text{com}} = \\frac{1}{\\rho V}\\int x\\,\\rho\\,dV = \\frac{1}{V}\\int x\\,dV',
    keyTakeaway: 'Jika $\\rho = \\rho(x)$ tidak seragam, Anda wajib mengintegralkan elemen massa $dm = \\rho(x)\\,dV$.',
  },
  {
    id: 'fc-03',
    category: 'Momentum Linear',
    kind: 'Hitung Cepat',
    frontPrompt:
      'Pada tumbukan lenting 1D dengan target diam ($v_{2x,i}=0$), sebutkan hasil pada 3 limit ekstrem: $m_1=m_2$, $m_1\\ll m_2$, dan $m_1\\gg m_2$!',
    backAnswer:
      '(1) $m_1=m_2$: tukar laju $(0, v_{1x,i})$; (2) $m_1\\ll m_2$: proyektil memantul $(-v_{1x,i}, 0)$; (3) $m_1\\gg m_2$: target ringan melesat **$2v_{1x,i}$**!',
    backFormula: 'v_{1x,f} = \\frac{m_1-m_2}{m_1+m_2}v_{1x,i}, \\qquad v_{2x,f} = \\frac{2m_1}{m_1+m_2}v_{1x,i}',
    keyTakeaway: 'Tiga limit ekstrem ini sangat ampuh untuk memverifikasi tanda jawaban tumbukan Anda.',
  },
  {
    id: 'fc-04',
    category: 'Momentum Linear',
    kind: 'Konsep',
    frontPrompt:
      'Pada tumbukan lenting 2D target diam, berapa jumlah persamaan dan variabelnya, serta minimal berapa data yang harus diketahui?',
    backAnswer:
      'Terdapat **3 persamaan** ($p_x, p_y, K$) dan **7 variabel** ($m_1, m_2, v_{1,i}, v_{1,f}, v_{2,f}, \\theta_1, \\theta_2$), sehingga minimal **4 variabel** harus diketahui.',
    backFormula: '0 = -m_1 v_{1,f}\\sin\\theta_1 + m_2 v_{2,f}\\sin\\theta_2',
    keyTakeaway: 'Perhatikan tanda minus untuk sudut $\\theta_1$ yang diukur di bawah sumbu $+x$.',
  },
  {
    id: 'fc-05',
    category: 'Momentum Linear',
    kind: 'Hitung Cepat',
    frontPrompt:
      'Tuliskan persamaan massa roket tersisa $m(t)$ pada ruang bebas gaya serta kisaran laju gas buang $v_e$ roket kimia vs mesin ion!',
    backAnswer: 'Roket kimia: $v_e \\sim 2500\\text{–}4500\\text{ m/s}$; mesin ion: $v_e \\sim 10^5\\text{ m/s}$.',
    backFormula: '\\Delta v = -v_e\\ln\\!\\left(\\frac{m}{m_0}\\right) \\iff m(t) = m_0 e^{-\\Delta v/v_e}',
    keyTakeaway: 'Massa propelan terbakar adalah $m_p(t) = m_0 - m(t) = m_0(1 - e^{-\\Delta v/v_e})$.',
  },
  {
    id: 'fc-06',
    category: 'Dinamika Rotasi I',
    kind: 'Jebakan UAS',
    frontPrompt: 'Apakah pergeseran sudut berhingga ($\\Delta\\theta$) dalam ruang 3D merupakan besaran vektor?',
    backAnswer:
      '**BUKAN!** Urutan dua rotasi 3D berhingga tidak komutatif ($R_1 + R_2 \\neq R_2 + R_1$). Hanya pergeseran sudut **infinitesimal** ($d\\vec{\\theta}$) yang bersifat vektor.',
    keyTakeaway: 'Kecepatan sudut $\\vec{\\omega} = d\\vec{\\theta}/dt$ dan $\\vec{\\alpha}$ barulah vektor aksial sejati.',
  },
  {
    id: 'fc-07',
    category: 'Dinamika Rotasi I',
    kind: 'Errata & Detail',
    frontPrompt:
      'Apa rumus eksak momen inersia **silinder pejal** (jari-jari $R$, panjang $L$) diputar terhadap sumbu melintang melalui pusatnya?',
    backAnswer:
      'Untuk **silinder pejal**, koefisien jari-jarinya adalah **$1/4$**, sedangkan $1/2$ adalah milik *kulit silinder tipis*!',
    backFormula: 'I_{\\text{silinder pejal, melintang}} = \\frac{1}{4}MR^2 + \\frac{1}{12}ML^2',
    keyTakeaway: 'Hati-hati bila melihat catatan yang keliru menulis $\\frac{1}{2}MR^2 + \\frac{1}{12}ML^2$ untuk silinder pejal.',
  },
  {
    id: 'fc-08',
    category: 'Dinamika Rotasi I',
    kind: 'Jebakan UAS',
    frontPrompt:
      'Bolehkah memakai Teorema Sumbu Sejajar $I_2 = I_1 + l_{12}^2 M$ langsung antara dua poros yang keduanya BUKAN pusat massa?',
    backAnswer:
      '**TIDAK BOLEH!** Suku silang $-2l_x\\int x\\,dm - 2l_y\\int y\\,dm$ hanya lenyap jika poros acuan awal melewati **pusat massa**.',
    backFormula: 'I = I_{\\text{com}} + l^2 M',
    keyTakeaway: 'Selalu geser ke/dari $I_{\\text{com}}$ terlebih dahulu sebelum pindah ke sumbu baru.',
  },
  {
    id: 'fc-09',
    category: 'Dinamika Rotasi II',
    kind: 'Errata & Detail',
    frontPrompt:
      'Apa syarat titik acuan untuk $\\sum\\vec{\\tau} = d\\vec{L}/dt$ ketika pusat massa suatu sistem mengalami percepatan?',
    backAnswer:
      'Jika pusat massa **dipercepat**, torsi dan momentum sudut **WAJIB diukur terhadap pusat massa (`COM`)**!',
    backFormula: '\\sum\\vec{\\tau}_{\\text{com}} = \\frac{d\\vec{L}_{\\text{com}}}{dt} = I_{\\text{com}}\\vec{\\alpha}',
    keyTakeaway: 'Memilih titik acuan sembarang saat COM dipercepat memunculkan torsi semu.',
  },
  {
    id: 'fc-10',
    category: 'Dinamika Rotasi II',
    kind: 'Hitung Cepat',
    frontPrompt:
      'Pada roda yang menggelinding murni (tanpa slip) dengan kecepatan pusat $v_{\\text{com}}$, berapakah kelajuan titik terbawah $P$ dan titik teratas roda?',
    backAnswer: 'Titik kontak terbawah $P$: **$v_P = 0$** (diam sesaat). Titik teratas roda: **$v_{\\text{top}} = 2v_{\\text{com}}$**!',
    backFormula: 'K = \\frac{1}{2}I_P\\omega^2 = \\frac{1}{2}I_{\\text{com}}\\omega^2 + \\frac{1}{2}mv_{\\text{com}}^2',
    keyTakeaway: 'Jangan double-count: $\\frac{1}{2}I_P\\omega^2$ sudah mencakup translasi + rotasi.',
  },
  {
    id: 'fc-11',
    category: 'Dinamika Rotasi II',
    kind: 'Hitung Cepat',
    frontPrompt:
      'Berapa $\\mu_{s,\\min}$ agar silinder pejal ($c=1/2$), bola pejal ($c=2/5$), dan cincin ($c=1$) menggelinding tanpa slip di bidang miring sudut $\\theta$?',
    backAnswer: 'Silinder pejal: $\\frac{1}{3}\\tan\\theta$ · Bola pejal: $\\frac{2}{7}\\tan\\theta$ · Cincin: $\\frac{1}{2}\\tan\\theta$.',
    backFormula: '\\mu_{s,\\min} = \\frac{c}{1+c}\\tan\\theta, \\qquad a_{\\text{com}} = \\frac{g\\sin\\theta}{1+c}',
    keyTakeaway: 'Semakin besar $c$, semakin besar gesekan statis minimum yang dibutuhkan agar tidak slip.',
  },
  {
    id: 'fc-12',
    category: 'Dinamika Rotasi II',
    kind: 'Jebakan UAS',
    frontPrompt:
      'Mengapa Kekekalan Energi Mekanik tetap berlaku pada benda menggelinding murni di bidang miring kasar?',
    backAnswer:
      'Karena titik kontak $P$ diam sesaat ($v_P = 0$), sehingga gaya gesek statis $f_s$ tidak melakukan usaha disipatif ($W_{f_s} = 0$).',
    backFormula: 'MgH = \\frac{1}{2}(1+c)Mv^2 \\implies v = \\sqrt{\\frac{2gH}{1+c}}',
    keyTakeaway: 'Jika benda slip, gesekan menjadi kinetis $f_k$ dan energi mekanik tidak lagi kekal.',
  },
  {
    id: 'fc-13',
    category: 'Elastisitas',
    kind: 'Konsep',
    frontPrompt: 'Pada kurva Stress–Strain, apa makna fisis daerah $a\\text{–}b$, titik $c$, dan titik $d$?',
    backAnswer:
      '**$a\\text{–}b$**: daerah linear elastis (Hukum Hooke berlaku); **$c$**: *Yield strength* (awal deformasi permanen); **$d$**: *Ultimate strength / fracture* (patah).',
    backFormula: '\\frac{F}{A} = E\\frac{\\Delta L}{L}',
    keyTakeaway: 'Di luar batas elastis $b$, bahan tidak kembali ke panjang awal saat beban dilepas.',
  },
  {
    id: 'fc-14',
    category: 'Elastisitas',
    kind: 'Hitung Cepat',
    frontPrompt:
      'Jika jari-jari kawat silinder digandakan ($2r$) dengan $F, L_0, Y$ tetap, bagaimana perubahan pertambahan panjang $\\Delta L$?',
    backAnswer: 'Menggandakan $r$ memperbesar luas penampang $4\\times$, sehingga **$\\Delta L$ mengecil menjadi $\\frac{1}{4}\\times$**!',
    backFormula: '\\Delta L = \\frac{FL_0}{\\pi r^2 Y} \\propto \\frac{1}{r^2}',
    keyTakeaway: 'Waspada tertukar jari-jari $r$ dengan diameter $d$!',
  },
  {
    id: 'fc-15',
    category: 'Osilasi (GHS)',
    kind: 'Jebakan UAS',
    frontPrompt:
      'Pada $x(t)=x_m\\cos(\\omega t+\\varphi_0)$, saat $t=0$ benda di $x=0$ bergerak dengan laju maksimum ke arah $x$-NEGATIF. Berapa $\\varphi_0$?',
    backAnswer: '$v(0) = -\\omega x_m\\sin\\varphi_0 = -v_{\\max} \\implies \\sin\\varphi_0 = +1 \\implies$ **$\\varphi_0 = +\\frac{\\pi}{2}\\text{ rad}$**.',
    backFormula: 'x(t) = x_m\\cos\\!\\left(\\omega t + \\frac{\\pi}{2}\\right)',
    keyTakeaway: 'Sudut fasa positif $+\\pi/2$ menggeser kurva kosinus ke kiri.',
  },
  {
    id: 'fc-16',
    category: 'Osilasi (GHS)',
    kind: 'Hitung Cepat',
    frontPrompt:
      'Berapa periode bandul fisis berupa batang homogen panjang $l_r$ yang digantung pada salah satu ujungnya?',
    backAnswer: 'Dengan $I = \\frac{1}{3}ml_r^2$ dan jarak poros–COM $l = l_r/2$:',
    backFormula: 'T = 2\\pi\\sqrt{\\frac{I}{lmg}} = 2\\pi\\sqrt{\\frac{2l_r}{3g}}',
    keyTakeaway: 'Periode batang ujung setara bandul sederhana sepanjang $\\frac{2}{3}l_r$.',
  },
  {
    id: 'fc-17',
    category: 'Osilasi (GHS)',
    kind: 'Errata & Detail',
    frontPrompt: 'Sebutkan batas 3 rezim redaman GHS dan tanda yang benar di dalam akar solusi *overdamping*!',
    backAnswer:
      'Ambang: $b_c = 2\\sqrt{mk}$ (*underdamped* $<$, *critical* $=$, *overdamped* $>$). Akar *overdamping* wajib bertanda **minus** (bukan `+`)!',
    backFormula: '\\sigma_{1,2} = -\\frac{b}{2m} \\pm \\sqrt{\\frac{b^2}{4m^2} - \\frac{k}{m}}',
    keyTakeaway: 'Tanda `+` di dalam akar akan menghasilkan eksponen positif (solusi meledak tak fisis).',
  },
  {
    id: 'fc-18',
    category: 'Gelombang Mekanik',
    kind: 'Jebakan UAS',
    frontPrompt:
      'Pada gelombang sinusoidal berjalan di atas tali, di posisi $y$ manakah energi potensial elastis elemen $dm$ bernilai MAKSIMUM?',
    backAnswer:
      'Di **$y = 0$** (kemiringan tali paling curam = regangan terbesar), bersamaan dengan energi kinetik yang juga maksimum di $y = 0$!',
    backFormula: 'P_{\\text{avg}} = 2\\left(\\frac{dK}{dt}\\right)_{\\text{avg}} = \\frac{1}{2}\\mu v(\\omega y_m)^2',
    keyTakeaway: 'Di puncak $y = \\pm y_m$, baik KE maupun PE elemen tali berjalan sama-sama NOL.',
  },
  {
    id: 'fc-19',
    category: 'Gelombang Mekanik',
    kind: 'Jebakan UAS',
    frontPrompt:
      'Mengapa posisi antinode bisa berupa $x = n\\frac{\\lambda}{2}$ pada satu soal, tapi $x = (2n+1)\\frac{\\lambda}{4}$ pada soal lain?',
    backAnswer:
      'Bergantung fungsi superposisinya! Penjumlahan **kosinus** memberi $2y_m\\cos(kx)\\cos(\\omega t)$ ($x=0$ perut), sedangkan penjumlahan **sinus** memberi $2y_m\\sin(kx)\\cos(\\omega t)$ ($x=0$ simpul)!',
    backFormula: '\\Delta x_{\\text{perut-perut}} = \\Delta x_{\\text{simpul-simpul}} = \\frac{\\lambda}{2}',
    keyTakeaway: 'Selalu turunkan posisi antinode langsung dari $|\\sin(kx)|=1$ atau $|\\cos(kx)|=1$ hasil soal.',
  },
  {
    id: 'fc-20',
    category: 'Gelombang Mekanik',
    kind: 'Konsep',
    frontPrompt:
      'Berapa beda fasa antara simpangan longitudinal bunyi $s(x,t)$ dan variasi tekanan $\\Delta p(x,t)$, serta rumus amplitudo tekanannya?',
    backAnswer: 'Beda fasa **$90^\\circ$ ($\\pi/2$)** (puncak tekanan terjadi di titik simpangan nol).',
    backFormula: '\\Delta p = -B\\frac{\\partial s}{\\partial x} \\implies \\Delta p_m = v\\rho s_m\\omega',
    keyTakeaway: 'Kompresi maksimum ($+\\Delta p_m$) terjadi di daerah partikel bertemu ($s = 0$).',
  },
  {
    id: 'fc-21',
    category: 'Mekanika Fluida',
    kind: 'Jebakan UAS',
    frontPrompt:
      'Mengapa gaya tekan air pada alas silinder (setengah tercelup, $A=10\\text{ cm}^2, h=5\\text{ cm}$) bernilai $100{,}5\\text{ N}$ padahal gaya apungnya hanya $0{,}5\\text{ N}$?',
    backAnswer:
      'Karena gaya tekan alas mencakup **tekanan atmosfer $P_0 = 10^5\\text{ Pa}$** di permukaan terbuka: $P_0 A = 100\\text{ N} + \\rho ghA = 0{,}5\\text{ N} = 100{,}5\\text{ N}$!',
    backFormula: 'F_{\\text{alas}} = (P_0 + \\rho_{\\text{air}} g h) A',
    keyTakeaway: 'Bedakan dengan teliti kapan soal meminta tekanan/gaya absolut vs tekanan gauge!',
  },
  {
    id: 'fc-22',
    category: 'Mekanika Fluida',
    kind: 'Hitung Cepat',
    frontPrompt:
      'Pada bendungan (*dam*) lebar $W$ dengan kedalaman air $D$, tuliskan gaya horizontal $F_h$, torsi $\\tau_h$, dan letak titik kerja efektif $r_{\\text{eff}}$!',
    backAnswer: '**$r_{\\text{eff}} = \\frac{1}{3}D$ diukur KE ATAS dari dasar pivot $O$** (= $\\frac{2}{3}D$ di bawah permukaan air).',
    backFormula: 'F_h = \\frac{1}{2}\\rho g W D^2, \\qquad \\tau_h = \\frac{1}{6}\\rho g W D^3, \\qquad r_{\\text{eff}} = \\frac{1}{3}D',
    keyTakeaway: 'Gaya bendungan dihitung memakai tekanan gauge ($\\rho g y$) karena $P_0$ bekerja di kedua sisi dinding.',
  },
];
