import React, { useState } from 'react';
import { MoodOption, ToneOption } from '../types';
import { HeartHandshake, Send, Sparkles, MessageSquareHeart } from 'lucide-react';

interface CounselFormProps {
  onSubmit: (story: string, mood: string, tone: string) => void;
  isLoading: boolean;
}

const MOODS: MoodOption[] = [
  { id: 'exhausted', emoji: '😔', label: '지치고 힘듦', color: 'bg-amber-100 text-amber-800' },
  { id: 'hurt', emoji: '😢', label: '마음의 상처', color: 'bg-rose-100 text-rose-800' },
  { id: 'unfair', emoji: '😠', label: '억울하고 화남', color: 'bg-orange-100 text-orange-800' },
  { id: 'anxious', emoji: '😰', label: '불안과 걱정', color: 'bg-sky-100 text-sky-800' },
  { id: 'lonely', emoji: '🫠', label: '외롭고 참담함', color: 'bg-emerald-100 text-emerald-800' },
];

const TONES: ToneOption[] = [
  {
    id: 'warm-sibling',
    label: '다정한 언니/오빠 같은 위로',
    description: '곁에서 손을 잡아주며 다정하게 속삭이는 따스함',
    iconName: '🌸',
  },
  {
    id: 'healing-guide',
    label: '차분한 힐링 가이드',
    description: '마음의 호수를 조용히 가라앉히는 평온한 위로',
    iconName: '🌿',
  },
  {
    id: 'passionate-cheer',
    label: '열정적인 응원가',
    description: '용기와 자신감을 불어넣어주는 활력 있는 응원',
    iconName: '☀️',
  },
  {
    id: 'deep-letter',
    label: '깊은 지혜의 소중한 편지',
    description: '인생의 깊은 은유와 서정이 느껴지는 클래식 편지',
    iconName: '📜',
  },
];

export const CounselForm: React.FC<CounselFormProps> = ({ onSubmit, isLoading }) => {
  const [story, setStory] = useState('');
  const [selectedMood, setSelectedMood] = useState(MOODS[0].label);
  const [selectedTone, setSelectedTone] = useState(TONES[0].label);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!story.trim() || isLoading) return;
    onSubmit(story, selectedMood, selectedTone);
  };

  return (
    <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-6 sm:p-8 border border-emerald-100/80 shadow-md relative overflow-hidden">
      {/* Decorative gradient glow background */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

      <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
        {/* Form Header */}
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-400 to-sky-400 p-0.5 shadow-xs">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <MessageSquareHeart className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">마음의 서래풀 털어놓기</h2>
            <p className="text-xs text-slate-500">
              오늘 누구에게도 말하기 힘들었던 일이나 마음을 있는 그대로 편하게 적어주세요.
            </p>
          </div>
        </div>

        {/* Story Textarea */}
        <div className="space-y-2">
          <label htmlFor="story-textarea" className="block text-xs font-bold text-slate-700 tracking-wide">
            1. 알아주길 바라는 당신의 마음과 이야기 <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <textarea
              id="story-textarea"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="예: 오늘 직장에서 나만 잘못한 것처럼 말을 들어서 너무 억울하고 속상했어요... 겉으로는 웃으려고 노력했지만 집으로 돌아오는 길에 눈물이 났습니다."
              rows={5}
              className="w-full rounded-2xl border border-slate-200 p-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all resize-none leading-relaxed bg-slate-50/50"
              required
            />
            <div className="absolute bottom-3 right-3 text-[11px] text-slate-400">
              {story.length} 자
            </div>
          </div>
        </div>

        {/* Mood Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 tracking-wide">
            2. 현재 당신을 가장 괴롭히는 감정 상태는 어떤가요?
          </label>
          <div className="flex flex-wrap gap-2">
            {MOODS.map((mood) => {
              const isSelected = selectedMood === mood.label;
              return (
                <button
                  type="button"
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.label)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-300 scale-[1.02]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  <span>{mood.emoji}</span>
                  <span>{mood.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tone Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 tracking-wide">
            3. 어떤 말투의 위로가 필요하신가요?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TONES.map((tone) => {
              const isSelected = selectedTone === tone.label;
              return (
                <button
                  type="button"
                  key={tone.id}
                  onClick={() => setSelectedTone(tone.label)}
                  className={`flex items-start gap-3 p-3 rounded-2xl text-left border transition-all ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50/60 ring-2 ring-emerald-200'
                      : 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xl mt-0.5">{tone.iconName}</span>
                  <div>
                    <div className="text-xs font-bold text-slate-800">{tone.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {tone.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            id="submit-counsel-btn"
            type="submit"
            disabled={!story.trim() || isLoading}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-sm text-white shadow-lg flex items-center justify-center gap-2.5 transition-all ${
              !story.trim() || isLoading
                ? 'bg-slate-300 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 hover:brightness-105 active:scale-[0.99] shadow-emerald-200'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>당신의 마음을 보듬는 위로 편지를 적는 중...</span>
              </>
            ) : (
              <>
                <HeartHandshake className="w-5 h-5" />
                <span>마음을 달래줄 위로 편지 받기</span>
                <Sparkles className="w-4 h-4 ml-1 opacity-80" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
