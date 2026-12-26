import React, { useState } from 'react';
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, CheckCircle2, Download, X } from 'lucide-react';
import { formatRupiah } from '../data/bankSampahData';
import { Transaction } from '../types';
import { WasteCategoryIcon } from './LocalIllustrations';

interface HistoryViewProps {
  transactions: Transaction[];
  onBack: () => void;
  onGoToDeposit: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  transactions,
  onBack,
  onGoToDeposit,
}) => {
  const [filter, setFilter] = useState<'semua' | 'setor' | 'tarik'>('semua');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filtered = transactions.filter((t) => {
    if (filter === 'semua') return true;
    return t.type === filter;
  });

  const totalWeight = transactions
    .filter((t) => t.type === 'setor')
    .reduce((sum, t) => sum + (t.weightKg || 0), 0);

  const totalEarned = transactions
    .filter((t) => t.type === 'setor')
    .reduce((sum, t) => sum + t.amount, 0);

  const handleExportCsv = () => {
    const header = ['ID', 'Tanggal', 'Jam', 'Jenis', 'Kategori', 'Berat (kg)', 'Nominal (Rp)', 'Unit', 'Status'];
    const rows = filtered.map((t) => [
      t.id,
      t.date,
      t.time,
      t.type === 'setor' ? 'Setor' : 'Tarik',
      t.categoryName,
      t.weightKg ?? '',
      t.amount,
      t.unitName,
      t.status,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'riwayat-bank-sampah-arjawinangun.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-none sm:rounded-3xl overflow-hidden sm:border sm:border-[#DCEADF] sm:shadow-sm">
      <header className="bg-[#137A3D] text-white px-4 py-3.5 flex items-center justify-between gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali"
            className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full hover:bg-white/15"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[19px] font-bold tracking-tight">Riwayat Setoran</h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            aria-label="Unduh riwayat CSV"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center bg-white/15 hover:bg-white/25 rounded-lg"
            title="Unduh CSV"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onGoToDeposit}
            className="text-[12.5px] font-semibold bg-white/15 hover:bg-white/25 px-3 py-2 rounded-lg whitespace-nowrap shrink-0"
          >
            + Setor Baru
          </button>
        </div>
      </header>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Compact Impact Summary */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#EDF5EF] border border-[#DCEADF] rounded-2xl p-3.5">
            <p className="text-[12px] font-medium text-[#45614F]">Total Sampah Terpilah</p>
            <p className="text-xl font-extrabold text-[#122619] tabular-nums mt-0.5">
              {totalWeight.toLocaleString('id-ID', { maximumFractionDigits: 2 })} kg
            </p>
          </div>
          <div className="bg-[#EDF5EF] border border-[#DCEADF] rounded-2xl p-3.5">
            <p className="text-[12px] font-medium text-[#45614F]">Total Pemasukan Hijau</p>
            <p className="text-xl font-extrabold text-[#137A3D] tabular-nums mt-0.5">
              {formatRupiah(totalEarned)}
            </p>
          </div>
        </div>

        {/* Segmented Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-[#F1F5F2] rounded-xl">
          {[
            { id: 'semua', label: 'Semua' },
            { id: 'setor', label: 'Setor Sampah' },
            { id: 'tarik', label: 'Penarikan' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as 'semua' | 'setor' | 'tarik')}
              className={`flex-1 py-2 px-3 rounded-lg text-[13px] font-semibold transition-all whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-[#122619] shadow-xs'
                  : 'text-[#556B5D] hover:text-[#122619]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Transactions List */}
        {filtered.length === 0 ? (
          <div className="text-center py-10 space-y-2">
            <p className="text-[15px] font-semibold text-[#2E4636]">Belum ada transaksi</p>
            <p className="text-[13px] text-[#647B6C]">
              Mulai setor sampah terpilah untuk menambah saldo tabungan Anda.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#EDF2EE]">
            {filtered.map((tx) => (
              <button
                key={tx.id}
                type="button"
                onClick={() => setSelectedTx(tx)}
                className="w-full text-left py-3.5 px-1 flex items-center justify-between gap-3 hover:bg-[#F8FBF9] rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#F3F8F4] border border-[#E2ECE5] flex items-center justify-center shrink-0">
                    {tx.categoryId ? (
                      <WasteCategoryIcon category={tx.categoryId} className="w-8 h-8" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-[#B45309]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-bold text-[#122619] truncate">
                      {tx.type === 'setor' ? `Setor ${tx.categoryName}` : tx.categoryName}
                    </p>
                    <p className="text-[12px] text-[#5B7263] truncate">
                      {tx.date} · {tx.weightKg ? `${tx.weightKg} kg · ` : ''}
                      {tx.status}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p
                    className={`text-[14.5px] font-extrabold tabular-nums ${
                      tx.type === 'setor' ? 'text-[#137A3D]' : 'text-[#B45309]'
                    }`}
                  >
                    {tx.type === 'setor' ? '+' : '-'} {formatRupiah(tx.amount)}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5B7263]">
                    {tx.type === 'setor' ? (
                      <ArrowDownLeft className="w-3 h-3 text-[#137A3D]" />
                    ) : (
                      <ArrowUpRight className="w-3 h-3 text-[#B45309]" />
                    )}
                    Detail
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Transaction Detail Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-[17px] font-bold text-[#122619]">Bukti Transaksi BSA</h2>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                aria-label="Tutup detail"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#F1F5F2]"
              >
                <X className="w-5 h-5 text-[#4E6957]" />
              </button>
            </div>

            <div className="bg-[#F6FAF7] border border-[#DCEADF] rounded-2xl p-4 space-y-2.5 text-[13.5px]">
              <div className="flex items-center gap-2 text-[#137A3D] font-semibold pb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>{selectedTx.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B7263]">ID Transaksi</span>
                <span className="font-bold text-[#122619] tabular-nums">{selectedTx.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B7263]">Tanggal &amp; Jam</span>
                <span className="font-medium text-[#122619]">
                  {selectedTx.date} · {selectedTx.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B7263]">Kategori</span>
                <span className="font-semibold text-[#122619]">{selectedTx.categoryName}</span>
              </div>
              {selectedTx.weightKg && (
                <div className="flex justify-between">
                  <span className="text-[#5B7263]">Berat</span>
                  <span className="font-semibold text-[#122619] tabular-nums">
                    {selectedTx.weightKg} kg
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="text-[#5B7263] shrink-0">Unit Lokasi</span>
                <span className="font-medium text-[#122619] text-right">{selectedTx.unitName}</span>
              </div>
              {selectedTx.notes && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#5B7263] shrink-0">Catatan</span>
                  <span className="font-medium text-[#122619] text-right">{selectedTx.notes}</span>
                </div>
              )}
              <div className="border-t border-[#DCEADF] pt-2.5 flex justify-between items-center">
                <span className="font-semibold text-[#2A4934]">Nominal</span>
                <span
                  className={`text-lg font-extrabold tabular-nums ${
                    selectedTx.type === 'setor' ? 'text-[#137A3D]' : 'text-[#B45309]'
                  }`}
                >
                  {selectedTx.type === 'setor' ? '+' : '-'} {formatRupiah(selectedTx.amount)}
                </span>
              </div>
            </div>

            {selectedTx.photoDataUrl && (
              <div>
                <p className="text-[12px] font-semibold text-[#5B7263] mb-1.5">Foto Setoran</p>
                <img
                  src={selectedTx.photoDataUrl}
                  alt="Lampiran foto setoran"
                  className="w-full h-40 object-cover rounded-xl border border-[#DCEADF]"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
