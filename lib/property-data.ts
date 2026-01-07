export type PropertyType = 'Rumah' | 'Apartemen' | 'Kamar';

export type Property = {
  id: number;
  slug: string;
  title: string;
  type: PropertyType;
  location: string;
  price: number;
  deposit: number;
  minLease: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  furnished: boolean;
  badge: string;
  images: string[];
  description: string;
  facilities: string[];
};

export const heroImage =
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=80';

export const locations = [
  'Jakarta Selatan',
  'Jakarta Barat',
  'Bandung Utara',
  'Surabaya Pusat',
  'Yogyakarta',
  'Bali - Canggu',
];

export const properties: Property[] = [
  {
    id: 1,
    slug: 'rumah-modern-kemang',
    title: 'Rumah Modern Kemang',
    type: 'Rumah',
    location: 'Kemang, Jakarta Selatan',
    price: 28000000,
    deposit: 56000000,
    minLease: '12 bulan',
    bedrooms: 4,
    bathrooms: 3,
    area: 220,
    furnished: true,
    badge: 'Favorit',
    images: [
      'https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=1200&q=80',
      'https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80',
    ],
    description:
      'Hunian modern dengan taman depan, dapur bersih, dan area keluarga luas. Cocok untuk keluarga muda yang ingin dekat dengan pusat kuliner Kemang.',
    facilities: [
      'Wifi',
      'AC',
      'CCTV',
      'Carport 2 mobil',
      'Ruang kerja',
      'Security 24 jam',
    ],
  },
  {
    id: 2,
    slug: 'apartemen-senopati-view-kota',
    title: 'Apartemen Senopati View Kota',
    type: 'Apartemen',
    location: 'Senopati, Jakarta Selatan',
    price: 18500000,
    deposit: 37000000,
    minLease: '6 bulan',
    bedrooms: 2,
    bathrooms: 2,
    area: 88,
    furnished: true,
    badge: 'Siap Huni',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200&q=80',
    ],
    description:
      'Apartemen premium dengan view skyline, akses cepat ke SCBD, dan fasilitas lengkap seperti gym serta kolam renang.',
    facilities: ['Wifi', 'AC', 'Gym', 'Kolam renang', 'Parking', 'Security'],
  },
  {
    id: 3,
    slug: 'kamar-eksklusif-menteng',
    title: 'Kamar Eksklusif Menteng',
    type: 'Kamar',
    location: 'Menteng, Jakarta Pusat',
    price: 5200000,
    deposit: 5200000,
    minLease: '3 bulan',
    bedrooms: 1,
    bathrooms: 1,
    area: 24,
    furnished: true,
    badge: 'All-in',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80',
    ],
    description:
      'Kamar nyaman di area premium dengan biaya all-in, ideal untuk profesional muda yang ingin tinggal dekat pusat bisnis.',
    facilities: ['Wifi', 'AC', 'Laundry', 'Kitchen pantry', 'CCTV'],
  },
  {
    id: 4,
    slug: 'rumah-keluarga-bintaro',
    title: 'Rumah Keluarga Bintaro',
    type: 'Rumah',
    location: 'Bintaro, Tangerang Selatan',
    price: 16500000,
    deposit: 33000000,
    minLease: '12 bulan',
    bedrooms: 3,
    bathrooms: 2,
    area: 160,
    furnished: false,
    badge: 'Strategis',
    images: [
      'https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=1200&q=80',
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80',
    ],
    description:
      'Rumah keluarga dengan akses tol dan fasilitas sekolah internasional di sekitar kawasan.',
    facilities: ['Carport', 'Taman', 'Security', 'Dekat tol'],
  },
  {
    id: 5,
    slug: 'apartemen-sudirman-suites',
    title: 'Apartemen Sudirman Suites',
    type: 'Apartemen',
    location: 'Sudirman, Jakarta Pusat',
    price: 23000000,
    deposit: 46000000,
    minLease: '12 bulan',
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    furnished: true,
    badge: 'Premium',
    images: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
    ],
    description:
      'Unit premium dengan akses mall terintegrasi dan layanan concierge.',
    facilities: ['Gym', 'Pool', 'Wifi', 'Concierge', 'Parking'],
  },
  {
    id: 6,
    slug: 'kamar-studio-setiabudi',
    title: 'Kamar Studio Setiabudi',
    type: 'Kamar',
    location: 'Setiabudi, Jakarta Selatan',
    price: 4800000,
    deposit: 4800000,
    minLease: '3 bulan',
    bedrooms: 1,
    bathrooms: 1,
    area: 20,
    furnished: true,
    badge: 'Hemat',
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80',
    ],
    description:
      'Studio ringkas dengan akses transportasi publik dan area kerja pribadi.',
    facilities: ['Wifi', 'AC', 'Shared kitchen', 'Laundry'],
  },
  {
    id: 7,
    slug: 'rumah-heritage-bandung',
    title: 'Rumah Heritage Bandung',
    type: 'Rumah',
    location: 'Dago, Bandung',
    price: 14500000,
    deposit: 29000000,
    minLease: '12 bulan',
    bedrooms: 3,
    bathrooms: 2,
    area: 180,
    furnished: false,
    badge: 'Udara Sejuk',
    images: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&q=80',
      'https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=1200&q=80',
    ],
    description:
      'Rumah dengan halaman luas dan udara sejuk, cocok untuk keluarga yang ingin suasana tenang.',
    facilities: ['Taman', 'Carport', 'Dekat sekolah', 'Security'],
  },
  {
    id: 8,
    slug: 'apartemen-family-suite-surabaya',
    title: 'Apartemen Family Suite Surabaya',
    type: 'Apartemen',
    location: 'Surabaya Pusat',
    price: 12500000,
    deposit: 25000000,
    minLease: '6 bulan',
    bedrooms: 2,
    bathrooms: 2,
    area: 90,
    furnished: true,
    badge: 'Best Value',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
    ],
    description:
      'Apartemen keluarga dengan fasilitas lengkap dan akses pusat perbelanjaan.',
    facilities: ['Gym', 'Pool', 'Kids area', 'Parking', 'Security'],
  },
  {
    id: 9,
    slug: 'kamar-stylish-yogyakarta',
    title: 'Kamar Stylish Yogyakarta',
    type: 'Kamar',
    location: 'Sleman, Yogyakarta',
    price: 3200000,
    deposit: 3200000,
    minLease: '3 bulan',
    bedrooms: 1,
    bathrooms: 1,
    area: 18,
    furnished: true,
    badge: 'Cozy',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
    ],
    description:
      'Kamar stylish dengan interior kayu dan akses dekat kampus.',
    facilities: ['Wifi', 'AC', 'Cleaning', 'Shared pantry'],
  },
  {
    id: 10,
    slug: 'rumah-tropis-canggu',
    title: 'Rumah Tropis Canggu',
    type: 'Rumah',
    location: 'Canggu, Bali',
    price: 32000000,
    deposit: 64000000,
    minLease: '12 bulan',
    bedrooms: 4,
    bathrooms: 4,
    area: 260,
    furnished: true,
    badge: 'Eksklusif',
    images: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80',
    ],
    description:
      'Rumah tropis dengan kolam pribadi dan suasana resort.',
    facilities: ['Pool', 'Wifi', 'AC', 'Garden', 'Security'],
  },
  {
    id: 11,
    slug: 'apartemen-pacific-plaza',
    title: 'Apartemen Pacific Plaza',
    type: 'Apartemen',
    location: 'Jakarta Barat',
    price: 14200000,
    deposit: 28400000,
    minLease: '6 bulan',
    bedrooms: 2,
    bathrooms: 1,
    area: 76,
    furnished: false,
    badge: 'City Access',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
    ],
    description:
      'Apartemen dengan akses cepat ke tol dan kawasan perkantoran.',
    facilities: ['Parking', 'Security', 'Gym', 'Minimarket'],
  },
  {
    id: 12,
    slug: 'kamar-nyaman-jakarta-barat',
    title: 'Kamar Nyaman Jakarta Barat',
    type: 'Kamar',
    location: 'Kebon Jeruk, Jakarta Barat',
    price: 3600000,
    deposit: 3600000,
    minLease: '3 bulan',
    bedrooms: 1,
    bathrooms: 1,
    area: 16,
    furnished: true,
    badge: 'Dekat Kampus',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
    ],
    description:
      'Kamar sederhana dengan akses transportasi publik yang mudah.',
    facilities: ['Wifi', 'AC', 'CCTV', 'Shared kitchen'],
  },
];

