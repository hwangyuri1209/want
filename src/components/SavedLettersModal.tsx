import React, { useState } from 'react';
import { SavedLetter } from '../types';
import { X, BookOpen, Trash2, Calendar, Quote, ChevronRight } from 'lucide-react';

interface SavedLettersModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedLetters: SavedLetter[];
  onDelete: (id: string) => void;
  onSelectLetter: (letter: SavedLetter) => void;
}

export const SavedLettersModal: React.FC<SavedLettersModalProps> = ({
  isOpen,
  onClose,
  savedLetters,
  onDelete,
  onSelectLetter,
}) => {
  const [selected, setSelected] = useState<SavedLetter | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] shadow-2xl border border-emerald-100 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-emerald-50/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">내 보관함 (마음함)</h3>
              <p className="text-xs text-slate-500">
                언제든 다시 꺼내볼 수 있도록 저장해둔 햇살 위로 편지들 ({savedLetters.length}개)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {savedLetters.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-400 flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-500 font-medium">
                아직 저장된 위로 편지가 없습니다.
              </p>
              <p className="text-xs text-slate-400">
                마음 이야기를 입력하고 생성된 편지에서 [마음함에 보관]을 눌러보세요.
              </p>
            </div>
          ) : selected ? (
            /* Detailed View of Selected Saved Letter */
            <div className="space-y-4">
              <button
                onClick={() => setSelected(null)}
                className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
              >
                ← 보관함 목록으로 돌아가기
              </button>

              <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-3">
                <div className="text-xs font-bold text-amber-800 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{selected.date}</span>
                </div>
                <h4 className="font-bold text-slate-800 text-base">{selected.data.letterTitle}</h4>
                <div className="text-xs text-slate-600 italic bg-white/70 p-3 rounded-xl border border-amber-100">
                  "{selected.data.empathyHeader}"
                </div>
                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line pt-2">
                  {selected.data.letterBody}
                </div>
                <div className="pt-2">
                  <div className="p-3 rounded-xl bg-amber-100/60 text-xs font-bold text-slate-800">
                    💡 명언: "{selected.data.encouragementQuote}"
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => {
                    onDelete(selected.id);
                    setSelected(null);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold hover:bg-rose-100 flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>편지 삭제</span>
                </button>

                <button
                  onClick={() => {
                    onSelectLetter(selected);
                    onClose();
                  }}
                  className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-xs"
                >
                  메인 화면에서 전체 편지 보기
                </button>
              </div>
            </div>
          ) : (
            /* List of Saved Letters */
            <div className="space-y-3">
              {savedLetters.map((letter) => (
                <div
                  key={letter.id}
                  onClick={() => setSelected(letter)}
                  className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200/80 hover:border-emerald-200 cursor-pointer transition-all flex items-start justify-between gap-3 group"
                >
                  <div className="space-y-1 text-left flex-1">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                      <span>{letter.date}</span>
                      <span>•</span>
                      <span className="text-emerald-700 font-bold">{letter.mood}</span>
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors">
                      {letter.data.letterTitle}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {letter.data.empathyHeader}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(letter.id);
                      }}
                      className="p-2 rounded-xl hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
