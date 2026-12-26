import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Coins, ShoppingBag, Wallet } from 'lucide-react';
import { BSA_UNITS, WASTE_CATEGORIES, formatRupiah } from '../data/bankSampahData';
import { Transaction } from '../types';
import { WasteCategoryIcon } from './LocalIllustrations';

interface BalanceViewProps {
  balance: number;
  transactions: Transaction[];
  onBack: () => void;
  onWithdraw: (tx: Omit<Transaction, 'id' | 'date' | 'time' | 'status'>) => void;
}

export const BalanceView: React.FC<BalanceViewProps> = ({
  balance,
  transactions,
  onBack,
  onWithdraw,
}) => {
  const [withdrawAmount, setWithdrawAmount] = useState<string>('25000');
  const [method, setMethod] = useState<'Tunai Unit BSA' | 'Transfer Bank / DANA' | 'Tukar Sembako Lokal'>(
    'Tunai Unit BSA'
  );
  const [error, setError] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  const parsedAmount = parseInt(withdrawAmount.replace(/\D/g, ''), 10) || 0;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedAmount < 10000) {
      setError('Minimal penarikan atau penukaran saldo adalah Rp 10.000.');
      return;
    }
    if (parsedAmount > balance) {
      setError('Saldo tabungan tidak mencukupi.');
      return;
    }
    setError('');

    onWithdraw({
      type: 'tarik',
      categoryName: method,
      amount: parsedAmount,
      unitName: BSA_UNITS[0].name,
      notes:
        method === 'Tukar Sembako Lokal'
          ? 'Tukar paket beras/minyak goreng lokal Arjawinangun'
          : `Pencairan saldo melalui ${method}`,
    });

    setSuccessMsg(`Permintaan ${method} sebesar ${formatRupiah(parsedAmount)} berhasil dicatat.`);
    setWithdrawAmount('');
  };

  // Breakdown earnings by waste category
  const breakdown = WASTE_CATEGORIES.map((cat) => {
    const matching = transactions.filter((t) => t.type === 'setor' && t.categoryId === cat.id);
    const kg = matching.reduce((s, t) => s + (t.weightKg || 0), 0);
    const total = matching.reduce((s, t) => s + t.amount, 0);
    return { ...cat, kg, total };
  });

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
        <h1 className="text-[19px] font-bold tracking-tight">Saldo Tabungan</h1>
      </header>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Highlight Balance Card */}
        <div className="bg-gradient-to-br from-[#137A3D] to-[#0D5B2D] text-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-white/85">Saldo Tabungan Hijau Anda</span>
            <Wallet className="w-5 h-5 text-white/80" />
          </div>
          <p className="text-3xl font-extrabold tabular-nums mt-1.5 tracking-tight">
            {formatRupiah(balance)}
          </p>
          <p className="text-[12px] text-white/80 mt-2">
            Dapat dicairkan tunai di Unit BSA atau ditukar paket sembako warga Arjawinangun.
          </p>
        </div>

        {/* Withdraw / Exchange Form */}
        <form onSubmit={handleWithdraw} className="bg-[#F6FAF7] border border-[#DCEADF] rounded-2xl p-4 space-y-3.5">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-[#D99B00]" />
            <h2 className="text-[15.5px] font-bold text-[#122619]">Tarik Saldo / Tukar Sembako</h2>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(['Tunai Unit BSA', 'Transfer Bank / DANA', 'Tukar Sembako Lokal'] as const).map(
              (option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMethod(option)}
                  className={`py-2 px-2 rounded-xl text-[11.5px] font-semibold leading-tight text-center transition-all border ${
                    method === option
                      ? 'bg-[#137A3D] text-white border-[#137A3D]'
                      : 'bg-white text-[#2E4636] border-[#DCE4DF] hover:bg-[#EDF5EF]'
                  }`}
                >
                  {option}
                </button>
              )
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="withdraw-input" className="block text-[13px] font-semibold text-[#3C5645]">
              Nominal Pencairan (Rp)
            </label>
            <input
              id="withdraw-input"
              type="number"
              min="10000"
              step="5000"
              placeholder="Contoh: 25000"
              value={withdrawAmount}
              onChange={(e) => {
                setWithdrawAmount(e.target.value);
                setError('');
                setSuccessMsg('');
              }}
              className="w-full bg-white border border-[#DCE4DF] focus:border-[#137A3D] rounded-xl px-3.5 py-2.5 text-[15px] font-bold text-[#122619] tabular-nums focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              {[20000, 50000, 100000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  disabled={balance < preset}
                  onClick={() => {
                    setWithdrawAmount(String(preset));
                    setError('');
                    setSuccessMsg('');
                  }}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-semibold bg-white border border-[#DCE4DF] text-[#1D4B2C] hover:bg-[#EDF5EF] disabled:opacity-40 tabular-nums"
                >
                  {formatRupiah(preset)}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="text-[12.5px] font-medium text-[#C5221F] bg-[#FCE8E6] px-3 py-2 rounded-xl">
              {error}
            </p>
          )}
          {successMsg && (
            <p className="text-[12.5px] font-medium text-[#137A3D] bg-[#E6F4EA] px-3 py-2 rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[44px] bg-[#F4B400] hover:bg-[#DFA300] text-[#1F291E] font-bold text-[14.5px] rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {method === 'Tukar Sembako Lokal' && <ShoppingBag className="w-4 h-4" />}
            <span>Ajukan Pencairan Saldo</span>
          </button>
        </form>

        {/* Daftar Harga & Kontribusi per Kategori */}
        <div className="space-y-2.5">
          <h2 className="text-[16px] font-bold text-[#122619]">
            Rincian Tabungan &amp; Harga Sampah
          </h2>
          <div className="divide-y divide-[#EDF2EE] border border-[#E2ECE5] rounded-2xl px-3.5">
            {breakdown.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <WasteCategoryIcon category={item.id} className="w-9 h-9 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-[#122619]">{item.name}</p>
                    <p className="text-[12px] text-[#5B7263] tabular-nums">
                      Tarif {formatRupiah(item.pricePerKg)}/kg · Total {item.kg} kg
                    </p>
                  </div>
                </div>
                <span className="text-[14px] font-bold text-[#137A3D] tabular-nums shrink-0">
                  {formatRupiah(item.total)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