export const featuredProperties = properties.slice(0, 8);

export const testimonials = [
  {
    name: 'Rizky A.',
    role: 'Karyawan Startup',
    quote:
      'Proses survei cepat dan transparan. Dalam seminggu sudah dapat hunian yang sesuai budget.',
  },
  {
    name: 'Alya S.',
    role: 'Ibu Rumah Tangga',
    quote:
      'Pilihan rumahnya lengkap dan lokasi yang ditawarkan jelas. Timnya responsif.',
  },
  {
    name: 'Dimas K.',
    role: 'Konsultan',
    quote:
      'Suka dengan info fasilitas yang detail. Tidak ada biaya tersembunyi.',
  },
];

export const faqs = [
  {
    question: 'Apakah bisa sewa bulanan?',
    answer:
      'Bisa. Beberapa properti mendukung sewa bulanan, sementara lainnya minimal 6 atau 12 bulan.',
  },
  {
    question: 'Bagaimana proses ajukan survei?',
    answer:
      'Isi formulir ajukan survei, tim kami akan menghubungi Anda untuk konfirmasi jadwal.',
  },
  {
    question: 'Apakah ada biaya admin?',
    answer:
      'Tidak ada biaya admin tambahan. Semua biaya tercantum pada detail properti.',
  },
  {
    question: 'Bisa request furnished?',
    answer:
      'Bisa. Gunakan filter furnished dan pilih properti dengan status siap huni.',
  },
  {
    question: 'Apakah bisa pindah jadwal survei?',
    answer:
      'Bisa. Cukup hubungi tim kami minimal 24 jam sebelum jadwal survei.',
  },
  {
    question: 'Apakah tersedia kontrak resmi?',
    answer:
      'Ya. Semua transaksi disertai kontrak sewa yang jelas dan profesional.',
  },
];
