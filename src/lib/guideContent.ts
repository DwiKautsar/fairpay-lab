export interface GuideDeveloper {
  name: string;
  nim: string;
  role: string;
  initials: string;
  accentHex: string;
  bgHex: string;
  borderHex: string;
  summary: string;
}

export interface GuideStep {
  number: string;
  title: string;
  description: string;
}

export interface GuideModule {
  number: string;
  tabName: string;
  subtitle: string;
  description: string;
  tip: string;
}

export interface GuideFeature {
  title: string;
  description: string;
}

export const GUIDE_PDF_PATH = '/Buku_Panduan_FairPay.pdf';
export const GUIDE_PDF_FILENAME = 'Buku_Panduan_FairPay.pdf';

export const GUIDE_META = {
  title: 'Buku Panduan Pengguna',
  productName: 'FairPay',
  productTagline: 'HR Equity Auditor',
  subtitle:
    'Panduan singkat memakai FairPay untuk memeriksa kewajaran gaji karyawan secara objektif berbasis data dan uji statistika.',
  edition: 'Edisi 2026',
  groupName: 'Kelompok Gemini Stats 5A',
  courseName: 'Probabilitas dan Statistika',
  pageCount: 6,
};

export const GUIDE_INTRO = {
  heading: 'Mengenal FairPay',
  body: 'FairPay membantu tim HR, pengelola kompensasi, dan mahasiswa memeriksa apakah struktur gaji di sebuah organisasi sudah adil secara angka, bukan sekadar asumsi. Anda cukup memilih data bawaan atau mengunggah berkas gaji, lalu FairPay otomatis menjalankan uji statistika dan menampilkan grafiknya. Seluruh proses berjalan langsung di peramban sehingga kerahasiaan data tetap terjaga.',
};

export const GUIDE_QUICK_STEPS: GuideStep[] = [
  {
    number: '01',
    title: 'Pilih atau unggah data gaji',
    description:
      'Buka panel kiri di dashboard, lalu pilih salah satu dataset publik bawaan atau klik Unggah CSV / Excel untuk memakai data perusahaan Anda sendiri.',
  },
  {
    number: '02',
    title: 'Sesuaikan kolom dan mata uang',
    description:
      'FairPay mengenali kolom gaji, kelompok, pengalaman kerja, divisi, serta mata uang secara otomatis. Anda dapat mengubahnya kapan saja lewat tombol Filter di bilah atas.',
  },
  {
    number: '03',
    title: 'Baca diagnosis dan simpan laporan',
    description:
      'Telusuri lima menu analisis di sisi kiri untuk melihat hasil uji dan simulasi kebijakan. Jika sudah selesai, klik Ekspor laporan untuk mengunduh berkas Excel atau CSV.',
  },
];

export const GUIDE_DATA_SUPPORT = {
  builtinTitle: 'Dua Dataset Bawaan',
  builtinBody:
    'Tersedia data Glassdoor Pay Gap (1.000 baris) dan Employee Salary & Exp (375 baris) agar Anda bisa langsung mencoba seluruh fitur tanpa menyiapkan file terlebih dahulu.',
  uploadTitle: 'Impor Mandiri & Template',
  uploadBody:
    'Mendukung berkas CSV, XLSX, dan XLS. Baris bernilai kosong dibersihkan otomatis sebelum dihitung, dan tersedia template Excel 9 kolom berisi contoh data siap pakai.',
};

export const GUIDE_MODULES: GuideModule[] = [
  {
    number: '01',
    tabName: 'Ringkasan',
    subtitle: 'Gambaran besar kondisi gaji',
    description:
      'Menampilkan empat angka utama, yaitu jumlah data valid, median gaji, selisih antarkelompok, dan rentang sebaran. Di bawahnya tersedia grafik rata rata per divisi, status tiga mesin uji, dan akses melihat data mentah.',
    tip: 'Klik salah satu kartu status uji di bagian bawah untuk langsung melompat ke rincian pengujiannya.',
  },
  {
    number: '02',
    tabName: 'Normalitas',
    subtitle: 'Uji Shapiro Wilk & QQ Plot',
    description:
      'Memeriksa apakah sebaran gaji membentuk pola wajar atau miring akibat nilai gaji yang terlalu tinggi di puncak. Grafik histogram dan QQ Plot membantu Anda melihat posisi data ekstrem secara jelas.',
    tip: 'Jika status masih tidak normal, aktifkan sakelar Transformasi Log Natural agar pola sebaran lebih mudah dianalisis.',
  },
  {
    number: '03',
    tabName: 'Homogenitas',
    subtitle: 'Uji Levene antar kelompok',
    description:
      'Membandingkan kestabilan rentang gaji antarkelompok, misalnya antara gender atau antar divisi. Grafik sebaran dan rasio varians memperlihatkan kelompok mana yang rentangnya terlalu lebar.',
    tip: 'Nilai probabilitas p di atas 0,05 menandakan variasi gaji antarkelompok sudah seragam dan konsisten.',
  },
  {
    number: '04',
    tabName: 'Linearitas',
    subtitle: 'Regresi Linear vs Kuadratik',
    description:
      'Mengukur seberapa selaras kenaikan gaji terhadap bertambahnya pengalaman kerja. FairPay membandingkan garis lurus dan garis lengkung lewat Uji F Deviasi untuk mendeteksi titik jenuh karier.',
    tip: 'Jika garis kuadratik melandai di tahun kerja senior, artinya kenaikan gaji mulai melambat pada masa kerja tinggi.',
  },
  {
    number: '05',
    tabName: 'Simulasi',
    subtitle: 'Lab Kebijakan & Tawaran Kandidat',
    description:
      'Tempat menguji kebijakan gaji baru secara aman di memori tanpa mengubah data asli. Geser pengatur subsidi gaji bawah dan bonus loyalitas untuk melihat dampaknya terhadap anggaran serta hasil uji statistik.',
    tip: 'Gunakan Kalkulator Tawaran Kandidat di bagian bawah untuk menentukan rentang gaji adil bagi pelamar baru berdasarkan pengalaman.',
  },
];

