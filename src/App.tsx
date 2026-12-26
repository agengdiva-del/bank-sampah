import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Coins,
  FileText,
  Home,
  Leaf,
  MapPin,
  Newspaper,
  Recycle,
  User,
} from 'lucide-react';
import { BalanceView } from './components/BalanceView';
import { DepositView } from './components/DepositView';
import { EducationView } from './components/EducationView';
import { HomeView } from './components/HomeView';
import { HistoryView } from './components/HistoryView';
import {
  LogoBankSampah,
  MegaMendungBorder,
  WasteCategoryIcon,
} from './components/LocalIllustrations';
import { NewsListView, NewsReaderModal } from './components/NewsView';
import { NotificationsSheet } from './components/NotificationsSheet';
import { ProfileView } from './components/ProfileView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAHelpers';
import {
  BSA_UNITS,
  INITIAL_NEWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRANSACTIONS,
  INITIAL_USER_PROFILE,
  WASTE_CATEGORIES,
  formatRupiah,
} from './data/bankSampahData';
import { AppView, NewsArticle, NotificationItem, Transaction, UserProfile } from './types';

const STORAGE_KEYS = {
  transactions: 'bsa_arjawinangun_transactions_v1',
  profile: 'bsa_arjawinangun_profile_v1',
  notifications: 'bsa_arjawinangun_notifications_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('beranda');
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadFromStorage(STORAGE_KEYS.transactions, INITIAL_TRANSACTIONS)
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    loadFromStorage(STORAGE_KEYS.profile, INITIAL_USER_PROFILE)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS)
  );
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
    } catch {
      // Ignore storage quota errors (e.g. large optional photos)
    }
  }, [transactions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {
      // Ignore storage errors
    }
  }, [notifications]);

  const balance = useMemo(() => {
    return transactions.reduce((sum, tx) => {
      return tx.type === 'setor' ? sum + tx.amount : sum - tx.amount;
    }, 0);
  }, [transactions]);

  const totalDepositsCount = useMemo(
    () => transactions.filter((t) => t.type === 'setor').length,
    [transactions]
  );

  const totalWeightKg = useMemo(
    () =>
      transactions
        .filter((t) => t.type === 'setor')
        .reduce((sum, t) => sum + (t.weightKg || 0), 0),
    [transactions]
  );

  const formatCurrentDateId = () => {
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const day = String(now.getDate()).padStart(2, '0');
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    return {
      date: `${day} ${month} ${year}`,
      time: `${hours}:${mins} WIB`,
    };
  };

  const handleAddDeposit = (
    payload: Omit<Transaction, 'id' | 'date' | 'time' | 'status'>
  ): Transaction => {
    const { date, time } = formatCurrentDateId();
    const created: Transaction = {
      ...payload,
      id: `TRX-${Date.now().toString().slice(-6)}`,
      date,
      time,
      status: 'Terverifikasi',
    };
    setTransactions((prev) => [created, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Setoran ${created.categoryName} Tercatat`,
        message: `Setoran ${created.weightKg} kg senilai ${formatRupiah(created.amount)} berhasil masuk ke saldo tabungan.`,
        timeAgo: 'Baru saja',
        read: false,
      },
      ...prev,
    ]);
    return created;
  };

  const handleWithdraw = (payload: Omit<Transaction, 'id' | 'date' | 'time' | 'status'>) => {
    const { date, time } = formatCurrentDateId();
    const created: Transaction = {
      ...payload,
      id: `WDR-${Date.now().toString().slice(-6)}`,
      date,
      time,
      status: 'Selesai',
    };
    setTransactions((prev) => [created, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Pencairan Saldo Berhasil',
        message: `${created.categoryName} sebesar ${formatRupiah(created.amount)} telah diproses.`,
        timeAgo: 'Baru saja',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setProfile(INITIAL_USER_PROFILE);
    setNotifications(INITIAL_NOTIFICATIONS);
    window.localStorage.removeItem(STORAGE_KEYS.transactions);
    window.localStorage.removeItem(STORAGE_KEYS.profile);
    window.localStorage.removeItem(STORAGE_KEYS.notifications);
  };

  const desktopNavItems: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'beranda', label: 'Beranda', icon: <Home className="w-5 h-5" /> },
    { id: 'setor', label: 'Setor Sampah', icon: <Recycle className="w-5 h-5" /> },
    { id: 'riwayat', label: 'Riwayat Setoran', icon: <FileText className="w-5 h-5" /> },
    { id: 'saldo', label: 'Saldo Tabungan', icon: <Coins className="w-5 h-5" /> },
    { id: 'edukasi', label: 'Edukasi Lingkungan', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'berita', label: 'Berita & Kegiatan', icon: <Newspaper className="w-5 h-5" /> },
    { id: 'profil', label: 'Profil Nasabah', icon: <User className="w-5 h-5" /> },
  ];

  // Mobile bottom navigation hides on Setor Sampah screen to match Reference Screen 2
  const showMobileBottomBar = activeView !== 'setor';

  return (
    <div className="min-h-screen bg-[#F4F8F5] text-[#172B1E]">
      <div className="max-w-7xl mx-auto lg:px-6 lg:py-6 flex flex-col lg:flex-row gap-6 items-start">
        {/* Desktop Left Navigation Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 sticky top-6 bg-white border border-[#DCEADF] rounded-3xl p-4 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5 px-1">
            <LogoBankSampah className="w-10 h-10 shrink-0" />
            <div className="min-w-0">
              <p className="text-[15px] font-extrabold leading-tight text-[#116634]">
                BANK SAMPAH
                <span className="block">ARJAWINANGUN</span>
              </p>
            </div>
          </div>

          <nav aria-label="Navigasi Utama" className="space-y-1">
            {desktopNavItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#137A3D] text-white shadow-xs'
                      : 'text-[#334D3C] hover:bg-[#EDF5EF] hover:text-[#122619]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Local Cirebon Motif Accent & Member Pill-Free Summary */}
          <div className="pt-2 border-t border-[#E6EEE8] space-y-2.5">
            <MegaMendungBorder className="w-full h-3 text-[#137A3D]/35" />
            <div className="px-1">
              <p className="text-[13px] font-bold text-[#122619] truncate">{profile.name}</p>
              <p className="text-[11.5px] text-[#536B5B] truncate">
                {profile.village} · {profile.memberId}
              </p>
            </div>
            <PWAInstallButton variant="full" />
          </div>
        </aside>

        {/* Center Main App Viewport */}
        <main
          className={`w-full flex-1 lg:max-w-xl mx-auto ${
            activeView === 'beranda'
              ? 'bg-white lg:rounded-3xl lg:border lg:border-[#DCEADF] lg:shadow-xs px-4 pt-3 sm:px-5 sm:pt-4'
              : ''
          } ${showMobileBottomBar ? 'pb-22 lg:pb-6' : 'pb-6'}`}
        >
          {activeView === 'beranda' && (
            <HomeView
              balance={balance}
              news={INITIAL_NEWS}
              notifications={notifications}
              onNavigate={handleNavigate}
              onOpenNotifications={() => setIsNotifOpen(true)}
              onSelectNews={(article) => setSelectedArticle(article)}
            />
          )}

          {activeView === 'setor' && (
            <DepositView
              onBack={() => handleNavigate('beranda')}
              onSubmitDeposit={handleAddDeposit}
              onGoToHistory={() => handleNavigate('riwayat')}
            />
          )}

          {activeView === 'riwayat' && (
            <HistoryView
              transactions={transactions}
              onBack={() => handleNavigate('beranda')}
              onGoToDeposit={() => handleNavigate('setor')}
            />
          )}

          {activeView === 'saldo' && (
            <BalanceView
              balance={balance}
              transactions={transactions}
              onBack={() => handleNavigate('beranda')}
              onWithdraw={handleWithdraw}
            />
          )}

          {activeView === 'edukasi' && (
            <EducationView
              onBack={() => handleNavigate('beranda')}
              onGoToDeposit={() => handleNavigate('setor')}
            />
          )}

          {activeView === 'berita' && (
            <NewsListView
              articles={INITIAL_NEWS}
              onBack={() => handleNavigate('beranda')}
              onSelectArticle={(article) => setSelectedArticle(article)}
            />
          )}

          {activeView === 'profil' && (
            <ProfileView
              profile={profile}
              balance={balance}
              totalDepositsCount={totalDepositsCount}
              onBack={() => handleNavigate('beranda')}
              onUpdateProfile={(next) => setProfile(next)}
              onResetDemo={handleResetDemo}
            />
          )}
        </main>

        {/* Desktop Right Contextual Panel (Prices, Impact & Local Wisdom) */}
        <aside className="hidden xl:flex flex-col w-80 shrink-0 sticky top-6 space-y-4">
          {/* Quick Impact Summary */}
          <div className="bg-white border border-[#DCEADF] rounded-3xl p-4.5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-[#122619]">Daftar Harga Sampah BSA</h2>
              <button
                type="button"
                onClick={() => handleNavigate('setor')}
                className="text-[12.5px] font-semibold text-[#137A3D] hover:underline"
              >
                Setor Sekarang
              </button>
            </div>
            <div className="divide-y divide-[#EFF4F0]">
              {WASTE_CATEGORIES.map((cat) => (
                <div key={cat.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <WasteCategoryIcon category={cat.id} className="w-7 h-7 shrink-0" />
                    <span className="text-[13.5px] font-semibold text-[#1E3325]">{cat.name}</span>
                  </div>
                  <span className="text-[13px] font-bold text-[#137A3D] tabular-nums">
                    {formatRupiah(cat.pricePerKg)}/kg
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Local Arjawinangun Unit Info */}
          <div className="bg-white border border-[#DCEADF] rounded-3xl p-4.5 shadow-xs space-y-2.5">
            <h2 className="text-[15px] font-bold text-[#122619]">Kontribusi Lingkungan Anda</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-[#EDF5EF] rounded-2xl p-3">
                <p className="text-[11.5px] font-medium text-[#476451]">Sampah Terpilah</p>
                <p className="text-lg font-extrabold text-[#122619] tabular-nums">
                  {totalWeightKg.toLocaleString('id-ID', { maximumFractionDigits: 2 })} kg
                </p>
              </div>
              <div className="bg-[#EDF5EF] rounded-2xl p-3">
                <p className="text-[11.5px] font-medium text-[#476451]">Total Setoran</p>
                <p className="text-lg font-extrabold text-[#137A3D] tabular-nums">
                  {totalDepositsCount} kali
                </p>
              </div>
            </div>
            <div className="pt-1 text-[12.5px] text-[#45614F] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#137A3D] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#122619]">{BSA_UNITS[0].name}</p>
                <p>{BSA_UNITS[0].schedule}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Fixed Mobile Bottom Tab Bar (Exact 4 tabs from Reference Screen 1: Beranda, Setor, Riwayat, Profil) */}
      {showMobileBottomBar && (
        <nav
          aria-label="Navigasi Bawah"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2ECE5] pb-safe"
        >
          <div className="max-w-xl mx-auto grid grid-cols-4 h-16 items-center">
            {[
              {
                id: 'beranda' as AppView,
                label: 'Beranda',
                icon: Home,
              },
              {
                id: 'setor' as AppView,
                label: 'Setor',
                icon: Leaf,
              },
              {
                id: 'riwayat' as AppView,
                label: 'Riwayat',
                icon: FileText,
              },
              {
                id: 'profil' as AppView,
                label: 'Profil',
                icon: User,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive =
                activeView === tab.id ||
                (tab.id === 'beranda' &&
                  (activeView === 'saldo' || activeView === 'edukasi' || activeView === 'berita'));

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  className="min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#137A3D]"
                >
                  <Icon
                    className={`w-[22px] h-[22px] ${
                      isActive
                        ? 'text-[#137A3D] fill-[#137A3D]/15 stroke-[2.3]'
                        : 'text-[#667B6D] stroke-[1.9]'
                    }`}
                  />
                  <span
                    className={`text-[11px] leading-none tracking-tight ${
                      isActive ? 'font-bold text-[#137A3D]' : 'font-medium text-[#5A6E61]'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Interactive Modals / Sheets */}
      <NotificationsSheet
        isOpen={isNotifOpen}
        notifications={notifications}
        onClose={() => setIsNotifOpen(false)}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
      />

      <NewsReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <OfflineIndicator />
    </div>
  );
}
