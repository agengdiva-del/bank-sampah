import React, { useRef, useState } from 'react';
import { ArrowLeft, Camera, CheckCircle2, Recycle, Scale, X } from 'lucide-react';
import { BSA_UNITS, WASTE_CATEGORIES, formatRupiah } from '../data/bankSampahData';
import { Transaction, WasteCategoryId } from '../types';
import { SetorBoothIllustration, WasteCategoryIcon } from './LocalIllustrations';

interface DepositViewProps {
  onBack: () => void;
  onSubmitDeposit: (tx: Omit<Transaction, 'id' | 'date' | 'time' | 'status'>) => Transaction;
  onGoToHistory: () => void;
}

export const DepositView: React.FC<DepositViewProps> = ({
  onBack,
  onSubmitDeposit,
  onGoToHistory,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<WasteCategoryId | null>(null);
  const [weightInput, setWeightInput] = useState<string>('');
  const [selectedUnit, setSelectedUnit] = useState<string>(BSA_UNITS[0].name);
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [photoName, setPhotoName] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [receipt, setReceipt] = useState<Transaction | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedCategory = WASTE_CATEGORIES.find((c) => c.id === selectedCategoryId) || null;
  const parsedWeight = parseFloat(weightInput.replace(',', '.'));
  const validWeight = !Number.isNaN(parsedWeight) && parsedWeight > 0 ? parsedWeight : 0;
  const estimatedValue = selectedCategory ? Math.round(validWeight * selectedCategory.pricePerKg) : 0;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory) {
      setErrorMessage('Pilih jenis sampah terlebih dahulu.');
      return;
    }
    if (validWeight <= 0) {
      setErrorMessage('Masukkan berat sampah yang valid (minimal 0.1 kg).');
      return;
    }
    setErrorMessage('');

    const created = onSubmitDeposit({
      type: 'setor',
      categoryId: selectedCategory.id,
      categoryName: selectedCategory.name,
      weightKg: Number(validWeight.toFixed(2)),
      amount: estimatedValue,
      unitName: selectedUnit,
      photoDataUrl: photoPreview,
      notes: `Setoran ${selectedCategory.name} (${validWeight} kg)`,
    });

    setReceipt(created);
    setSelectedCategoryId(null);
    setWeightInput('');
    setPhotoPreview(undefined);
    setPhotoName('');
  };

  return (
    <div className="bg-white rounded-none sm:rounded-3xl overflow-hidden sm:border sm:border-[#DCEADF] sm:shadow-sm">
      {/* Green Header Bar (Exact match to Reference Screen 2) */}
      <header className="bg-[#137A3D] text-white px-4 py-3.5 flex items-center gap-3 sticky top-0 z-20">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke Beranda"
          className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full hover:bg-white/15 active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-white"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-[19px] font-bold tracking-tight">Setor Sampah</h1>
      </header>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Motivational Banner */}
        <div className="bg-[#EBF5EE] border border-[#D4E8DA] rounded-xl px-4 py-3 flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-full bg-[#D9ECDF] flex items-center justify-center shrink-0">
            <Recycle className="w-5 h-5 text-[#137A3D]" />
          </div>
          <p className="text-[13.5px] font-medium text-[#183823] leading-snug">
            Sampah dipilah, nilai bertambah, lingkungan pun terjaga.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pilih Jenis Sampah (3x2 grid) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-[16px] font-bold text-[#122619]">Pilih Jenis Sampah</label>
              {selectedCategory && (
                <span className="text-[12px] font-semibold text-[#137A3D] tabular-nums">
                  {formatRupiah(selectedCategory.pricePerKg)}/kg
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {WASTE_CATEGORIES.map((category) => {
                const isSelected = selectedCategoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategoryId(category.id);
                      setErrorMessage('');
                    }}
                    aria-pressed={isSelected}
                    className={`rounded-xl py-3 px-2 flex flex-col items-center justify-center gap-1.5 transition-all active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#137A3D] ${
                      isSelected
                        ? 'bg-[#EAF5EE] border-2 border-[#137A3D] shadow-sm'
                        : 'bg-[#FAFBFB] hover:bg-[#F3F7F4] border border-[#E4EAE5]'
                    }`}
                  >
                    <WasteCategoryIcon category={category.id} className="w-12 h-12" />
                    <span
                      className={`text-[13.5px] font-semibold ${
                        isSelected ? 'text-[#137A3D]' : 'text-[#1E3325]'
                      }`}
                    >
                      {category.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedCategory && (
              <div className="bg-[#F6FAF7] border border-[#DCEADF] rounded-xl px-3.5 py-2.5 text-[12.5px] text-[#324D3B] space-y-0.5">
                <p>
                  <span className="font-semibold text-[#137A3D]">Contoh:</span> {selectedCategory.examples}
                </p>
                <p className="text-[#4F6857]">{selectedCategory.sortingTip}</p>
              </div>
            )}
          </div>

          {/* Berat Sampah */}
          <div className="space-y-2">
            <label htmlFor="weight-input" className="block text-[16px] font-bold text-[#122619]">
              Berat Sampah
            </label>
            <div className="relative flex items-center bg-[#FAFBFB] border border-[#DCE4DF] focus-within:border-[#137A3D] focus-within:ring-2 focus-within:ring-[#137A3D]/15 rounded-xl px-3.5 py-3 transition-all">
              <Scale className="w-5 h-5 text-[#5D6F63] shrink-0 mr-3" />
              <input
                id="weight-input"
                type="number"
                inputMode="decimal"
                step="0.1"
                min="0.1"
                placeholder="Masukkan berat (kg)"
                value={weightInput}
                onChange={(e) => {
                  setWeightInput(e.target.value);
                  setErrorMessage('');
                }}
                className="w-full bg-transparent text-[15px] font-medium text-[#122619] placeholder:text-[#78887D] focus:outline-none tabular-nums"
              />
              <span className="text-[14px] font-semibold text-[#4D6354] ml-2 shrink-0">kg</span>
            </div>

            {/* Quick weight buttons for easy thumb input */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {[0.5, 1, 2, 5, 10].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setWeightInput(String(preset));
                    setErrorMessage('');
                  }}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-semibold bg-[#F0F5F1] hover:bg-[#E2EFE6] text-[#1D4B2C] transition-colors tabular-nums"
                >
                  {preset} kg
                </button>
              ))}
            </div>
          </div>

          {/* Foto Sampah (Opsional) */}
          <div className="space-y-2">
            <label className="block text-[16px] font-bold text-[#122619]">
              Foto Sampah <span className="font-normal text-[#687C6E]">(Opsional)</span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoChange}
              className="hidden"
            />

            {photoPreview ? (
              <div className="relative rounded-xl border border-[#DCE4DF] bg-[#FAFBFB] p-2.5 flex items-center gap-3">
                <img
                  src={photoPreview}
                  alt="Pratinjau foto sampah"
                  className="w-16 h-16 rounded-lg object-cover shrink-0 border border-[#DCE4DF]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-semibold text-[#122619] truncate">
                    {photoName || 'Foto terlampir'}
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[12px] font-semibold text-[#137A3D] hover:underline mt-0.5"
                  >
                    Ganti Foto
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoPreview(undefined);
                    setPhotoName('');
                  }}
                  aria-label="Hapus foto"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#5D6F63] hover:bg-[#EDF2EE]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full min-h-[48px] bg-[#FAFBFB] hover:bg-[#F3F7F4] border border-[#DCE4DF] rounded-xl px-3.5 py-3 flex items-center justify-between text-[#172B1E] transition-colors focus-visible:outline-2 focus-visible:outline-[#137A3D]"
              >
                <Camera className="w-5 h-5 text-[#5D6F63] shrink-0" />
                <span className="text-[14.5px] font-medium text-[#2A3F31] flex-1 text-center pr-5">
                  Ambil Foto
                </span>
              </button>
            )}
          </div>

          {/* Unit Penyetoran Selector (Compact) */}
          <div className="space-y-1.5">
            <label htmlFor="unit-select" className="block text-[13px] font-semibold text-[#3C5645]">
              Lokasi Unit Bank Sampah
            </label>
            <select
              id="unit-select"
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value)}
              className="w-full bg-[#FAFBFB] border border-[#DCE4DF] rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-[#172B1E] focus:outline-none focus:border-[#137A3D]"
            >
              {BSA_UNITS.map((u) => (
                <option key={u.name} value={u.name}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          {/* Live Estimation Strip */}
          {selectedCategory && validWeight > 0 && (
            <div className="bg-[#EDF5EF] border border-[#CFE4D5] rounded-xl px-4 py-2.5 flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#2A4934]">
                Estimasi Tambahan Saldo
              </span>
              <span className="text-[16px] font-extrabold text-[#137A3D] tabular-nums">
                + {formatRupiah(estimatedValue)}
              </span>
            </div>
          )}

          {errorMessage && (
            <p role="alert" className="text-[13px] font-medium text-[#C5221F] bg-[#FCE8E6] px-3.5 py-2.5 rounded-xl">
              {errorMessage}
            </p>
          )}

          {/* Simpan Setoran CTA Button */}
          <button
            type="submit"
            className="w-full min-h-[48px] bg-[#137A3D] hover:bg-[#0F6532] active:scale-[0.99] text-white text-[16px] font-bold py-3.5 rounded-xl shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137A3D]"
          >
            Simpan Setoran
          </button>
        </form>

        {/* Bottom Local Arjawinangun Illustration */}
        <div className="pt-1">
          <SetorBoothIllustration />
        </div>
      </div>

      {/* Receipt Confirmation Modal */}
      {receipt && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-14 h-14 rounded-full bg-[#E6F4EA] flex items-center justify-center text-[#137A3D]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-extrabold text-[#122619]">Setoran Berhasil Disimpan!</h2>
              <p className="text-[13.5px] text-[#4C6555]">
                Matur kesuwun, warga Arjawinangun. Tabungan sampah Anda telah bertambah.
              </p>
            </div>

            <div className="bg-[#F5F9F6] border border-[#DCEADF] rounded-2xl p-4 space-y-2.5 text-[13.5px]">
              <div className="flex justify-between">
                <span className="text-[#5A7261]">Nomor Bukti</span>
                <span className="font-bold text-[#122619] tabular-nums">{receipt.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A7261]">Jenis Sampah</span>
                <span className="font-semibold text-[#122619]">{receipt.categoryName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A7261]">Berat</span>
                <span className="font-semibold text-[#122619] tabular-nums">{receipt.weightKg} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A7261]">Unit BSA</span>
                <span className="font-semibold text-[#122619] text-right max-w-[60%] truncate">
                  {receipt.unitName}
                </span>
              </div>
              <div className="border-t border-[#DCEADF] pt-2 flex justify-between items-center">
                <span className="font-semibold text-[#2A4934]">Total Nilai</span>
                <span className="text-lg font-extrabold text-[#137A3D] tabular-nums">
                  + {formatRupiah(receipt.amount)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="min-h-[44px] rounded-xl border border-[#CEDFD3] text-[#1D4B2C] font-semibold text-[14px] hover:bg-[#F4F8F5]"
              >
                Setor Lagi
              </button>
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onGoToHistory();
                }}
                className="min-h-[44px] rounded-xl bg-[#137A3D] text-white font-semibold text-[14px] hover:bg-[#0F6532]"
              >
                Lihat Riwayat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
