import React from 'react';
import { WasteCategoryId } from '../types';

export const LogoBankSampah: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => {
  const [imgError, setImgError] = React.useState(false);

  if (!imgError) {
    return (
      <img
        src="/pwa-192x192.png"
        alt="Logo Bank Sampah Arjawinangun"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} rounded-xl object-cover shadow-xs ring-1 ring-[#0B6434]/10`}
      />
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0B6434" />
      <g stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 26L32 18L39 28" />
        <path d="M40.5 34L43 40H29" />
        <path d="M24.5 39L20 33L25.5 25" />
      </g>
      <path d="M16 47C21 44 26 49 32 49C38 49 43 44 48 47" stroke="#F4B400" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
};

export const SproutLeavesGraphic: React.FC<{ className?: string }> = ({ className = 'w-16 h-12' }) => (
  <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M40 54C40 42 40 34 40 28" stroke="#1B7F42" strokeWidth="2.8" strokeLinecap="round" />
    {/* Left leaf */}
    <path
      d="M40 32C28 32 14 24 14 10C28 10 38 18 40 32Z"
      fill="#2EA44F"
    />
    <path d="M19 14C26 18 33 24 38 30" stroke="#86EFAC" strokeWidth="1.6" strokeLinecap="round" />
    {/* Right leaf */}
    <path
      d="M40 30C42 18 52 9 66 8C66 22 54 31 40 30Z"
      fill="#15803D"
    />
    <path d="M61 12C54 16 47 22 42 28" stroke="#6EE7B7" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const MegaMendungBorder: React.FC<{ className?: string }> = ({ className = 'w-full h-3' }) => (
  <svg viewBox="0 0 400 18" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path
      d="M0 14C15 14 18 6 32 6C42 6 46 11 56 11C66 11 70 4 86 4C102 4 106 12 120 12C132 12 138 6 152 6C166 6 172 14 188 14C202 14 208 5 224 5C238 5 244 12 258 12C272 12 278 4 294 4C310 4 316 11 330 11C344 11 350 6 366 6C380 6 385 14 400 14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const WasteCategoryIcon: React.FC<{ category: WasteCategoryId; className?: string }> = ({
  category,
  className = 'w-12 h-12',
}) => {
  switch (category) {
    case 'plastik':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          {/* Cap */}
          <rect x="23" y="6" width="10" height="5" rx="1.5" fill="#1D6FD8" />
          {/* Neck */}
          <path d="M24 11H32L34 16H22L24 11Z" fill="#93C5FD" />
          {/* Bottle body */}
          <rect x="20" y="16" width="16" height="32" rx="4" fill="#60A5FA" />
          {/* Label band */}
          <rect x="20" y="24" width="16" height="10" fill="#2563EB" />
          {/* Highlights */}
          <rect x="23" y="18" width="2.5" height="27" rx="1.25" fill="#DBEAFE" opacity="0.65" />
          <line x1="21" y1="38" x2="35" y2="38" stroke="#3B82F6" strokeWidth="1.2" />
          <line x1="21" y1="42" x2="35" y2="42" stroke="#3B82F6" strokeWidth="1.2" />
        </svg>
      );
    case 'kertas':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          {/* Bottom sheet */}
          <path d="M12 37L28 45L44 37L28 29L12 37Z" fill="#94A3B8" />
          {/* 3rd sheet */}
          <path d="M12 31L28 39L44 31L28 23L12 31Z" fill="#CBD5E1" />
          {/* 2nd sheet */}
          <path d="M12 25L28 33L44 25L28 17L12 25Z" fill="#94A3B8" />
          {/* Top sheet */}
          <path d="M12 19L28 27L44 19L28 11L12 19Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        </svg>
      );
    case 'logam':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          {/* Can body */}
          <path d="M18 14L20 11H36L38 14V43L36 46H20L18 43V14Z" fill="#9CA3AF" />
          {/* Metallic shine */}
          <rect x="21" y="14" width="5" height="29" fill="#D1D5DB" />
          <rect x="26" y="14" width="2" height="29" fill="#E5E7EB" />
          {/* Top & Bottom rims */}
          <ellipse cx="28" cy="12" rx="8.5" ry="2.5" fill="#E5E7EB" stroke="#6B7280" strokeWidth="1" />
          <path d="M18 43C18 44.5 22.5 46 28 46C33.5 46 38 44.5 38 43" stroke="#6B7280" strokeWidth="1.2" />
          {/* Pull tab */}
          <ellipse cx="28" cy="11.8" rx="2.8" ry="1" fill="#6B7280" />
        </svg>
      );
    case 'kaca':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          {/* Bottle neck & lip */}
          <rect x="25" y="7" width="6" height="3" rx="1" fill="#15803D" />
          <path d="M25.5 10H30.5L31.5 21L36 26V46C36 47.5 34.8 49 33 49H23C21.2 49 20 47.5 20 46V26L24.5 21L25.5 10Z" fill="#3B8C47" />
          {/* Glass reflection */}
          <path d="M22.5 27L25.5 22.5V45.5H22.5V27Z" fill="#86EFAC" opacity="0.45" />
          <rect x="21" y="31" width="14" height="8" rx="1" fill="#2E7D32" opacity="0.55" />
        </svg>
      );
    case 'organik':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          {/* Leaf shape */}
          <path
            d="M42 12C27 12 15 22 15 36C15 39.5 16 42 17.5 44.5C20 45.5 23 46 26.5 46C38.5 46 45 35 45 20C45 16.5 44 13.8 42 12Z"
            fill="#1D8A43"
          />
          {/* Stem & center vein */}
          <path d="M13 47C19 40 28 30 39 18" stroke="#86EFAC" strokeWidth="2.4" strokeLinecap="round" />
          {/* Side veins */}
          <path d="M24 35L23 26" stroke="#86EFAC" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M31 28L30 20" stroke="#86EFAC" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M27 33L36 33" stroke="#86EFAC" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'tekstil':
      return (
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          {/* T-shirt */}
          <path
            d="M20 13L11 19L15 27L19 25V44C19 45.1 19.9 46 21 46H35C36.1 46 37 45.1 37 44V25L41 27L45 19L36 13C34.5 15.5 31.5 17 28 17C24.5 17 21.5 15.5 20 13Z"
            fill="#3F5873"
          />
          {/* Collar */}
          <path d="M21.5 13C23 15.8 25.3 17.2 28 17.2C30.7 17.2 33 15.8 34.5 13" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
          {/* Subtle fold highlight */}
          <path d="M22 24V42" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
  }
};

