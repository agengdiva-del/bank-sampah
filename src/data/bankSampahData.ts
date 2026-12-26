import {
  EducationTopic,
  NewsArticle,
  NotificationItem,
  Transaction,
  UserProfile,
  WasteCategory,
} from '../types';

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'plastik',
    name: 'Plastik',
    pricePerKg: 3500,
    examples: 'Botol mineral, gelas plastik, ember pecah, jerigen bersih',
    sortingTip: 'Kosongkan isi, bilas ringan, dan lepaskan label jika memungkinkan.',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
  },
  {
    id: 'kertas',
    name: 'Kertas',
    pricePerKg: 2500,
    examples: 'Kardus bekas, koran, buku tulis, kertas HVS, karton',
    sortingTip: 'Jaga tetap kering, lipat kardus agar rapi dan mudah ditimbang.',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-700',
  },
  {
    id: 'logam',
    name: 'Logam',
    pricePerKg: 12000,
    examples: 'Kaleng minuman aluminium, besi tua, panci bekas, seng',
    sortingTip: 'Pisahkan kaleng aluminium dan besi; pipihkan kaleng agar hemat ruang.',
    accentBg: 'bg-zinc-100',
    accentText: 'text-zinc-700',
  },
  {
    id: 'kaca',
    name: 'Kaca',
    pricePerKg: 1500,
    examples: 'Botol sirup, botol kecap, toples kaca utuh',
    sortingTip: 'Utamakan botol utuh dan bersih agar aman saat pengangkutan.',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
  },
  {
    id: 'organik',
    name: 'Organik',
    pricePerKg: 1000,
    examples: 'Sisa sayuran dapur, kulit buah, daun kering halaman',
    sortingTip: 'Pisahkan dari plastik pembungkus; ideal untuk kompos warga.',
    accentBg: 'bg-green-50',
    accentText: 'text-green-700',
  },
  {
    id: 'tekstil',
    name: 'Tekstil',
    pricePerKg: 2000,
    examples: 'Pakaian bekas layak daur ulang, kain perca konveksi, sprei',
    sortingTip: 'Pastikan kain kering dan tidak berjamur; cocok untuk perca Tegalgubug.',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
  },
];

export const ARJAWINANGUN_VILLAGES = [
  'Desa Arjawinangun',
  'Desa Jungjang',
  'Desa Jungjang Wetan',
  'Desa Kebonturi',
  'Desa Tegalgubug',
  'Desa Tegalgubug Lor',
  'Desa Karangsambung',
  'Desa Rawagatel',
  'Desa Bulak',
  'Desa Sende',
  'Desa Geyongan',
];

export const BSA_UNITS = [
  {
    name: 'Unit Induk Tugu Arjawinangun',
    address: 'Jl. Pahlawan No. 12, Arjawinangun, Kab. Cirebon',
    schedule: 'Senin – Sabtu, 08.00 – 15.00 WIB',
  },
  {
    name: 'Unit RW 04 Desa Jungjang',
    address: 'Balai Warga Blok Kidul, Jungjang, Arjawinangun',
    schedule: 'Rabu & Sabtu, 08.30 – 12.00 WIB',
  },
  {
    name: 'Unit Pasar Sandang Tegalgubug',
    address: 'Area Timur Pasar Tegalgubug, Arjawinangun',
    schedule: 'Selasa & Jumat, 09.00 – 14.00 WIB',
  },
  {
    name: 'Unit Asri Desa Kebonturi',
    address: 'Jl. Ki Hajar Dewantara, Kebonturi, Arjawinangun',
    schedule: 'Kamis & Minggu, 08.00 – 11.30 WIB',
  },
];

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Siti Aminah',
  memberId: 'BSA-AJW-0142',
  village: 'Desa Arjawinangun',
  rw: 'RW 03 / Blok Tengah',
  phone: '0812-2345-6789',
  preferredPayout: 'Tunai Unit BSA',
};

