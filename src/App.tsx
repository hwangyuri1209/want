import React, { useState, useEffect } from 'react';
import { CounselResponse, SavedLetter } from './types';
import { Navbar } from './components/Navbar';
import { DailyAffirmation } from './components/DailyAffirmation';
import { CounselForm } from './components/CounselForm';
import { CounselResult } from './components/CounselResult';
import { SavedLettersModal } from './components/SavedLettersModal';
import { AmbientSoundModal } from './components/AmbientSoundModal';
import { DeployGuideModal } from './components/DeployGuideModal';
import { ambientAudio } from './utils/audio';
import { Sun, Heart, AlertCircle, RefreshCw, Sparkles, MessageCircle } from 'lucide-react';

export default function App() {
  const [counselResponse, setCounselResponse] = useState<CounselResponse | null>(null);
  const [userStory, setUserStory] = useState('');
  const [userMood, setUserMood] = useState('');
  const [userTone, setUserTone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Saved letters in localStorage
  const [savedLetters, setSavedLetters] = useState<SavedLetter[]>(() => {
    try {
      const stored = localStorage.getItem('mind_care_saved_letters');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Modal controls
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [isAudioModalOpen, setIsAudioModalOpen] = useState(false);
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);

  // Audio playing state sync
  const [audioState, setAudioState] = useState(() => ambientAudio.getStatus());

  useEffect(() => {
    try {
      localStorage.setItem('mind_care_saved_letters', JSON.stringify(savedLetters));
    } catch {
      // Ignore
    }
  }, [savedLetters]);

  const handleSoundChange = () => {
    setAudioState(ambientAudio.getStatus());
  };

  const handleCounselSubmit = async (story: string, mood: string, tone: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    setUserStory(story);
    setUserMood(mood);
    setUserTone(tone);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ story, mood, tone }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(
          json.error || '위로의 말을 생성하는 과정에서 오작동이 발생했습니다. 다시 시도해주세요.'
        );
      }

      setCounselResponse(json.data);
    } catch (err: unknown) {
      console.error('Counsel error:', err);
      const msg = err instanceof Error ? err.message : String(err);
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveLetter = (letter: SavedLetter) => {
    if (savedLetters.some((item) => item.id === letter.id)) return;
    setSavedLetters((prev) => [letter, ...prev]);
  };

  const handleDeleteSavedLetter = (id: string) => {
    setSavedLetters((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSelectSavedLetter = (letter: SavedLetter) => {
    setCounselResponse(letter.data);
    setUserStory(letter.storySnippet);
    setUserMood(letter.mood);
    setUserTone(letter.tone);
  };

  const handleReset = () => {
    setCounselResponse(null);
    setErrorMessage(null);
  };

  const isCurrentLetterSaved = counselResponse
    ? savedLetters.some(
        (item) => item.data.letterTitle === counselResponse.letterTitle && item.data.empathyHeader === counselResponse.empathyHeader
      )
    : false;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-800">
      {/* Top Navbar */}
      <Navbar
        onOpenAudio={() => setIsAudioModalOpen(true)}
        onOpenSaved={() => setIsSavedModalOpen(true)}
        onOpenDeploy={() => setIsDeployModalOpen(true)}
        savedCount={savedLetters.length}
        isAudioPlaying={audioState.isPlaying}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Hero Welcome Banner */}
        <div className="text-center space-y-2 py-4 relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-200 text-amber-800 text-xs font-bold mb-1 shadow-2xs">
            <Sun className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
            <span>화창한 햇살이 머무는 곳</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-800">
            마음 상담소 <span className="text-emerald-600">☀️</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            오늘 당신의 마음을 무겁게 했던 일이나 꼭 알아주길 바라는 말을 편하게 들려주세요.
            <br />
            당신만을 위해 정성스레 지은 위로 편지가 기다립니다.
          </p>
        </div>

        {/* Daily Affirmation */}
        <DailyAffirmation />

        {/* Main Content Area */}
        {errorMessage ? (
          /* Error State */
          <div className="p-6 rounded-3xl bg-rose-50 border border-rose-200 text-center space-y-4 animate-fade-in shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-rose-900 text-base">위로 편지를 전달받지 못했습니다</h3>
              <p className="text-xs sm:text-sm text-rose-700 max-w-md mx-auto">{errorMessage}</p>
            </div>
            <button
              onClick={handleReset}
              className="px-5 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 transition-all shadow-xs inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" />
              <span>다시 시도하기</span>
            </button>
          </div>
        ) : counselResponse ? (
          /* Counsel Result Letter View */
          <CounselResult
            data={counselResponse}
            userStory={userStory}
            userMood={userMood}
            userTone={userTone}
            onReset={handleReset}
            onSave={handleSaveLetter}
            isSaved={isCurrentLetterSaved}
          />
        ) : (
          /* Input Form View */
          <CounselForm onSubmit={handleCounselSubmit} isLoading={isLoading} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-emerald-100/60 bg-white/60 text-center text-xs text-slate-400">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="flex items-center gap-1 font-medium text-slate-500">
            <span>마음 상담소</span> • <span>Powered by Gemini 3.6 Flash AI</span>
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDeployModalOpen(true)}
              className="hover:text-emerald-600 transition-colors underline"
            >
              Vercel 배포 & ZIP 가이드
            </button>
            <span>•</span>
            <button
              onClick={() => setIsSavedModalOpen(true)}
              className="hover:text-emerald-600 transition-colors underline"
            >
              보관함 ({savedLetters.length})
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <SavedLettersModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        savedLetters={savedLetters}
        onDelete={handleDeleteSavedLetter}
        onSelectLetter={handleSelectSavedLetter}
      />

      <AmbientSoundModal
        isOpen={isAudioModalOpen}
        onClose={() => setIsAudioModalOpen(false)}
        currentMode={audioState.currentMode}
        isPlaying={audioState.isPlaying}
        onSoundChange={handleSoundChange}
      />

      <DeployGuideModal
        isOpen={isDeployModalOpen}
        onClose={() => setIsDeployModalOpen(false)}
      />
    </div>
  );
}
