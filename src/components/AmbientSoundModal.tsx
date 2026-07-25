import React from 'react';
import { X, Volume2, VolumeX, Trees, Waves, CloudRain, Sun } from 'lucide-react';
import { ambientAudio } from '../utils/audio';

interface AmbientSoundModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMode: string | null;
  isPlaying: boolean;
  onSoundChange: () => void;
}

const SOUND_MODES = [
  {
    id: 'forest',
    title: '숲속의 새소리와 따뜻한 드론',
    description: '초록 숲의 새소리와 아침 햇살 드론이 어우러진 평온한 소리',
    icon: Trees,
    color: 'from-emerald-400 to-teal-500',
  },
  {
    id: 'wave',
    title: '푸른 바다의 부드러운 파도',
    description: '밀려오고 밀려가는 부드러운 파도 소리로 마음 가라앉히기',
    icon: Waves,
    color: 'from-sky-400 to-blue-500',
  },
  {
    id: 'rain',
    title: '마음을 적시는 보슬비',
    description: '지붕 위로 가만히 내리는 토닥임 같은 잔잔한 빗소리',
    icon: CloudRain,
    color: 'from-indigo-400 to-sky-600',
  },
  {
    id: 'harmony',
    title: '햇살 온기 화음 (C Major 9)',
    description: '마음을 편안하게 감싸주는 따뜻한 앰비언트 코드 음향',
    icon: Sun,
    color: 'from-amber-400 to-orange-400',
  },
];

export const AmbientSoundModal: React.FC<AmbientSoundModalProps> = ({
  isOpen,
  onClose,
  currentMode,
  isPlaying,
  onSoundChange,
}) => {
  if (!isOpen) return null;

  const handleSelect = (modeId: 'forest' | 'wave' | 'rain' | 'harmony') => {
    ambientAudio.play(modeId);
    onSoundChange();
  };

  const handleStop = () => {
    ambientAudio.stop();
    onSoundChange();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-sky-100 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-sky-50/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-sky-100 text-sky-700">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">잔잔한 마음 소리 (힐링 앰비언트)</h3>
              <p className="text-xs text-slate-500">
                마음을 가만히 달래주는 백색 소음과 편안한 앰비언트 사운드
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
        <div className="p-5 space-y-3">
          {SOUND_MODES.map((sound) => {
            const Icon = sound.icon;
            const isThisPlaying = isPlaying && currentMode === sound.id;

            return (
              <button
                key={sound.id}
                onClick={() => handleSelect(sound.id as 'forest' | 'wave' | 'rain' | 'harmony')}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                  isThisPlaying
                    ? 'border-sky-500 bg-sky-50/80 ring-2 ring-sky-300'
                    : 'border-slate-200/80 bg-slate-50/60 hover:bg-slate-100/70 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${sound.color} text-white flex items-center justify-center shadow-xs shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs sm:text-sm">{sound.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{sound.description}</p>
                  </div>
                </div>

                {isThisPlaying && (
                  <span className="text-xs font-bold text-sky-600 animate-pulse shrink-0">
                    재생 중 🎵
                  </span>
                )}
              </button>
            );
          })}

          {/* Stop All Button */}
          {isPlaying && (
            <button
              onClick={handleStop}
              className="w-full py-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 font-bold text-xs hover:bg-rose-100 flex items-center justify-center gap-2 transition-all mt-2"
            >
              <VolumeX className="w-4 h-4" />
              <span>모든 음향 끄기</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