export const HeroBannerScene: React.FC<{ slideIndex: number }> = ({ slideIndex }) => {
  if (slideIndex === 1) {
    // Slide 2: Pasar Sandang & Kali Bersih Arjawinangun
    return (
      <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#DDF0F7] via-[#EBF7EF] to-[#D1EBDC] border border-[#CBE2D2]">
        <svg viewBox="0 0 420 190" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#F0FDF4" />
            </linearGradient>
          </defs>
          <rect width="420" height="190" fill="url(#sky2)" />
          {/* Sun & clouds */}
          <circle cx="360" cy="38" r="18" fill="#FDE68A" opacity="0.85" />
          <ellipse cx="270" cy="34" rx="34" ry="11" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="140" cy="28" rx="28" ry="9" fill="#FFFFFF" opacity="0.7" />
          {/* Cirebon joglo/market roofs on right */}
          <path d="M245 118L290 88L335 118H245Z" fill="#B45309" />
          <rect x="255" y="118" width="70" height="32" fill="#FEF3C7" />
          <path d="M320 120L362 94L404 120H320Z" fill="#92400E" />
          <rect x="330" y="120" width="64" height="30" fill="#FDE68A" />
          {/* Trees */}
          <circle cx="220" cy="112" r="24" fill="#15803D" />
          <circle cx="238" cy="122" r="18" fill="#16A34A" />
          <circle cx="395" cy="108" r="26" fill="#166534" />
          {/* Clean river curve */}
          <path d="M0 155C110 142 220 170 420 148V190H0V155Z" fill="#38BDF8" opacity="0.55" />
          <path d="M0 168C120 156 260 178 420 162V190H0V168Z" fill="#0EA5E9" opacity="0.4" />
          {/* Green embankment */}
          <path d="M0 148C100 138 200 154 310 146C360 142 395 144 420 148V158C260 166 130 148 0 158V148Z" fill="#22C55E" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/35 to-transparent flex flex-col justify-center px-5 py-4">
          <p className="font-script text-[26px] sm:text-[30px] leading-[1.08] font-bold text-[#14532D] max-w-[230px] drop-shadow-sm">
            Jaga Kebersihan Pasar &amp; Sungai Arjawinangun
          </p>
          <span className="mt-1.5 inline-block w-36 h-1.5 rounded-full bg-[#15803D]" />
        </div>
      </div>
    );
  }

  if (slideIndex === 2) {
    // Slide 3: Tabungan Hijau Warga Arjawinangun
    return (
      <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#DCFCE7] via-[#ECFDF5] to-[#FEF9C3] border border-[#CBE2D2]">
        <svg viewBox="0 0 420 190" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="420" height="190" fill="#ECFDF5" />
          <circle cx="340" cy="45" r="36" fill="#FEF08A" opacity="0.65" />
          {/* Green hills */}
          <path d="M0 145C90 120 180 155 290 130C350 116 390 130 420 138V190H0V145Z" fill="#86EFAC" opacity="0.7" />
          <path d="M0 162C120 145 250 170 420 150V190H0V162Z" fill="#22C55E" opacity="0.55" />
          {/* Illustration of savings coins + recycle bin on right */}
          <rect x="290" y="95" width="46" height="58" rx="6" fill="#15803D" />
          <rect x="286" y="88" width="54" height="10" rx="4" fill="#166534" />
          <circle cx="313" cy="124" r="11" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 3" />
          {/* Gold coins */}
          <ellipse cx="362" cy="142" rx="18" ry="6" fill="#EAB308" />
          <rect x="344" y="132" width="36" height="10" fill="#FACC15" />
          <ellipse cx="362" cy="132" rx="18" ry="6" fill="#FDE047" />
          <ellipse cx="362" cy="122" rx="18" ry="6" fill="#FACC15" />
          <text x="355" y="125" fontSize="9" fontWeight="bold" fill="#854D0E">Rp</text>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent flex flex-col justify-center px-5 py-4">
          <p className="font-script text-[26px] sm:text-[30px] leading-[1.08] font-bold text-[#14532D] max-w-[235px]">
            Tukar Sampah Pilahan Jadi Tabungan Keluarga
          </p>
          <span className="mt-1.5 inline-block w-36 h-1.5 rounded-full bg-[#15803D]" />
        </div>
      </div>
    );
  }

  // Slide 0 (Default — exact match to reference screen 1): Tugu Arjawinangun
  return (
    <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#D6ECF8] via-[#E5F2FA] to-[#CBE4D4] border border-[#CBE2D2]">
      <svg viewBox="0 0 420 190" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="skyHero" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ED2F2" />
            <stop offset="65%" stopColor="#D9EEF9" />
            <stop offset="100%" stopColor="#EFF7EE" />
          </linearGradient>
          <linearGradient id="roadHero" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="420" height="190" fill="url(#skyHero)" />
        {/* Soft clouds */}
        <ellipse cx="220" cy="40" rx="38" ry="11" fill="#FFFFFF" opacity="0.65" />
        <ellipse cx="370" cy="48" rx="32" ry="9" fill="#FFFFFF" opacity="0.6" />

        {/* Distant Cirebon greenery & hills */}
        <path d="M0 145 Q80 120 165 138 T420 135 V190 H0 Z" fill="#A7D7B8" />

        {/* Road on left perspective */}
        <path d="M0 165 L195 148 L215 190 L0 190 Z" fill="url(#roadHero)" />
        <path d="M18 186 L195 152" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="8 6" opacity="0.7" />

        {/* Left avenue trees */}
        <circle cx="32" cy="145" r="24" fill="#15803D" />
        <circle cx="58" cy="152" r="18" fill="#16A34A" />
        <circle cx="88" cy="148" r="15" fill="#166534" />
        <circle cx="155" cy="138" r="14" fill="#15803D" />

        {/* Right avenue lush trees behind Tugu */}
        <circle cx="255" cy="120" r="28" fill="#166534" />
        <circle cx="275" cy="132" r="22" fill="#15803D" />
        <circle cx="375" cy="112" r="32" fill="#166534" />
        <circle cx="398" cy="132" r="26" fill="#15803D" />
        <circle cx="415" cy="145" r="22" fill="#22C55E" />

        {/* Tugu Arjawinangun Monument */}
        {/* Golden Dome Tip */}
        <path d="M312 18 L317 8 L322 18 Z" fill="#EAB308" />
        <ellipse cx="317" cy="21" rx="6" ry="5" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
        {/* Upper obelisk shaft */}
        <path d="M310 25 H324 L327 78 H307 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
        {/* Brick red accent collar */}
        <rect x="304" y="78" width="26" height="8" rx="1" fill="#991B1B" />
        <rect x="301" y="86" width="32" height="18" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
        {/* Middle brick pedestal */}
        <rect x="295" y="104" width="44" height="22" fill="#B91C1C" opacity="0.85" />
        <rect x="298" y="107" width="38" height="16" fill="#CBD5E1" />
        {/* ARJAWINANGUN Main Plaque Base */}
        <rect x="260" y="128" width="114" height="30" rx="2" fill="#9A3412" />
        <rect x="264" y="132" width="106" height="22" rx="1.5" fill="#572617" />
        <text
          x="317"
          y="147"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="0.8"
          fill="#FEF3C7"
        >
          ARJAWINANGUN
        </text>
        {/* Monument garden bushes */}
        <ellipse cx="268" cy="164" rx="22" ry="10" fill="#15803D" />
        <ellipse cx="318" cy="166" rx="34" ry="11" fill="#16A34A" />
        <ellipse cx="366" cy="164" rx="22" ry="10" fill="#15803D" />
        <rect x="242" y="168" width="152" height="22" fill="#334155" opacity="0.7" />
      </svg>

      {/* Handwritten Overlay Text on Left matching Reference */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#E4F2FA]/90 via-[#E4F2FA]/55 to-transparent flex flex-col justify-center px-5 py-4">
        <p className="font-script text-[27px] sm:text-[31px] leading-[1.06] font-bold text-[#14532D] max-w-[215px]">
          Bersama Kelola Sampah Wujudkan Arjawinangun Lebih Bersih
        </p>
        <svg viewBox="0 0 140 12" className="w-36 h-3 mt-1" aria-hidden="true">
          <path d="M3 8 Q68 2 135 5" stroke="#15803D" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export const NewsThumbIllustration: React.FC<{
  variant: 'community' | 'river' | 'market';
  className?: string;
}> = ({ variant, className = 'w-24 h-20' }) => {
  if (variant === 'river') {
    return (
      <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="120" height="96" rx="10" fill="#E0F2FE" />
        <path d="M0 54 Q60 40 120 56 V96 H0 Z" fill="#38BDF8" />
        <path d="M0 44 Q45 36 120 46 V58 Q60 44 0 56 Z" fill="#16A34A" />
        <circle cx="28" cy="30" r="14" fill="#15803D" />
        <circle cx="94" cy="28" r="16" fill="#166534" />
        {/* Volunteers */}
        <circle cx="52" cy="40" r="5" fill="#FDBA74" />
        <rect x="46" y="45" width="12" height="16" rx="3" fill="#15803D" />
        <circle cx="72" cy="41" r="5" fill="#FDBA74" />
        <rect x="66" y="46" width="12" height="16" rx="3" fill="#0284C7" />
      </svg>
    );
  }
  if (variant === 'market') {
    return (
      <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <rect width="120" height="96" rx="10" fill="#FEF3C7" />
        <path d="M12 46 L60 20 L108 46 H12 Z" fill="#B45309" />
        <rect x="20" y="46" width="80" height="36" fill="#FFFBEB" />
        <rect x="30" y="56" width="16" height="16" rx="3" fill="#15803D" />
        <rect x="52" y="56" width="16" height="16" rx="3" fill="#0EA5E9" />
        <rect x="74" y="56" width="16" height="16" rx="3" fill="#EAB308" />
        <rect x="0" y="80" width="120" height="16" fill="#86EFAC" />
      </svg>
    );
  }

  // Default: Community holding "BANK SAMPAH ARJAWINANGUN" banner (matching Reference Screen 1)
  return (
    <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="120" height="96" rx="10" fill="#DCFCE7" />
      {/* Background trees */}
      <circle cx="22" cy="24" r="20" fill="#166534" />
      <circle cx="60" cy="18" r="22" fill="#15803D" />
      <circle cx="98" cy="22" r="20" fill="#166534" />
      <rect x="0" y="68" width="120" height="28" fill="#86EFAC" />
      {/* People standing behind banner */}
      <circle cx="20" cy="40" r="5" fill="#FDBA74" />
      <rect x="14" y="46" width="12" height="26" rx="3" fill="#1D4ED8" />
      <circle cx="42" cy="38" r="5" fill="#FED7AA" />
      <rect x="36" y="44" width="12" height="28" rx="3" fill="#15803D" />
      <circle cx="80" cy="38" r="5" fill="#FDBA74" />
      <rect x="74" y="44" width="12" height="28" rx="3" fill="#0F766E" />
      <circle cx="101" cy="40" r="5" fill="#FED7AA" />
      <rect x="95" y="46" width="12" height="26" rx="3" fill="#15803D" />
      {/* Banner held in front */}
      <rect x="22" y="48" width="76" height="32" rx="3" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.5" />
      <rect x="22" y="48" width="76" height="8" rx="2" fill="#15803D" />
      <text x="60" y="54" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#FFFFFF">
        BANK SAMPAH
      </text>
      <text x="60" y="64" textAnchor="middle" fontSize="6" fontWeight="800" fill="#14532D">
        ARJAWINANGUN
      </text>
      <circle cx="38" cy="72" r="4" fill="#22C55E" />
      <circle cx="60" cy="72" r="4" fill="#3B82F6" />
      <circle cx="82" cy="72" r="4" fill="#FACC15" />
    </svg>
  );
};

export const SetorBoothIllustration: React.FC = () => (
  <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#EAF5EE] to-[#D9EFE0] border border-[#D4E8DA]">
    <svg viewBox="0 0 420 210" className="w-full h-auto block" aria-hidden="true">
      {/* Sky & soft background foliage */}
      <rect width="420" height="210" fill="#EBF6EE" />
      <circle cx="48" cy="78" r="36" fill="#B7DFC3" />
      <circle cx="95" cy="92" r="28" fill="#CBEAD4" />
      <circle cx="378" cy="74" r="34" fill="#CBEAD4" />
      {/* Light gray urban houses behind */}
      <rect x="75" y="78" width="80" height="62" fill="#DCE5DF" />
      <path d="M68 80L115 56L162 80H68Z" fill="#94A3B8" />
      <rect x="92" y="96" width="16" height="18" fill="#CBD5E1" />
      <rect x="122" y="96" width="16" height="18" fill="#CBD5E1" />

      {/* Bank Sampah Arjawinangun Booth on right */}
      <path d="M180 42L408 14V142H180V42Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <path d="M168 46L415 10L418 24L170 58Z" fill="#64748B" />
      {/* Booth sign */}
      <circle cx="235" cy="68" r="14" fill="#15803D" />
      <path d="M229 68L235 61L241 68M239 72H231" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="322" y="64" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#1E293B">
        BANK SAMPAH
      </text>
      <text x="322" y="79" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1E293B">
        ARJAWINANGUN
      </text>
      <text x="305" y="102" textAnchor="middle" fontSize="12" fontStyle="italic" fontWeight="700" fill="#14532D">
        Langkah Kecil
      </text>
      <text x="305" y="116" textAnchor="middle" fontSize="12" fontStyle="italic" fontWeight="700" fill="#14532D">
        Dampak Besar
      </text>
      <text x="305" y="129" textAnchor="middle" fontSize="10.5" fontStyle="italic" fontWeight="600" fill="#15803D">
        untuk Arjawinangun
      </text>

      {/* Rolling green lawn base */}
      <path d="M0 155C100 135 230 165 420 138V210H0V155Z" fill="#B9E2BE" />
      <path d="M0 172C140 154 290 178 420 160V210H0V172Z" fill="#9ED6A6" />

      {/* Left Citizen handing over cardboard box */}
      {/* Head & hair */}
      <circle cx="96" cy="84" r="13" fill="#FDBA74" />
      <path d="M84 82C84 73 92 69 100 71C106 72 109 77 108 82C102 78 91 79 84 82Z" fill="#1E293B" />
      {/* Smile */}
      <path d="M93 88Q97 91 101 88" stroke="#7C2D12" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {/* Shirt */}
      <path d="M76 98C76 94 84 94 96 94C108 94 114 96 116 105L114 148H78L76 98Z" fill="#22C55E" />
      {/* Pants */}
      <rect x="82" y="146" width="12" height="26" rx="2" fill="#475569" />
      <rect x="97" y="146" width="12" height="26" rx="2" fill="#334155" />
      {/* Cardboard box */}
      <rect x="108" y="106" width="44" height="32" rx="3" fill="#D9A76A" stroke="#B47B3E" strokeWidth="1.2" />
      <circle cx="130" cy="122" r="8" fill="#F5E6D3" opacity="0.65" />
      <path d="M126 122L130 117L134 122M133 125H127" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right Bank Sampah Officer in green cap & apron */}
      <circle cx="212" cy="96" r="12" fill="#FDBA74" />
      {/* Cap */}
      <path d="M199 94C199 85 207 82 215 83C221 84 224 89 224 94H199Z" fill="#15803D" />
      <path d="M192 94H212" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
      {/* Smile */}
      <path d="M207 100Q211 103 215 100" stroke="#7C2D12" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {/* Officer Shirt & Apron */}
      <path d="M194 109C194 106 202 106 212 106C222 106 228 108 228 116L228 164H194V109Z" fill="#16A34A" />
      <rect x="199" y="122" width="24" height="38" rx="3" fill="#15803D" />
      {/* Plastic bottle held */}
      <rect x="172" y="108" width="11" height="22" rx="3" fill="#BFDBFE" stroke="#60A5FA" strokeWidth="1" />
      <rect x="175" y="104" width="5" height="4" rx="1" fill="#2563EB" />

      {/* 3 Sorting Bins on Bottom Right */}
      <rect x="275" y="138" width="24" height="32" rx="3" fill="#15803D" />
      <rect x="273" y="134" width="28" height="5" rx="2" fill="#166534" />
      <rect x="308" y="134" width="26" height="36" rx="3" fill="#3B82F6" />
      <rect x="306" y="130" width="30" height="5" rx="2" fill="#1D4ED8" />
      <rect x="342" y="132" width="26" height="38" rx="3" fill="#22C55E" />
      <rect x="340" y="128" width="30" height="5" rx="2" fill="#15803D" />
    </svg>

    {/* Bottom local slogan bar */}
    <div className="bg-[#D4ECD8] px-4 py-2.5 flex items-center justify-center gap-2 text-center border-t border-[#C1E2C7]">
      <p className="text-[12px] sm:text-[13px] font-semibold text-[#183823] leading-snug">
        Bersih Lingkungannya, Sehat Warganya, Maju Arjawinangunnya
      </p>
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-[#15803D]" fill="currentColor" aria-hidden="true">
        <path d="M17 4C11 4 6 8.5 6 14.5C6 16.5 6.8 18.2 7.8 19.5C9 20 10.5 20.2 12 20.2C17.2 20.2 20 15.5 20 9C20 7 19 4.8 17 4Z" />
      </svg>
    </div>
  </div>
);
