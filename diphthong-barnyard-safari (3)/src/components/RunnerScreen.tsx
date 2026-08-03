import React, { useState, useEffect } from 'react';
import { PhonicsQuestion, GameMode, QuizReviewItem } from '../types';
import { Volume2, Lightbulb, ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { playSfx, speakText } from '../utils/audio';

interface RunnerScreenProps {
  mode: GameMode; // 'practice' or 'quiz'
  questions: PhonicsQuestion[];
  onFinishRunner: (scoreGained: number, reviewItems?: QuizReviewItem[]) => void;
}

export const RunnerScreen: React.FC<RunnerScreenProps> = ({
  mode,
  questions,
  onFinishRunner
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [hasAnswered, setHasAnswered] = useState(false);
  const [scoreAcc, setScoreAcc] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);
  const [quizReviews, setQuizReviews] = useState<QuizReviewItem[]>([]);
  const [showHint, setShowHint] = useState(false);

  const currentQ = questions[currentIndex];

  useEffect(() => {
    // Reset state per question
    setSelectedChoice('');
    setHasAnswered(false);
    setFeedback(null);
    setShowHint(false);
  }, [currentIndex, currentQ, mode]);

  if (!currentQ) {
    return null;
  }

  const handleSelectOption = (choice: string) => {
    if (hasAnswered && mode === 'practice') return;
    playSfx('click');
    setSelectedChoice(choice);
  };

  const handleReadWord = () => {
    const fill = selectedChoice || '__';
    const fullWord = `${currentQ.textBefore}${fill}${currentQ.textAfter}`;
    speakText(fullWord);
  };

  const handleReadHint = () => {
    setShowHint(true);
    speakText(`Hint: ${currentQ.hint}`);
  };

  const handleAction = () => {
    if (!selectedChoice) {
      speakText('Please tap a sound block choice first!');
      return;
    }

    const isCorrect = selectedChoice === currentQ.correct;

    if (mode === 'practice') {
      if (!hasAnswered) {
        setHasAnswered(true);
        if (isCorrect) {
          playSfx('correct');
          setScoreAcc(prev => prev + 10);
          const text = `⭐ Tremendous! ${currentQ.help}`;
          setFeedback({ isCorrect: true, text });
        } else {
          playSfx('incorrect');
          const text = `Nice try! The correct block is '${currentQ.correct}'. ${currentQ.help}`;
          setFeedback({ isCorrect: false, text });
        }
      } else {
        // Advance
        if (currentIndex + 1 < questions.length) {
          setCurrentIndex(prev => prev + 1);
        } else {
          onFinishRunner(scoreAcc);
        }
      }
    } else {
      // Quiz Mode - record review item & immediately advance
      const reviewItem: QuizReviewItem = {
        questionText: `${currentQ.textBefore || ''} [${currentQ.correct}] ${currentQ.textAfter || ''}`,
        chosen: selectedChoice,
        correct: currentQ.correct,
        isRight: isCorrect,
        help: currentQ.help
      };

      const nextReviews = [...quizReviews, reviewItem];
      setQuizReviews(nextReviews);

      const nextScore = isCorrect ? scoreAcc + 10 : scoreAcc;
      if (isCorrect) playSfx('click');

      if (currentIndex + 1 < questions.length) {
        setScoreAcc(nextScore);
        setCurrentIndex(prev => prev + 1);
      } else {
        onFinishRunner(nextScore, nextReviews);
      }
    }
  };

  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div id="screenRunner" className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border-4 border-slate-200 shadow-xl space-y-6 animate-pop-in text-center">
      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-500">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{progressPercent}% Completed</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
          <div
            id="runnerProgress"
            className="bg-amber-400 h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Screen Title */}
      <div>
        <h2 id="runnerTitle" className="font-fredoka text-2xl sm:text-3xl font-extrabold text-sky-600">
          {mode === 'practice' ? '🌱 Practice Playground' : '📝 Super Vowel Quiz'}
        </h2>
        <p id="runnerInstructions" className="text-slate-600 text-sm sm:text-base font-medium mt-1">
          Pick the missing diphthong block to complete the word!
        </p>
      </div>

      {/* Interactive Phonics Word Building Area */}
      <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-6 flex flex-col items-center gap-4">
        <div id="phonicsBlockArea" className="flex items-center justify-center gap-2 sm:gap-4 flex-wrap my-2">
          {currentQ.textBefore && (
            <div className="bg-slate-200 text-slate-800 font-fredoka font-bold text-3xl sm:text-4xl w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-xs border-2 border-slate-300">
              {currentQ.textBefore}
            </div>
          )}

          {/* Blank Target Block */}
          <div
            id="targetBlankBlock"
            className={`font-fredoka font-extrabold text-3xl sm:text-4xl px-4 h-16 sm:h-20 min-w-16 sm:min-w-24 rounded-2xl flex items-center justify-center transition-all border-3 ${
              selectedChoice
                ? 'bg-sky-100 border-sky-400 text-sky-700 shadow-md scale-105'
                : 'bg-sky-50 border-dashed border-sky-300 text-sky-400 animate-pulse'
            }`}
          >
            {selectedChoice || '?'}
          </div>

          {currentQ.textAfter && (
            <div className="bg-slate-200 text-slate-800 font-fredoka font-bold text-3xl sm:text-4xl w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-xs border-2 border-slate-300">
              {currentQ.textAfter}
            </div>
          )}
        </div>

        {/* Listen & Hint Bar */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleReadWord}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full shadow-2xs transition-all cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-purple-600" />
            <span>Listen to Word</span>
          </button>

          <button
            onClick={handleReadHint}
            className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full shadow-2xs transition-all cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-amber-600" />
            <span>{showHint ? 'Re-read Hint' : 'Get Hint'}</span>
          </button>
        </div>

        {showHint && (
          <div className="bg-amber-100/80 border border-amber-300 text-amber-950 text-xs sm:text-sm p-3 rounded-xl animate-pop-in">
            <strong>💡 Hint:</strong> {currentQ.hint}
          </div>
        )}
      </div>

      {/* Options Choices Grid */}
      <div id="optionsContainer" className="grid grid-cols-2 gap-3 sm:gap-4 max-w-lg mx-auto">
        {currentQ.choices.map((choice) => {
          const isSelected = selectedChoice === choice;
          return (
            <button
              key={choice}
              onClick={() => handleSelectOption(choice)}
              className={`font-fredoka text-2xl sm:text-3xl font-bold p-4 sm:p-5 rounded-2xl border-3 transition-all cursor-pointer min-h-[70px] flex items-center justify-center ${
                isSelected
                  ? 'bg-sky-500 text-white border-sky-600 shadow-md scale-102'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 hover:border-sky-400'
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
          id="runnerFeedback"
          className={`p-4 rounded-2xl text-left text-sm sm:text-base font-medium animate-pop-in border-2 ${
            feedback.isCorrect
              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
              : 'bg-rose-50 border-rose-400 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {feedback.isCorrect ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <HelpCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-bold">{feedback.isCorrect ? 'Awesome job!' : 'Learning moment!'}</p>
              <p>{feedback.text}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="pt-2">
        <button
          id="runnerActionBtn"
          onClick={handleAction}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-fredoka text-xl px-10 py-3.5 rounded-full shadow-lg transition-all cursor-pointer font-bold"
        >
          <span>
            {mode === 'practice'
              ? !hasAnswered
                ? 'Check Sound'
                : currentIndex + 1 < questions.length
                ? 'Next Question'
                : 'Finish Practice'
              : currentIndex + 1 < questions.length
              ? 'Lock In & Next'
              : 'Submit Quiz'}
          </span>
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
