import React, { useEffect, useState } from 'react';
import { Bell, BookOpen, ChevronRight, Coins, FileText, Leaf, Recycle } from 'lucide-react';
import { formatRupiah } from '../data/bankSampahData';
import { AppView, NewsArticle, NotificationItem } from '../types';
import {
  HeroBannerScene,
  LogoBankSampah,
  NewsThumbIllustration,
  SproutLeavesGraphic,
} from './LocalIllustrations';

interface HomeViewProps {
  balance: number;
  news: NewsArticle[];
  notifications: NotificationItem[];
  onNavigate: (view: AppView) => void;
  onOpenNotifications: () => void;
  onSelectNews: (article: NewsArticle) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  balance,
  news,
  notifications,
  onNavigate,
  onOpenNotifications,
  onSelectNews,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const featuredNews = news[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % 3);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="space-y-5 pb-4">
      {/* Top Brand Header (Exact match to Reference Screen 1) */}
      <header className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2.5 min-w-0">
          <LogoBankSampah className="w-11 h-11 shrink-0" />
          <div className="min-w-0">
            <h1 className="text-[17px] sm:text-[19px] font-extrabold leading-[1.1] tracking-tight text-[#116634]">
              BANK SAMPAH
              <span className="block">ARJAWINANGUN</span>
            </h1>
            <p className="text-[11px] sm:text-xs font-medium text-[#3B5945] truncate mt-0.5">
              Sampah Hari Ini, Masa Depan Lebih Bersih
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Buka notifikasi"
          className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#172B1E] hover:bg-[#E7F2EA] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-[#137A3D]"
        >
          <Bell className="w-6 h-6 stroke-[1.9]" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#D93025] text-white text-[10px] font-bold flex items-center justify-center leading-none">
              {unreadCount}
            </span>
          )}
        </button>
      </header>

      {/* Hero Banner Carousel */}
      <section aria-label="Sorotan Arjawinangun" className="relative">
        <HeroBannerScene slideIndex={slideIndex} />
        <div className="flex items-center justify-center gap-2 -mt-6 relative z-10 pb-2">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Tampilkan banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-white ${
                slideIndex === idx
                  ? 'w-5 bg-white shadow-sm'
                  : 'w-2 bg-white/60 hover:bg-white/90'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 4 Quick Action Menu Icons */}
      <section aria-label="Menu Utama" className="grid grid-cols-4 gap-2.5 sm:gap-4 pt-1">
        <button
          type="button"
          onClick={() => onNavigate('setor')}
          className="group flex flex-col items-center gap-2 text-center focus-visible:outline-2 focus-visible:outline-[#137A3D] rounded-xl py-1"
        >
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#137A3D] text-white flex items-center justify-center shadow-sm group-hover:bg-[#0F6532] group-active:scale-95 transition-all">
            <Recycle className="w-7 h-7 stroke-[2.1]" />
          </span>
          <span className="text-[12px] sm:text-[13px] font-semibold leading-tight text-[#172B1E]">
            Setor
            <span className="block">Sampah</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('riwayat')}
          className="group flex flex-col items-center gap-2 text-center focus-visible:outline-2 focus-visible:outline-[#1E88E5] rounded-xl py-1"
        >
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1E88E5] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1565C0] group-active:scale-95 transition-all">
            <FileText className="w-7 h-7 stroke-[2.1]" />
          </span>
          <span className="text-[12px] sm:text-[13px] font-semibold leading-tight text-[#172B1E]">
            Riwayat
            <span className="block">Setoran</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('saldo')}
          className="group flex flex-col items-center gap-2 text-center focus-visible:outline-2 focus-visible:outline-[#D99B00] rounded-xl py-1"
        >
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#F4B400] text-white flex items-center justify-center shadow-sm group-hover:bg-[#DE9F00] group-active:scale-95 transition-all">
            <Coins className="w-7 h-7 stroke-[2.1]" />
          </span>
          <span className="text-[12px] sm:text-[13px] font-semibold leading-tight text-[#172B1E]">
            Saldo
            <span className="block">Tabungan</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('edukasi')}
          className="group flex flex-col items-center gap-2 text-center focus-visible:outline-2 focus-visible:outline-[#1D9358] rounded-xl py-1"
        >
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1D9358] text-white flex items-center justify-center shadow-sm group-hover:bg-[#167A48] group-active:scale-95 transition-all">
            <BookOpen className="w-7 h-7 stroke-[2.1]" />
          </span>
          <span className="text-[12px] sm:text-[13px] font-semibold leading-tight text-[#172B1E]">
            Edukasi
            <span className="block">Lingkungan</span>
          </span>
        </button>
      </section>

      {/* Total Saldo Tabungan Card */}
      <button
        type="button"
        onClick={() => onNavigate('saldo')}
        className="w-full text-left bg-[#EDF5EF] hover:bg-[#E4F0E7] active:scale-[0.99] border border-[#DCEADF] rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 transition-all focus-visible:outline-2 focus-visible:outline-[#137A3D]"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-full bg-[#D9ECDF] flex items-center justify-center shrink-0">
            <Leaf className="w-6 h-6 text-[#15803D] fill-[#15803D]" />
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[#3F5947]">Total Saldo Tabungan</p>
            <p className="text-2xl font-extrabold text-[#122619] tabular-nums tracking-tight">
              {formatRupiah(balance)}
            </p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-[#4E6957] shrink-0" />
      </button>

      {/* Local Wisdom Quote Banner */}
      <section
        aria-label="Pesan Kearifan Lokal"
        className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#F3F9F5] via-[#ECF6F0] to-[#E2F1E8] border border-[#D7E8DD] px-5 py-4"
      >
        {/* Subtle foliage wave along bottom */}
        <svg
          viewBox="0 0 400 36"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-7 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0 24 Q30 12 65 20 T135 22 T210 18 T290 22 T360 15 T400 22 V36 H0 Z"
            fill="#86EFAC"
            opacity="0.45"
          />
          <path
            d="M0 28 Q50 18 100 26 T200 24 T300 26 T400 22 V36 H0 Z"
            fill="#4ADE80"
            opacity="0.3"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <p className="text-[14px] sm:text-[15px] font-medium leading-relaxed text-[#183823] max-w-[63%]">
            “Sampah yang dipilah, adalah langkah kecil untuk Arjawinangun yang lebih hijau.”
          </p>
          <div className="flex flex-col items-center text-center shrink-0">
            <SproutLeavesGraphic className="w-14 h-11 -mb-1" />
            <span className="font-script text-[19px] sm:text-[21px] font-bold leading-[1.02] text-[#14532D]">
              Arjawinangun
              <span className="block">Bersih</span>
              <span className="block">Kita Bisa!</span>
            </span>
          </div>
        </div>
      </section>

      {/* Berita & Kegiatan */}
      <section aria-label="Berita dan Kegiatan" className="space-y-3 pt-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[17px] font-bold text-[#122619]">Berita &amp; Kegiatan</h2>
          <button
            type="button"
            onClick={() => onNavigate('berita')}
            className="text-[13px] font-semibold text-[#137A3D] hover:text-[#0E5D2E] py-1 px-2 -mr-2 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Lihat Semua
          </button>
        </div>

        {featuredNews && (
          <button
            type="button"
            onClick={() => onSelectNews(featuredNews)}
            className="w-full text-left bg-white hover:bg-[#FAFDFB] border border-[#E2ECE5] rounded-2xl p-3 flex items-start gap-3.5 shadow-[0_1px_3px_rgba(16,40,24,0.04)] transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#137A3D]"
          >
            <NewsThumbIllustration
              variant={featuredNews.imageVariant}
              className="w-28 h-22 sm:w-32 sm:h-24 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1 py-0.5">
              <h3 className="text-[14px] sm:text-[15px] font-bold text-[#122619] leading-snug line-clamp-2">
                {featuredNews.title}
              </h3>
              <p className="text-[12px] font-medium text-[#5A7261] mt-1">{featuredNews.date}</p>
              <p className="text-[12.5px] text-[#3B5242] leading-snug mt-1.5 line-clamp-2">
                {featuredNews.summary}
              </p>
            </div>
          </button>
        )}
      </section>
    </div>
  );
};
