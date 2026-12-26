export type WasteCategoryId =
  | 'plastik'
  | 'kertas'
  | 'logam'
  | 'kaca'
  | 'organik'
  | 'tekstil';

export type AppView =
  | 'beranda'
  | 'setor'
  | 'riwayat'
  | 'saldo'
  | 'edukasi'
  | 'berita'
  | 'profil';

export interface WasteCategory {
  id: WasteCategoryId;
  name: string;
  pricePerKg: number;
  examples: string;
  sortingTip: string;
  accentBg: string;
  accentText: string;
}

export interface Transaction {
  id: string;
  type: 'setor' | 'tarik';
  categoryId?: WasteCategoryId;
  categoryName: string;
  weightKg?: number;
  amount: number;
  date: string;
  time: string;
  unitName: string;
  status: 'Terverifikasi' | 'Selesai';
  photoDataUrl?: string;
  notes?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  content: string[];
  imageVariant: 'community' | 'river' | 'market';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  read: boolean;
}

export interface EducationTopic {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  category: string;
  steps: string[];
  localWisdomNote: string;
}

export interface UserProfile {
  name: string;
  memberId: string;
  village: string;
  rw: string;
  phone: string;
  preferredPayout: 'Tunai Unit BSA' | 'Transfer Bank / DANA' | 'Tukar Sembako Lokal';
}
