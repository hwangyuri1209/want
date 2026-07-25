import React from 'react';
import { Sun, Heart, Volume2, BookOpen, Download } from 'lucide-react';

interface NavbarProps {
  onOpenAudio: () => void;
  onOpenSaved: () => void;
  onOpenDeploy: () => void;
  savedCount: number;
  isAudioPlaying: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAudio,
  onOpenSaved,
  onOpenDeploy,
  savedCount,
  isAudioPlaying,
}) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-emerald-100/60 shadow-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-300 via-emerald-400 to-sky-400 p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <Sun className="w-5 h-5 text-amber-500 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-800 flex items-center gap-1.5">
                마음 상담소
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                  햇살 위로
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              당신의 이야기를 들려주세요, 따스하게 안아드릴게요
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Ambient Sound Button */}
          <button
            id="ambient-sound-btn"
            onClick={onOpenAudio}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              isAudioPlaying
                ? 'bg-sky-500 text-white shadow-xs animate-pulse'
                : 'bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200/60'
            }`}
            title="잔잔한 힐링 소리 듣기"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">
              {isAudioPlaying ? '힐링 음향 재생 중' : '잔잔한 소리'}
            </span>
          </button>

          {/* Saved Letters Button */}
          <button
            id="saved-letters-btn"
            onClick={onOpenSaved}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/60 transition-all"
            title="저장된 위로 편지함"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">마음함</span>
            {savedCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center font-bold">
                {savedCount}
              </span>
            )}
          </button>

          {/* Vercel Deploy & ZIP Download Guide Button */}
          <button
            id="deploy-guide-btn"
            onClick={onOpenDeploy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-amber-400 to-emerald-500 text-white shadow-xs hover:opacity-95 transition-all"
            title="Vercel 배포 & 프로젝트 ZIP 다운로드 안내"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="font-semibold">배포 & ZIP</span>
          </button>
        </div>
      </div>
    </header>
  );
};
