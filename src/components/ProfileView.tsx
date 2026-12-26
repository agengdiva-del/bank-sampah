import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, MapPin, RotateCcw, User } from 'lucide-react';
import { ARJAWINANGUN_VILLAGES, BSA_UNITS, formatRupiah } from '../data/bankSampahData';
import { UserProfile } from '../types';
import { LogoBankSampah } from './LocalIllustrations';
import { PWAInstallButton } from './PWAHelpers';

interface ProfileViewProps {
  profile: UserProfile;
  balance: number;
  totalDepositsCount: number;
  onBack: () => void;
  onUpdateProfile: (next: UserProfile) => void;
  onResetDemo: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  balance,
  totalDepositsCount,
  onBack,
  onUpdateProfile,
  onResetDemo,
}) => {
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(form);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="bg-white rounded-none sm:rounded-3xl overflow-hidden sm:border sm:border-[#DCEADF] sm:shadow-sm">
      <header className="bg-[#137A3D] text-white px-4 py-3.5 flex items-center gap-3 sticky top-0 z-20">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali"
          className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full hover:bg-white/15"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-[19px] font-bold tracking-tight">Profil Nasabah</h1>
      </header>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Member Card */}
        <div className="bg-gradient-to-br from-[#137A3D] to-[#0D5B2D] text-white rounded-2xl p-4.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-13 h-13 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <User className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[17px] font-extrabold truncate">{profile.name}</h2>
              <p className="text-[12.5px] text-white/85 tabular-nums">
                ID: {profile.memberId} · {profile.village}
              </p>
              <p className="text-[12px] text-white/80 mt-0.5 tabular-nums">
                {totalDepositsCount}x Setoran · Saldo {formatRupiah(balance)}
              </p>
            </div>
          </div>
        </div>

        {/* Editable Member Info */}
        <form onSubmit={handleSave} className="space-y-3.5">
          <h3 className="text-[15.5px] font-bold text-[#122619]">Data Warga Nasabah</h3>

          <div className="space-y-1">
            <label htmlFor="prof-name" className="text-[12.5px] font-semibold text-[#45614F]">
              Nama Lengkap
            </label>
            <input
              id="prof-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#FAFBFB] border border-[#DCE4DF] focus:border-[#137A3D] rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#122619] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="prof-village" className="text-[12.5px] font-semibold text-[#45614F]">
                Desa di Kec. Arjawinangun
              </label>
              <select
                id="prof-village"
                value={form.village}
                onChange={(e) => setForm({ ...form, village: e.target.value })}
                className="w-full bg-[#FAFBFB] border border-[#DCE4DF] focus:border-[#137A3D] rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#122619] focus:outline-none"
              >
                {ARJAWINANGUN_VILLAGES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="prof-rw" className="text-[12.5px] font-semibold text-[#45614F]">
                Blok / RT / RW
              </label>
              <input
                id="prof-rw"
                type="text"
                value={form.rw}
                onChange={(e) => setForm({ ...form, rw: e.target.value })}
                className="w-full bg-[#FAFBFB] border border-[#DCE4DF] focus:border-[#137A3D] rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#122619] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="prof-phone" className="text-[12.5px] font-semibold text-[#45614F]">
              Nomor WhatsApp
            </label>
            <input
              id="prof-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-[#FAFBFB] border border-[#DCE4DF] focus:border-[#137A3D] rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#122619] tabular-nums focus:outline-none"
            />
          </div>

          {savedToast && (
            <p className="text-[13px] font-medium text-[#137A3D] bg-[#E6F4EA] px-3.5 py-2 rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Data profil nasabah berhasil diperbarui.</span>
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[44px] bg-[#137A3D] hover:bg-[#0F6532] text-white font-bold text-[14.5px] rounded-xl transition-colors"
          >
            Simpan Perubahan Profil
          </button>
        </form>

        {/* Direktori Unit BSA Arjawinangun */}
        <div className="space-y-2.5 pt-1">
          <h3 className="text-[15.5px] font-bold text-[#122619]">
            Lokasi Unit Bank Sampah Arjawinangun
          </h3>
          <div className="space-y-2.5">
            {BSA_UNITS.map((unit) => (
              <div
                key={unit.name}
                className="border border-[#E2ECE5] rounded-2xl p-3.5 bg-[#FAFDFB] space-y-1"
              >
                <div className="flex items-center gap-2 text-[14px] font-bold text-[#122619]">
                  <MapPin className="w-4 h-4 text-[#137A3D] shrink-0" />
                  <span>{unit.name}</span>
                </div>
                <p className="text-[12.5px] text-[#4C6555] pl-6">{unit.address}</p>
                <p className="text-[12px] font-semibold text-[#137A3D] pl-6">{unit.schedule}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Info Aplikasi Mobile & Pasang Aplikasi */}
        <div className="bg-[#EDF5EF] border border-[#DCEADF] rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-3">
            <LogoBankSampah className="w-12 h-12 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-bold text-[#122619]">Bank Sampah Arjawinangun</p>
              <p className="text-[12px] text-[#45614F]">
                Versi 1.0.0 · id.arjawinangun.banksampah
              </p>
            </div>
          </div>
          <PWAInstallButton variant="full" />
        </div>

        {/* Reset to Initial Data */}
        <div className="pt-2 border-t border-[#EDF2EE]">
          <button
            type="button"
            onClick={onResetDemo}
            className="w-full min-h-[42px] border border-[#DCE4DF] hover:bg-[#F6FAF7] text-[#4C6555] font-semibold text-[13px] rounded-xl flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Kembalikan Data Awal (Rp 126.500)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
