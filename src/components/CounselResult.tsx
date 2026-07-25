import React, { useState, useEffect } from 'react';
import { CounselResponse, SavedLetter } from '../types';
import {
  Sun,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  Sparkles,
  Quote,
  Feather,
  Heart,
  Lightbulb,
} from 'lucide-react';

interface CounselResultProps {
  data: CounselResponse;
  userStory: string;
  userMood: string;
  userTone: string;
  onReset: () => void;
  onSave: (letter: SavedLetter) => void;
  isSaved: boolean;
}

export const CounselResult: React.FC<CounselResultProps> = ({
  data,
  userStory,
  userMood,
  userTone,
  onReset,
  onSave,
  isSaved,
}) => {
  const [copied, setCopied] = useState(false);
  const [isPlayingTTS, setIsPlayingTTS] = useState(false);
  const [checkedTips, setCheckedTips] = useState<boolean[]>(
    new Array(data.actionableHealingTips.length).fill(false)
  );

  // Stop TTS when component unmounts
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleTip = (index: number) => {
    const updated = [...checkedTips];
    updated[index] = !updated[index];
    setCheckedTips(updated);
  };

  const handleCopy = async () => {
    const textToCopy = `[마음 상담소 - ${data.letterTitle}]\n\n${data.empathyHeader}\n\n${data.letterBody}\n\n[마음에 품을 한 줄]\n"${data.encouragementQuote}"\n\n[당신을 위한 긍정 뱃지]\n${data.positivityBadge}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('사용하시는 브라우저에서는 음성 낭독(TTS)을 지원하지 않습니다.');
      return;
    }

    if (isPlayingTTS) {
      window.speechSynthesis.cancel();
      setIsPlayingTTS(false);
    } else {
      window.speechSynthesis.cancel();
      const speechText = `${data.empathyHeader}. ${data.letterTitle}. ${data.letterBody}`;
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.92; // Slightly calm and gentle pace
      utterance.pitch = 1.0;

      utterance.onend = () => setIsPlayingTTS(false);
      utterance.onerror = () => setIsPlayingTTS(false);

      window.speechSynthesis.speak(utterance);
      setIsPlayingTTS(true);
    }
  };

  const handleSaveClick = () => {
    const newLetter: SavedLetter = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'short',
      }),
      storySnippet: userStory.length > 60 ? userStory.substring(0, 60) + '...' : userStory,
      mood: userMood,
      tone: userTone,
      data,
    };
    onSave(newLetter);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Letter Container */}
      <div className="bg-gradient-to-b from-amber-50/90 via-emerald-50/50 to-sky-50/80 rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-xl relative overflow-hidden">
        {/* Soft Sunlight Orbs */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-emerald-200/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Header Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-amber-200/60">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-amber-200 text-amber-800 text-xs font-semibold shadow-xs">
              <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" />
              <span>마음 상담소의 햇살 위로 편지</span>
            </div>

            <div className="flex items-center gap-2">
              {/* TTS Audio Read Button */}
              <button
                onClick={toggleSpeech}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isPlayingTTS
                    ? 'bg-rose-500 text-white shadow-xs animate-pulse'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80'
                }`}
                title="음성으로 편지 듣기"
              >
                {isPlayingTTS ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>음성 멈추기</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>편지 음성으로 듣기</span>
                  </>
                )}
              </button>

              {/* Bookmark Save Button */}
              <button
                onClick={handleSaveClick}
                disabled={isSaved}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSaved
                    ? 'bg-emerald-600 text-white cursor-default shadow-xs'
                    : 'bg-white text-emerald-700 hover:bg-emerald-50 border border-emerald-200'
                }`}
                title="마음함에 보관하기"
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span>마음함에 보관됨</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>마음함에 보관</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Empathy Headline Header */}
          <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-xs border border-emerald-100 shadow-xs flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600 shrink-0">
              <Heart className="w-5 h-5 fill-emerald-200" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-emerald-700 tracking-wider uppercase mb-0.5">
                당신을 향한 첫마음
              </div>
              <p className="text-sm font-bold text-slate-800 leading-snug">
                "{data.empathyHeader}"
              </p>
            </div>
          </div>

          {/* Positivity Badge Banner */}
          <div className="inline-block px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-300 text-slate-900 text-xs font-bold shadow-xs">
            {data.positivityBadge}
          </div>

          {/* Letter Body Section */}
          <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-6 sm:p-8 border border-amber-100 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-amber-700 font-bold text-lg border-b border-amber-100 pb-3">
              <Feather className="w-5 h-5 text-amber-500" />
              <h3>{data.letterTitle}</h3>
            </div>

            <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line font-sans">
              {data.letterBody}
            </div>
          </div>

          {/* Encouragement Quote Card */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-300/60 relative overflow-hidden">
            <Quote className="w-12 h-12 text-amber-400/30 absolute -top-2 -left-2 pointer-events-none" />
            <div className="relative z-10 text-center space-y-1">
              <div className="text-xs font-semibold text-amber-800 uppercase tracking-widest flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>가슴속에 품을 빛나는 문장</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-800 italic pt-1">
                "{data.encouragementQuote}"
              </p>
            </div>
          </div>

          {/* Actionable Healing Tips */}
          <div className="p-5 rounded-2xl bg-white/80 border border-sky-100 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-800 uppercase tracking-wide">
              <Lightbulb className="w-4 h-4 text-sky-500" />
              <span>오늘 당신 자신을 가만히 돌보는 3가지 작은 행동</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {data.actionableHealingTips.map((tip, idx) => {
                const isChecked = checkedTips[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleTip(idx)}
                    className={`p-3 rounded-xl border text-left text-xs font-medium transition-all flex items-start gap-2.5 ${
                      isChecked
                        ? 'bg-sky-50 border-sky-300 text-sky-900 line-through opacity-80'
                        : 'bg-slate-50/70 border-slate-200/80 text-slate-700 hover:border-sky-200 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isChecked ? 'bg-sky-600 border-sky-600 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="leading-snug">{tip}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/60">
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs shadow-xs transition-all"
            >
              <RotateCcw className="w-4 h-4 text-emerald-600" />
              <span>다른 마음 이야기 털어놓기</span>
            </button>

            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>클립보드 복사 완료!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>위로 편지 복사하기</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
