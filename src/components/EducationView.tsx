import React, { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, HelpCircle, Sparkles } from 'lucide-react';
import { EDUCATION_TOPICS, QUIZ_QUESTIONS, WASTE_CATEGORIES, formatRupiah } from '../data/bankSampahData';
import { WasteCategoryIcon } from './LocalIllustrations';

interface EducationViewProps {
  onBack: () => void;
  onGoToDeposit: () => void;
}

export const EducationView: React.FC<EducationViewProps> = ({ onBack, onGoToDeposit }) => {
  const [activeTab, setActiveTab] = useState<'panduan' | 'kategori' | 'kuis'>('panduan');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(EDUCATION_TOPICS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const quizScore = QUIZ_QUESTIONS.reduce((acc, q, idx) => {
    return acc + (quizAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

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
        <h1 className="text-[19px] font-bold tracking-tight">Edukasi Lingkungan</h1>
      </header>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Segmented tabs */}
        <div className="flex items-center gap-1 p-1 bg-[#F1F5F2] rounded-xl">
          {[
            { id: 'panduan', label: 'Panduan Lokal' },
            { id: 'kategori', label: '6 Jenis Sampah' },
            { id: 'kuis', label: 'Kuis Pilah' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as 'panduan' | 'kategori' | 'kuis')}
              className={`flex-1 py-2 px-2.5 rounded-lg text-[13px] font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-[#122619] shadow-xs'
                  : 'text-[#556B5D] hover:text-[#122619]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'panduan' && (
          <div className="space-y-3.5">
            {EDUCATION_TOPICS.map((topic) => {
              const isOpen = selectedTopicId === topic.id;
              return (
                <div
                  key={topic.id}
                  className="border border-[#DCEADF] rounded-2xl overflow-hidden bg-[#FAFDFB]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedTopicId(isOpen ? '' : topic.id)}
                    className="w-full text-left p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-[12px] font-semibold text-[#137A3D]">
                        {topic.category} · {topic.duration}
                      </p>
                      <h2 className="text-[15.5px] font-bold text-[#122619] leading-snug">
                        {topic.title}
                      </h2>
                      <p className="text-[13px] text-[#4C6555]">{topic.subtitle}</p>
                    </div>
                    <BookOpen className="w-5 h-5 text-[#137A3D] shrink-0 mt-1" />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#E6EFE9] space-y-3">
                      <ol className="space-y-2 pt-2">
                        {topic.steps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-[13.5px] text-[#243C2C]">
                            <span className="w-5 h-5 rounded-full bg-[#137A3D] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                              {i + 1}
                            </span>
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="bg-[#EBF5EE] rounded-xl px-3.5 py-2.5 text-[12.5px] font-medium text-[#174E2B]">
                        Kearifan Lokal: {topic.localWisdomNote}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'kategori' && (
          <div className="space-y-3">
            {WASTE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="border border-[#E2ECE5] rounded-2xl p-3.5 flex items-start gap-3.5 bg-white"
              >
                <div className="w-14 h-14 rounded-xl bg-[#F4F8F5] border border-[#E2ECE5] flex items-center justify-center shrink-0">
                  <WasteCategoryIcon category={cat.id} className="w-11 h-11" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-bold text-[#122619]">{cat.name}</h3>
                    <span className="text-[13px] font-bold text-[#137A3D] tabular-nums">
                      {formatRupiah(cat.pricePerKg)}/kg
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#3B5242] mt-0.5">{cat.examples}</p>
                  <p className="text-[12px] text-[#5B7263] mt-1">{cat.sortingTip}</p>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={onGoToDeposit}
              className="w-full min-h-[46px] bg-[#137A3D] hover:bg-[#0F6532] text-white font-bold text-[14.5px] rounded-xl transition-colors"
            >
              Mulai Setor Sampah Sekarang
            </button>
          </div>
        )}

        {activeTab === 'kuis' && (
          <div className="space-y-4">
            <div className="bg-[#EBF5EE] border border-[#D4E8DA] rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-[#137A3D] shrink-0" />
                <div>
                  <p className="text-[14px] font-bold text-[#122619]">Kuis Warga Pilah Sampah</p>
                  <p className="text-[12px] text-[#45614F]">
                    Uji pemahaman memilah sampah di Arjawinangun
                  </p>
                </div>
              </div>
              <span className="text-[14px] font-extrabold text-[#137A3D] tabular-nums shrink-0">
                {quizScore}/{QUIZ_QUESTIONS.length}
              </span>
            </div>

            {QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = quizAnswers[qIdx];
              const answered = chosen !== undefined;
              return (
                <div key={qIdx} className="border border-[#E2ECE5] rounded-2xl p-4 space-y-2.5">
                  <p className="text-[14px] font-bold text-[#122619]">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = chosen === optIdx;
                      const isCorrect = optIdx === q.correctIndex;
                      let style = 'bg-[#FAFBFB] border-[#DCE4DF] text-[#1E3325] hover:bg-[#F2F7F4]';
                      if (answered) {
                        if (isCorrect) {
                          style = 'bg-[#E6F4EA] border-[#137A3D] text-[#115B2E] font-semibold';
                        } else if (isChosen) {
                          style = 'bg-[#FCE8E6] border-[#C5221F] text-[#991B1B]';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-[13px] transition-all flex items-center justify-between gap-2 ${style}`}
                        >
                          <span>{opt}</span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-[#137A3D] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="text-[12.5px] text-[#355440] bg-[#F5F9F6] px-3 py-2 rounded-xl flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#137A3D] shrink-0 mt-0.5" />
                      <span>{q.explanation}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
