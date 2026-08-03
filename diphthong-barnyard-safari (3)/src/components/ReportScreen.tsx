import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { GameMode, QuizReviewItem, Sticker } from '../types';
import { Trophy, Sparkles, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { playSfx, speakText } from '../utils/audio';

interface ReportScreenProps {
  lastMode: GameMode;
  totalScore: number;
  newSticker: Sticker | null;
  quizReviews: QuizReviewItem[];
  onReturnHome: () => void;
  onPlayAgain: () => void;
}

export const ReportScreen: React.FC<ReportScreenProps> = ({
  lastMode,
  totalScore,
  newSticker,
  quizReviews,
  onReturnHome,
  onPlayAgain
}) => {
  useEffect(() => {
    // Fire festive confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    playSfx('fanfare');
  }, [newSticker, totalScore]);

  return (
    <div id="screenReport" className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-10 border-4 border-slate-200 shadow-xl space-y-6 animate-pop-in text-center">
      <div className="space-y-2">
        <div className="inline-flex p-4 bg-amber-100 text-amber-600 rounded-full shadow-inner animate-bounce-subtle">
          <Trophy className="w-12 h-12" />
        </div>
        <h2 className="font-fredoka text-3xl sm:text-4xl font-extrabold text-amber-600">
          Splendid Effort!
        </h2>
        <p className="text-slate-600 text-base sm:text-lg font-medium">
          You finished <span className="capitalize font-bold text-amber-700">{lastMode}</span> mode!
        </p>
      </div>

      {/* Bonus Sticker Unlock Banner */}
      {newSticker && (
        <div id="stickerRewardArea" className="bg-gradient-to-r from-amber-50 via-yellow-100 to-amber-50 border-3 border-amber-300 rounded-3xl p-6 shadow-md space-y-2 animate-pop-in">
          <div className="flex items-center justify-center gap-2 text-amber-800 font-fredoka font-bold text-lg">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <span>🎉 Bonus Barnyard Sticker Unlocked!</span>
          </div>
          <div id="newStickerView" className="text-6xl sm:text-7xl py-2 animate-bounce-subtle">
            {newSticker.emoji}
          </div>
          <h3 className="font-fredoka text-xl font-bold text-amber-950">{newSticker.name}</h3>
          <p className="text-sm text-slate-700 italic max-w-md mx-auto">{newSticker.fact}</p>
        </div>
      )}

      {/* Quiz Review Section (if Quiz Mode) */}
      {lastMode === 'quiz' && quizReviews.length > 0 && (
        <div className="text-left space-y-3">
          <h3 className="font-fredoka text-xl text-slate-800 font-bold border-b border-slate-200 pb-2">
            📝 Quiz Review Cards:
          </h3>
          <div id="reviewSection" className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {quizReviews.map((rev, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border-2 text-sm sm:text-base space-y-1 ${
                  rev.isRight
                    ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50/80 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold font-fredoka text-base">
                  {rev.isRight ? (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                  <span>
                    Word Puzzle: <strong className="font-mono bg-white px-2 py-0.5 rounded border">{rev.questionText}</strong>
                  </span>
                </div>
                <p className="text-xs sm:text-sm pl-7">
                  {rev.isRight ? (
                    <span>You locked in <strong className="text-emerald-700">'{rev.chosen}'</strong> (Correct!)</span>
                  ) : (
                    <span>
                      You picked <s>'{rev.chosen}'</s>, but the correct diphthong chunk is{' '}
                      <strong className="text-rose-700 font-bold text-base">'{rev.correct}'</strong>. {rev.help}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Navigation Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-200">
        <button
          onClick={onPlayAgain}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-fredoka text-lg px-6 py-3 rounded-full shadow-md cursor-pointer transition-all font-bold"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Play Mode Again</span>
        </button>

        <button
          onClick={onReturnHome}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-fredoka text-lg px-8 py-3 rounded-full shadow-md cursor-pointer transition-all font-bold"
        >
          <span>Return to Home</span>
        </button>
      </div>
    </div>
  );
};
