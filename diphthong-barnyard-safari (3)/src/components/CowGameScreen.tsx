import React, { useState, useEffect } from 'react';
import { CowGameQuestion } from '../types';
import { COW_GAME_QUESTIONS } from '../data/questions';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { playSfx, speakText } from '../utils/audio';

interface CowGameScreenProps {
  onFinishGame: (scoreGained: number) => void;
}

export const CowGameScreen: React.FC<CowGameScreenProps> = ({ onFinishGame }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [hasAnswered, setHasAnswered] = useState(false);
  const [scoreAcc, setScoreAcc] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  const currentQ = COW_GAME_QUESTIONS[currentIndex];

  useEffect(() => {
    setSelectedChoice('');
    setHasAnswered(false);
    setFeedback(null);
  }, [currentIndex, currentQ]);

  if (!currentQ) return null;

  const handleChoiceSelect = (choice: string) => {
    if (hasAnswered) return;
    playSfx('click');
    setSelectedChoice(choice);
  };

  const handleAction = () => {
    if (!selectedChoice) {
      speakText('Tap a farm word choice block first!');
      return;
    }

    if (!hasAnswered) {
      setHasAnswered(true);
      const isCorrect = selectedChoice === currentQ.correct;

      if (isCorrect) {
        playSfx('moo');
        playSfx('correct');
        setScoreAcc(prev => prev + 10);
        const text = `🐄 Mooo-ve forward! Spectacular! ${currentQ.help}`;
        setFeedback({ isCorrect: true, text });
      } else {
        playSfx('incorrect');
        const text = `Bessie is still thinking! The target match word was '${currentQ.correct}'. ${currentQ.help}`;
        setFeedback({ isCorrect: false, text });
      }
    } else {
      setSelectedChoice('');
      if (currentIndex + 1 < COW_GAME_QUESTIONS.length) {
        setCurrentIndex(prev => prev + 1);
      } else {
        onFinishGame(scoreAcc);
      }
    }
  };

  // Cow progress along pasture track (from 5% left to 80% left)
  const cowLeftPos = 5 + (currentIndex / COW_GAME_QUESTIONS.length) * 75;

  return (
    <div id="screenGame" className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border-4 border-slate-200 shadow-xl space-y-6 animate-pop-in text-center">
      <div>
        <h2 className="font-fredoka text-3xl font-extrabold text-amber-600 flex items-center justify-center gap-2">
          <span>🐄 Moo-ve the Cow!</span>
        </h2>
        <p id="gameInstructions" className="text-slate-600 text-sm sm:text-base font-medium mt-1">
          Match the diphthong vowel sound to help Bessie walk across the pasture!
        </p>
      </div>

      {/* Game Track Graphic Scene */}
      <div className="relative bg-gradient-to-b from-sky-100 via-emerald-100 to-emerald-200 border-3 border-emerald-300 h-40 sm:h-48 rounded-2xl overflow-hidden shadow-inner flex items-end px-4 pb-3">
        {/* Sun & Clouds background accents */}
        <div className="absolute top-3 right-8 text-3xl animate-pulse">☀️</div>
        <div className="absolute top-4 left-10 text-2xl opacity-80">☁️</div>
        <div className="absolute top-8 left-1/2 text-2xl opacity-70">☁️</div>

        {/* Fence line */}
        <div className="absolute bottom-10 left-0 right-0 h-1 border-t-2 border-dashed border-emerald-400 opacity-60" />

        {/* Goal Barn */}
        <div className="absolute bottom-3 right-4 text-4xl sm:text-5xl transition-transform hover:scale-110">
          🏡
        </div>

        {/* Animated Cow Sprite */}
        <div
          id="cowActor"
          className="absolute bottom-3 text-4xl sm:text-5xl transition-all duration-700 ease-out font-fredoka flex flex-col items-center"
          style={{ left: `${cowLeftPos}%` }}
        >
          <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 font-bold px-1.5 py-0.5 rounded-full shadow-xs whitespace-nowrap mb-0.5">
            Bessie
          </span>
          <span className="animate-bounce-subtle">🐄</span>
        </div>
      </div>

      {/* Target Sound Matching Challenge Prompt */}
      <div id="gamePromptText" className="bg-amber-50 border-2 border-amber-200 p-4 sm:p-5 rounded-2xl text-lg sm:text-2xl font-fredoka text-amber-950 font-bold shadow-xs">
        {currentQ.prompt}
      </div>

      {/* Options Grid */}
      <div id="gameOptionsContainer" className="grid grid-cols-2 gap-3 sm:gap-4 max-w-lg mx-auto">
        {currentQ.choices.map((choice) => {
          const isSelected = selectedChoice === choice;
          return (
            <button
              key={choice}
              onClick={() => handleChoiceSelect(choice)}
              className={`font-fredoka text-xl sm:text-2xl font-bold p-4 rounded-2xl border-3 transition-all cursor-pointer min-h-[65px] flex items-center justify-center ${
                isSelected
                  ? 'bg-amber-500 text-white border-amber-600 shadow-md scale-102'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 hover:border-amber-400'
              }`}
            >
              {choice}
            </button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          id="gameFeedback"
          className={`p-4 rounded-2xl text-left text-sm sm:text-base font-medium animate-pop-in border-2 ${
            feedback.isCorrect
              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
              : 'bg-amber-50 border-amber-400 text-amber-900'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">{feedback.isCorrect ? 'Moo-velous!' : 'Keep Going!'}</p>
              <p>{feedback.text}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="pt-2">
        <button
          id="gameActionBtn"
          onClick={handleAction}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-fredoka text-xl px-10 py-3.5 rounded-full shadow-lg transition-all cursor-pointer font-bold"
        >
          <span>
            {!hasAnswered
              ? 'Check Match'
              : currentIndex + 1 < COW_GAME_QUESTIONS.length
              ? 'Advance Cow'
              : 'Finish Game'}
          </span>
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
