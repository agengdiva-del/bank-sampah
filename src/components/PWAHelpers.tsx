import React, { useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'compact' | 'full' }> = ({
  variant = 'full',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={
          variant === 'compact'
            ? 'inline-flex items-center gap-1.5 rounded-xl bg-[#137A3D] hover:bg-[#0F6532] text-white px-3 py-2 text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0'
            : 'w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#137A3D] hover:bg-[#0F6532] text-white px-4 py-2.5 text-[14px] font-bold transition-colors'
        }
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Pasang Aplikasi</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'compact'
              ? 'inline-flex items-center gap-1.5 rounded-xl border border-[#137A3D]/30 bg-[#EDF5EF] text-[#137A3D] px-3 py-2 text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0'
              : 'w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#137A3D]/30 bg-[#EDF5EF] hover:bg-[#E1EFE5] text-[#137A3D] px-4 py-2.5 text-[14px] font-bold transition-colors'
          }
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>Pasang di iPhone / iPad</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4">
            <div className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[17px] font-bold text-[#122619]">
                  Pasang di iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Tutup panduan"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#F1F5F2]"
                >
                  <X className="w-5 h-5 text-[#4E6957]" />
                </button>
              </div>
              <ol className="space-y-2.5 text-[13.5px] text-[#2B4333] leading-relaxed list-decimal list-inside">
                <li>
                  Ketuk tombol <strong>Bagikan (Share)</strong> di bilah bawah Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih <strong>Tambahkan ke Layar Utama</strong>.
                </li>
                <li>
                  Ketuk <strong>Tambah</strong> untuk menampilkan logo Bank Sampah Arjawinangun.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-[#137A3D] text-white text-[14px] font-semibold hover:bg-[#0F6532]"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-4 left-4 right-4 sm:right-auto z-50 flex items-center gap-2 rounded-xl bg-[#92400E] px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Mode Offline — Data tersimpan di perangkat tetap dapat diakses.</span>
    </div>
  );
};
