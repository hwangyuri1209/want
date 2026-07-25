import React, { useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

const AFFIRMATIONS = [
  "비 온 뒤 땅이 더 단단해지듯, 오늘의 시련은 당신을 더 아름답게 피어나게 할 거예요.",
  "당신은 존재하는 것만으로도 누군가에게 세상을 밝혀주는 커다란 빛입니다.",
  "서두르지 않아도 괜찮아요. 당신만의 피어나는 계절이 오고 있으니까요.",
  "오늘 하루의 무거운 짐을 조금 내려놓아도 당신의 가치는 전혀 줄어들지 않습니다.",
  "당신이 견뎌낸 그 고통은 언젠가 또 다른 사람을 품어줄 가장 따스한 그늘이 됩니다.",
  "스스로에게 조금만 더 너그러워지세요. 당신은 이미 충분히 잘 해내고 있습니다.",
  "어두운 밤이 길어도 결국 찬란한 태양은 다시 떠오릅니다."
];

export const DailyAffirmation: React.FC = () => {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % AFFIRMATIONS.length);
  };

  return (
    <div id="daily-affirmation-card" className="my-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-emerald-50 to-sky-50 border border-amber-200/50 shadow-xs relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl pointer-events-none" />
      <div className="flex items-start justify-between gap-3 relative z-10">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-amber-100 text-amber-600 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1">
              오늘의 햇살 한 줄
            </div>
            <p className="text-sm font-medium text-slate-700 leading-relaxed italic">
              "{AFFIRMATIONS[index]}"
            </p>
          </div>
        </div>
        <button
          id="next-affirmation-btn"
          onClick={handleNext}
          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-100/50 transition-colors"
          title="다른 햇살 문장 보기"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