// Total net balance: 35000 + 40000 + 48000 - 30000 + 15000 + 12000 + 6500 = Rp 126.500
export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TRX-261128-01',
    type: 'setor',
    categoryId: 'plastik',
    categoryName: 'Plastik',
    weightKg: 10,
    amount: 35000,
    date: '28 Nov 2026',
    time: '09:15 WIB',
    unitName: 'Unit Induk Tugu Arjawinangun',
    status: 'Terverifikasi',
    notes: 'Botol mineral & gelas plastik bersih',
  },
  {
    id: 'TRX-261124-02',
    type: 'setor',
    categoryId: 'kertas',
    categoryName: 'Kertas',
    weightKg: 16,
    amount: 40000,
    date: '24 Nov 2026',
    time: '10:30 WIB',
    unitName: 'Unit Induk Tugu Arjawinangun',
    status: 'Terverifikasi',
    notes: 'Kardus bekas & buku lama',
  },
  {
    id: 'TRX-261119-03',
    type: 'tarik',
    categoryName: 'Penarikan Tunai Unit BSA',
    amount: 30000,
    date: '19 Nov 2026',
    time: '14:05 WIB',
    unitName: 'Unit Induk Tugu Arjawinangun',
    status: 'Selesai',
    notes: 'Pencairan tabungan tunai untuk kebutuhan rumah tangga',
  },
  {
    id: 'TRX-261115-04',
    type: 'setor',
    categoryId: 'logam',
    categoryName: 'Logam',
    weightKg: 4,
    amount: 48000,
    date: '15 Nov 2026',
    time: '08:50 WIB',
    unitName: 'Unit RW 04 Desa Jungjang',
    status: 'Terverifikasi',
    notes: 'Kaleng minuman & aluminium bekas',
  },
  {
    id: 'TRX-261110-05',
    type: 'setor',
    categoryId: 'kaca',
    categoryName: 'Kaca',
    weightKg: 10,
    amount: 15000,
    date: '10 Nov 2026',
    time: '11:20 WIB',
    unitName: 'Unit Induk Tugu Arjawinangun',
    status: 'Terverifikasi',
    notes: 'Botol sirup & kecap utuh',
  },
  {
    id: 'TRX-261105-06',
    type: 'setor',
    categoryId: 'organik',
    categoryName: 'Organik',
    weightKg: 12,
    amount: 12000,
    date: '05 Nov 2026',
    time: '09:40 WIB',
    unitName: 'Unit Asri Desa Kebonturi',
    status: 'Terverifikasi',
    notes: 'Daun kering & sisa sayuran dapur',
  },
  {
    id: 'TRX-261101-07',
    type: 'setor',
    categoryId: 'tekstil',
    categoryName: 'Tekstil',
    weightKg: 3.25,
    amount: 6500,
    date: '01 Nov 2026',
    time: '13:10 WIB',
    unitName: 'Unit Pasar Sandang Tegalgubug',
    status: 'Terverifikasi',
    notes: 'Kain perca katun bersih',
  },
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Kegiatan Bank Sampah Arjawinangun',
    date: '28 Nov 2026',
    location: 'Alun-Alun & Tugu Arjawinangun',
    summary:
      'Warga antusias ikut serta dalam gerakan pilah sampah untuk lingkungan yang lebih bersih.',
    imageVariant: 'community',
    content: [
      'Puluhan warga dari berbagai desa di Kecamatan Arjawinangun berkumpul di area sekitar Tugu Arjawinangun dalam gerakan pilah sampah rutin akhir bulan.',
      'Kegiatan ini mengajak keluarga untuk memilah botol plastik, kardus, logam, serta kain perca dari rumah sebelum disetorkan ke Unit Induk Bank Sampah Arjawinangun.',
      'Selain menjaga kebersihan saluran air dan jalanan Arjawinangun menjelang musim penghujan, warga juga langsung mendapatkan pencatatan saldo tabungan hijau yang dapat dicairkan sewaktu-waktu atau ditukar kebutuhan pokok.',
    ],
  },
  {
    id: 'news-2',
    title: 'Gerakan Bersih Kali & Saluran Jungjang',
    date: '21 Nov 2026',
    location: 'Desa Jungjang, Arjawinangun',
    summary:
      'Gotong royong Karang Taruna dan nasabah BSA membersihkan sampah plastik di sepanjang aliran sungai.',
    imageVariant: 'river',
    content: [
      'Mengusung semangat gotong royong khas masyarakat Cirebon, warga Desa Jungjang bersama pengurus Bank Sampah Arjawinangun membersihkan bantaran sungai dari sampah rumah tangga.',
      'Sebanyak 145 kg sampah plastik dan botol kaca berhasil dikumpulkan, dipilah, lalu ditimbang bersama agar memiliki nilai ekonomi bagi kas lingkungan RW setempat.',
    ],
  },
  {
    id: 'news-3',
    title: 'Pemanfaatan Perca Kain Pasar Tegalgubug',
    date: '14 Nov 2026',
    location: 'Pasar Sandang Tegalgubug',
    summary:
      'Pelaku UMKM konveksi dan ibu-ibu PKK mengolah sisa kain perca menjadi keset dan tas belanja ramah lingkungan.',
    imageVariant: 'market',
    content: [
      'Sebagai sentra sandang kebanggaan Arjawinangun, kawasan Tegalgubug menghasilkan limbah kain perca setiap hari pasar.',
      'Melalui kategori Setor Tekstil di Bank Sampah Arjawinangun, sisa potongan kain kini ditampung dan disalurkan ke kelompok perajin lokal untuk dijadikan tas belanja pakai ulang dan keset anyam bernilai jual.',
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Setoran Plastik Terverifikasi',
    message: 'Setoran 10 kg Plastik di Unit Induk Tugu telah masuk sebesar Rp 35.000.',
    timeAgo: '2 jam lalu',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Jadwal Penimbangan RW 03',
    message: 'Penimbangan rutin Blok Tengah dibuka besok pukul 08.00 – 12.00 WIB.',
    timeAgo: '1 hari lalu',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Info Harga Logam Naik',
    message: 'Harga beli kaleng aluminium dan logam kini Rp 12.000/kg di seluruh unit BSA.',
    timeAgo: '3 hari lalu',
    read: true,
  },
];

