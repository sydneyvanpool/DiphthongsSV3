import React from 'react';
import { Home, Sparkles, BookOpen } from 'lucide-react';
import { cancelSpeech } from '../utils/audio';

interface HeaderProps {
  score: number;
  streak: number;
  collectedCount: number;
  totalStickersCount: number;
  currentMode: string;
  onGoHome: () => void;
  onOpenStickerAlbum: () => void;
  onSpeakContext: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  score,
  streak,
  collectedCount,
  totalStickersCount,
  currentMode,
  onGoHome,
  onOpenStickerAlbum,
  onSpeakContext
}) => {
  const handleHomeClick = () => {
    cancelSpeech();
    onGoHome();
  };

  return (
    <header id="header-top-bar" className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 mb-6 bg-white/90 backdrop-blur-md p-3.5 sm:p-4 rounded-3xl border-2 border-slate-200 shadow-sm">
      <div className="flex items-center gap-2">
        {currentMode !== 'home' && (
          <button
            id="globalHomeBtn"
            onClick={handleHomeClick}
            className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-fredoka text-base sm:text-lg px-4 py-2 rounded-full shadow-md transition-all cursor-pointer"
            title="Return to Main Menu"
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>
        )}
        <button
          id="btnOpenAlbumHeader"
          onClick={onOpenStickerAlbum}
          className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 active:scale-95 text-amber-950 font-fredoka text-sm sm:text-base px-3.5 py-2 rounded-full shadow-md transition-all cursor-pointer"
          title="View Barnyard Stickers"
        >
          <Sparkles className="w-4 h-4 text-amber-900" />
          <span>Stickers ({collectedCount}/{totalStickersCount})</span>
        </button>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-4 font-fredoka text-base sm:text-lg">
        {streak > 1 && (
          <div className="hidden xs:flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold animate-bounce-subtle">
            <span>🔥 {streak} Streak!</span>
          </div>
        )}
        <div className="flex items-center gap-1.5 bg-yellow-50 text-amber-900 px-3.5 py-1.5 rounded-2xl border border-yellow-200 shadow-xs font-bold">
          <span>⭐</span>
          <span>Score: <strong className="text-amber-700 font-bold">{score}</strong></span>
        </div>

        <button
          id="audioSpeakContextBtn"
          onClick={onSpeakContext}
          className="bg-purple-600 hover:bg-purple-700 active:scale-90 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md transition-all cursor-pointer"
          title="Read screen text out loud"
          aria-label="Speak current screen text"
        >
          <BookOpen className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