export const GUIDE_READING_RULE = {
  title: 'Cara cepat membaca angka probabilitas (p)',
  passLabel: 'p > 0,05 · Lolos / Wajar',
  passText:
    'Data mengikuti pola yang diharapkan, baik sebaran normal, variasi antarkelompok yang setara, maupun pertumbuhan gaji yang lurus.',
  failLabel: 'p <= 0,05 · Perlu Perhatian',
  failText:
    'Ada ketimpangan, kemiringan sebaran, atau pola lengkung yang cukup kuat sehingga layak ditindaklanjuti pada menu Simulasi.',
};

export const GUIDE_FEATURES: GuideFeature[] = [
  {
    title: 'Filter & Pemetaan Kolom',
    description:
      'Saring data berdasarkan divisi atau kelompok tertentu, sesuaikan kolom target, serta ganti satuan mata uang mulai dari Rupiah (IDR), Dolar (USD), hingga delapan mata uang internasional lainnya.',
  },
  {
    title: 'Transparansi Rumus',
    description:
      'Klik ikon informasi di samping angka statistik mana pun untuk membuka rumus matematis beserta penjelasan singkat simbolnya secara langsung.',
  },
  {
    title: 'Ekspor Laporan Lengkap',
    description:
      'Unduh laporan Excel berisi lima lembar terformat dan empat diagram statistik siap presentasi, ekspor data lengkap berformat CSV, atau unduh template Excel 9 kolom.',
  },
];

export const GUIDE_DEVELOPERS: GuideDeveloper[] = [
  {
    name: 'Mohamad Firdiansyah',
    nim: '2402041',
    role: 'UI/UX Driven',
    initials: 'MF',
    accentHex: '#1562FF',
    bgHex: '#EEF4FF',
    borderHex: '#CFE0FF',
    summary:
      'Merancang antarmuka, pengalaman pengguna, dan sistem visual FairPay agar analisis statistik terasa ringkas dan nyaman dibaca.',
  },
  {
    name: 'Ikbal Miftahudin',
    nim: '2401426',
    role: 'QA & Dataset',
    initials: 'IM',
    accentHex: '#047857',
    bgHex: '#ECFDF5',
    borderHex: '#C6F1E0',
    summary:
      'Menyiapkan dan memvalidasi dataset audit, menguji keandalan setiap alur aplikasi, serta memastikan ketepatan hasil uji statistik di berbagai ukuran layar.',
  },
  {
    name: 'Dwi Raysah Anandifa Kautsar',
    nim: '2401300',
    role: 'Product Manager',
    initials: 'DR',
    accentHex: '#3730A3',
    bgHex: '#F1F2FF',
    borderHex: '#D7DAFF',
    summary:
      'Menyusun arah produk, kebutuhan fitur audit kompensasi, dan keselarasan alur kerja agar relevan dengan praktik HR.',
  },
];

export const GUIDE_LECTURER = {
  name: 'Dr. Muh. Asriadi AM, S.Pd., M.Pd.',
  roleLabel: 'Dosen Pengampu',
  course: 'Mata Kuliah Probabilitas dan Statistika',
  note: 'Pembimbing akademik dalam perancangan metodologi pengujian statistika dan validasi interpretasi analisis pada aplikasi FairPay.',
};

export function collectGuideAllStrings(): string[] {
  return [
    GUIDE_META.title,
    GUIDE_META.productName,
    GUIDE_META.productTagline,
    GUIDE_META.subtitle,
    GUIDE_META.edition,
    GUIDE_META.groupName,
    GUIDE_META.courseName,
    GUIDE_INTRO.heading,
    GUIDE_INTRO.body,
    ...GUIDE_QUICK_STEPS.flatMap((s) => [s.title, s.description]),
    GUIDE_DATA_SUPPORT.builtinTitle,
    GUIDE_DATA_SUPPORT.builtinBody,
    GUIDE_DATA_SUPPORT.uploadTitle,
    GUIDE_DATA_SUPPORT.uploadBody,
    ...GUIDE_MODULES.flatMap((m) => [m.tabName, m.subtitle, m.description, m.tip]),
    GUIDE_READING_RULE.title,
    GUIDE_READING_RULE.passLabel,
    GUIDE_READING_RULE.passText,
    GUIDE_READING_RULE.failLabel,
    GUIDE_READING_RULE.failText,
    ...GUIDE_FEATURES.flatMap((f) => [f.title, f.description]),
    ...GUIDE_DEVELOPERS.flatMap((d) => [d.name, d.nim, d.role, d.summary]),
    GUIDE_LECTURER.name,
    GUIDE_LECTURER.roleLabel,
    GUIDE_LECTURER.course,
    GUIDE_LECTURER.note,
  ];
}
