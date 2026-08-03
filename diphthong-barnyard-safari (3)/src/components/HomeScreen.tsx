import React from 'react';
import { Level, GameMode, Sticker } from '../types';
import { Play, Award, Compass, BookOpen, PlusCircle, HelpCircle, Sparkles } from 'lucide-react';
import { playSfx } from '../utils/audio';

interface HomeScreenProps {
  currentLevel: Level;
  onSetLevel: (lvl: Level) => void;
  onStartMode: (mode: GameMode) => void;
  collectedStickers: Sticker[];
  totalStickers: Sticker[];
  onOpenStickerAlbum: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  currentLevel,
  onSetLevel,
  onStartMode,
  collectedStickers,
  totalStickers,
  onOpenStickerAlbum
}) => {
  const [showChart, setShowChart] = React.useState(false);

  const handleModeClick = (mode: GameMode) => {
    playSfx('click');
    onStartMode(mode);
  };

  const handleLevelChange = (lvl: Level) => {
    playSfx('click');
    onSetLevel(lvl);
  };

  return (
    <div id="screenHome" className="w-full max-w-4xl bg-white rounded-3xl p-6 sm:p-10 border-4 border-slate-200 shadow-xl text-center space-y-8 animate-pop-in">
      {/* Hero Title & Subtitle */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
          <span>🌾 Interactive Phonics Safari</span>
        </div>
        <h1 className="font-fredoka text-3xl sm:text-5xl font-extrabold text-amber-600 tracking-wide drop-shadow-xs flex items-center justify-center gap-3">
          <span className="text-4xl sm:text-5xl">🐄</span>
          <span>Diphthong Barnyard Safari!</span>
          <span className="text-4xl sm:text-5xl">🐓</span>
        </h1>
        <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto font-medium">
          Master vowel sound blends like <strong className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md font-bold">/oi/</strong>, <strong className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md font-bold">/oy/</strong>, <strong className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md font-bold">/ou/</strong>, and <strong className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md font-bold">/ow/</strong> through fun farm games!
        </p>
      </div>

      {/* Level Selector Switch */}
      <div className="bg-slate-100 p-2 rounded-full inline-flex gap-2 border border-slate-200 shadow-inner">
        <button
          id="btnLvl1"
          onClick={() => handleLevelChange(1)}
          className={`px-5 sm:px-8 py-2.5 rounded-full font-fredoka text-base sm:text-lg font-bold transition-all cursor-pointer ${
            currentLevel === 1
              ? 'bg-sky-500 text-white shadow-md scale-102'
              : 'bg-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Level 1: Warm-Up
        </button>
        <button
          id="btnLvl2"
          onClick={() => handleLevelChange(2)}
          className={`px-5 sm:px-8 py-2.5 rounded-full font-fredoka text-base sm:text-lg font-bold transition-all cursor-pointer ${
            currentLevel === 2
              ? 'bg-amber-500 text-white shadow-md scale-102'
              : 'bg-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Level 2: Challenge
        </button>
      </div>

      {/* Quick Phonics Sound Reference Toggle */}
      <div className="flex justify-center">
        <button
          id="btnTogglePhonicsChart"
          onClick={() => setShowChart(!showChart)}
          className="inline-flex items-center gap-2 text-sm text-sky-700 font-bold bg-sky-50 hover:bg-sky-100 px-4 py-2 rounded-full border border-sky-200 transition-all cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-sky-600" />
          <span>{showChart ? 'Hide Diphthong Chart' : 'View Quick Sound Reference Chart'}</span>
        </button>
      </div>

      {/* Phonics Chart Popover */}
      {showChart && (
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 text-left animate-pop-in space-y-2">
          <h4 className="font-fredoka text-amber-900 font-bold text-lg">💡 Quick Sound Rules:</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            <div className="bg-white p-2.5 rounded-xl border border-amber-200">
              <strong className="text-amber-800 text-base font-bold">oi</strong> /oi/
              <p className="text-xs text-slate-600">Middle of words (c<strong>oi</strong>n, s<strong>oi</strong>l, p<strong>oi</strong>nt)</p>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-amber-200">
              <strong className="text-amber-800 text-base font-bold">oy</strong> /oi/
              <p className="text-xs text-slate-600">End of words (t<strong>oy</strong>, j<strong>oy</strong>, enj<strong>oy</strong>)</p>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-amber-200">
              <strong className="text-amber-800 text-base font-bold">ou</strong> /ou/
              <p className="text-xs text-slate-600">Middle of words (h<strong>ou</strong>se, l<strong>ou</strong>d, cl<strong>ou</strong>d)</p>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-amber-200">
              <strong className="text-amber-800 text-base font-bold">ow</strong> /ou/
              <p className="text-xs text-slate-600">End or mid (c<strong>ow</strong>, br<strong>ow</strong>n, pl<strong>ow</strong>)</p>
            </div>
          </div>
        </div>
      )}

      {/* Mode Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
        {/* Practice Mode */}
        <div
          id="modeCardPractice"
          onClick={() => handleModeClick('practice')}
          className="group relative bg-emerald-50/70 hover:bg-emerald-100/90 border-3 border-emerald-200 hover:border-emerald-400 rounded-2xl p-5 cursor-pointer transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="bg-emerald-500 text-white p-2.5 rounded-xl shadow-xs">
              <Play className="w-6 h-6 fill-white" />
            </div>
            <span className="text-2xl">🌱</span>
          </div>
          <h3 className="font-fredoka text-xl text-slate-800 font-bold group-hover:text-emerald-800">
            PRACTICE PLAYGROUND
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Get instant friendly tips, audio hints, and phonetic corrections after every puzzle!
          </p>
        </div>

        {/* Quiz Mode */}
        <div
          id="modeCardQuiz"
          onClick={() => handleModeClick('quiz')}
          className="group relative bg-purple-50/70 hover:bg-purple-100/90 border-3 border-purple-200 hover:border-purple-400 rounded-2xl p-5 cursor-pointer transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="bg-purple-600 text-white p-2.5 rounded-xl shadow-xs">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-2xl">📝</span>
          </div>
          <h3 className="font-fredoka text-xl text-slate-800 font-bold group-hover:text-purple-800">
            SUPER VOWEL QUIZ
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Test your skills! Answer all puzzles, earn points, and view your score review card!
          </p>
        </div>

        {/* Cow Game Mode */}
        <div
          id="modeCardGame"
          onClick={() => handleModeClick('game')}
          className="group relative bg-amber-50/70 hover:bg-amber-100/90 border-3 border-amber-200 hover:border-amber-400 rounded-2xl p-5 cursor-pointer transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="bg-amber-500 text-white p-2.5 rounded-xl shadow-xs">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-2xl">🐄</span>
          </div>
          <h3 className="font-fredoka text-xl text-slate-800 font-bold group-hover:text-amber-800">
            MOO-VE THE COW GAME
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Match the target vowel sounds to walk Bessie the cow across the green pasture home!
          </p>
        </div>

        {/* Story Time Mode */}
        <div
          id="modeCardStory"
          onClick={() => handleModeClick('interactive')}
          className="group relative bg-sky-50/70 hover:bg-sky-100/90 border-3 border-sky-200 hover:border-sky-400 rounded-2xl p-5 cursor-pointer transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="bg-sky-500 text-white p-2.5 rounded-xl shadow-xs">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-2xl">📖</span>
          </div>
          <h3 className="font-fredoka text-xl text-slate-800 font-bold group-hover:text-sky-800">
            STORY TIME ADVENTURE
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Read a mini-adventure, spot highlighted diphthongs, and choose your branching choices!
          </p>
        </div>
      </div>

      {/* Custom Word Builder Launcher */}
      <div className="bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-2 border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-xs">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 text-white p-3 rounded-2xl shadow-xs">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-fredoka text-lg font-bold text-amber-950">Custom Word Builder</h4>
            <p className="text-xs sm:text-sm text-slate-600">Create or auto-generate your own custom phonics puzzles!</p>
          </div>
        </div>
        <button
          id="btnCustomBuilder"
          onClick={() => handleModeClick('custom')}
          className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-fredoka px-5 py-2.5 rounded-xl font-bold transition-all shadow-md cursor-pointer whitespace-nowrap"
        >
          Build Custom Word ➔
        </button>
      </div>

      {/* Sticker Album Bar */}
      <div className="pt-2 border-t border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-fredoka text-lg text-slate-700 font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>My Barnyard Sticker Collection</span>
          </h3>
          <button
            id="btnOpenStickerAlbumHome"
            onClick={onOpenStickerAlbum}
            className="text-xs sm:text-sm text-sky-600 hover:text-sky-800 font-bold underline cursor-pointer"
          >
            View All ({collectedStickers.length}/{totalStickers.length})
          </button>
        </div>

        <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-4 min-h-[70px] flex items-center justify-center flex-wrap gap-3">
          {collectedStickers.length === 0 ? (
            <span className="text-slate-400 text-sm italic font-medium">
              No stickers unlocked yet. Complete any game mode to earn your first farm animal badge!
            </span>
          ) : (
            collectedStickers.map((s, idx) => (
              <span
                key={`${s.id}-${idx}`}
                className="text-3xl sm:text-4xl hover:scale-125 transition-transform cursor-pointer"
                title={`${s.name}: ${s.fact}`}
                onClick={onOpenStickerAlbum}
              >
                {s.emoji}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