export const EDUCATION_TOPICS: EducationTopic[] = [
  {
    id: 'edu-pilah',
    title: 'Panduan 3 Langkah Pilah Sampah di Rumah',
    subtitle: 'Mulai kebiasaan kecil di dapur & teras agar sampah langsung bernilai tabungan.',
    duration: '3 menit baca',
    category: 'Dasar Pemilahan',
    steps: [
      'Sediakan minimal 2 wadah terpisah di rumah: wadah basah (organik) dan wadah kering (plastik, kertas, logam, kaca).',
      'Bilas ringan botol minuman atau kaleng bekas sebelum disimpan agar tidak mengundang semut atau bau.',
      'Pipihkan botol plastik dan lipat kardus agar lebih ringkas saat dibawa ke unit Bank Sampah Arjawinangun.',
    ],
    localWisdomNote:
      'Budaya "Resik Omah, Tentrem Ati" dimulai dari halaman rumah kita sendiri di Arjawinangun.',
  },
  {
    id: 'edu-kompos',
    title: 'Olah Sampah Dapur Jadi Pupuk Kompos',
    subtitle: 'Cara praktis memanfaatkan sisa sayur dan daun kering halaman tanpa bau.',
    duration: '4 menit baca',
    category: 'Kompos Rumah',
    steps: [
      'Cacah sisa sayuran dan kulit buah menjadi potongan kecil agar lebih cepat terurai.',
      'Campurkan dengan daun kering atau serbuk gergaji dengan perbandingan seimbang (1:1).',
      'Aduk seminggu sekali dalam ember tertutup berlubang udara; dalam 3–4 minggu kompos siap menyuburkan tanaman pekarangan.',
    ],
    localWisdomNote:
      'Kompos hasil olahan warga bisa digunakan untuk penghijauan gang dan kebun gizi desa.',
  },
  {
    id: 'edu-tekstil',
    title: 'Nilai Baru Kain Perca & Tekstil Bekas',
    subtitle: 'Mengubah sisa jahitan konveksi sekitar Tegalgubug menjadi kerajinan bermanfaat.',
    duration: '3 menit baca',
    category: 'Ekonomi Sirkular',
    steps: [
      'Pisahkan kain katun atau kaos bersih dari plastik, kancing tajam, dan sisa benang kusut.',
      'Simpan dalam karung kering dan pastikan tidak terkena air hujan.',
      'Setorkan ke kategori Tekstil di Bank Sampah Arjawinangun untuk disalurkan ke kelompok perajin lokal.',
    ],
    localWisdomNote:
      'Dari sentra sandang Arjawinangun, kita wujudkan sandang yang ramah lingkungan.',
  },
];

export const QUIZ_QUESTIONS = [
  {
    question: 'Botol air mineral bekas sebaiknya diapakan sebelum disetor ke Bank Sampah?',
    options: [
      'Dikosongkan isinya, dibilas ringan, dan dipipihkan',
      'Diisi tanah agar lebih berat saat ditimbang',
      'Dicampur langsung dengan sisa kuah dapur',
    ],
    correctIndex: 0,
    explanation: 'Botol bersih dan pipih menjaga kualitas daur ulang dan memudahkan penyimpanan di unit.',
  },
  {
    question: 'Sisa potongan kain dari usaha konveksi di Tegalgubug masuk kategori apa?',
    options: ['Organik', 'Tekstil', 'Kertas'],
    correctIndex: 1,
    explanation: 'Kain perca dan pakaian bekas bersih masuk kategori Tekstil (Rp 2.000/kg).',
  },
  {
    question: 'Kategori sampah apa yang memiliki nilai tabungan tertinggi per kg di BSA?',
    options: ['Kaca', 'Organik', 'Logam'],
    correctIndex: 2,
    explanation: 'Logam & kaleng aluminium bernilai Rp 12.000/kg di Bank Sampah Arjawinangun.',
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}
