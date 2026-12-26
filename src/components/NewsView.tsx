import React from 'react';
import { ArrowLeft, Calendar, MapPin, X } from 'lucide-react';
import { NewsArticle } from '../types';
import { NewsThumbIllustration } from './LocalIllustrations';

interface NewsListViewProps {
  articles: NewsArticle[];
  onBack: () => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export const NewsListView: React.FC<NewsListViewProps> = ({
  articles,
  onBack,
  onSelectArticle,
}) => (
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
      <h1 className="text-[19px] font-bold tracking-tight">Berita &amp; Kegiatan</h1>
    </header>

    <div className="p-4 sm:p-5 space-y-3.5">
      {articles.map((article) => (
        <button
          key={article.id}
          type="button"
          onClick={() => onSelectArticle(article)}
          className="w-full text-left bg-white hover:bg-[#F8FBF9] border border-[#E2ECE5] rounded-2xl p-3 flex items-start gap-3.5 transition-all"
        >
          <NewsThumbIllustration
            variant={article.imageVariant}
            className="w-28 h-22 sm:w-32 sm:h-24 shrink-0 rounded-xl"
          />
          <div className="min-w-0 flex-1 py-0.5">
            <h2 className="text-[14.5px] font-bold text-[#122619] leading-snug">
              {article.title}
            </h2>
            <p className="text-[12px] font-medium text-[#5A7261] mt-1">
              {article.date} · {article.location}
            </p>
            <p className="text-[12.5px] text-[#3B5242] leading-snug mt-1.5 line-clamp-2">
              {article.summary}
            </p>
          </div>
        </button>
      ))}
    </div>
  </div>
);

interface NewsReaderModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const NewsReaderModal: React.FC<NewsReaderModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-[18px] font-extrabold text-[#122619] leading-snug">
            {article.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup berita"
            className="min-h-[40px] min-w-[40px] -mt-1 -mr-1 flex items-center justify-center rounded-full hover:bg-[#F1F5F2] shrink-0"
          >
            <X className="w-5 h-5 text-[#4E6957]" />
          </button>
        </div>

        <NewsThumbIllustration variant={article.imageVariant} className="w-full h-44 rounded-2xl" />

        <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-[#536B5B]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#137A3D]" />
            {article.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#137A3D]" />
            {article.location}
          </span>
        </div>

        <div className="space-y-3 text-[14px] leading-relaxed text-[#253B2C]">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
