import React, { useState, useEffect } from 'react';
import { STORY_NODES } from '../data/questions';
import { StoryChoice } from '../types';
import { BookOpen, Volume2, Sparkles, ArrowRight } from 'lucide-react';
import { playSfx, speakText } from '../utils/audio';

interface StoryScreenProps {
  onFinishStory: (scoreGained: number) => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({ onFinishStory }) => {
  const [currentNodeId, setCurrentNodeId] = useState<string>('start');
  const [selectedChoice, setSelectedChoice] = useState<StoryChoice | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [scoreAcc, setScoreAcc] = useState<number>(0);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);

  const node = STORY_NODES[currentNodeId] || STORY_NODES['start'];

  useEffect(() => {
    setSelectedChoice(null);
    setHasAnswered(false);
    setFeedbackText(null);
  }, [currentNodeId]);

  const handleReadPassage = () => {
    const cleanPassage = node.text.replace(/<\/?[^>]+(>|$)/g, '');
    speakText(`${cleanPassage} ... ${node.question}`);
  };

  const handleSelectChoice = (choice: StoryChoice) => {
    if (hasAnswered) return;
    playSfx('click');
    setSelectedChoice(choice);
  };

  const handleAction = () => {
    if (!selectedChoice) {
      speakText('Please pick an action path choice first!');
      return;
    }

    if (!hasAnswered) {
      setHasAnswered(true);
      if (selectedChoice.correct) {
        playSfx('correct');
        setScoreAcc(prev => prev + 10);
        const fb = '☀️ Wonderful choice! That moves our story forward!';
        setFeedbackText(fb);
      } else {
        playSfx('incorrect');
        const fb = "Oh! That choice leads to a dead end. Let's try the other option!";
        setFeedbackText(fb);
      }
    } else {
      if (selectedChoice.target === 'FINISH') {
        onFinishStory(scoreAcc);
      } else {
        setCurrentNodeId(selectedChoice.target);
      }
    }
  };

  return (
    <div id="screenInteractive" className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border-4 border-slate-200 shadow-xl space-y-6 animate-pop-in text-center">
      <div className="space-y-1">
        <h2 className="font-fredoka text-3xl font-extrabold text-sky-600 flex items-center justify-center gap-2">
          <BookOpen className="w-8 h-8 text-sky-500" />
          <span>Barnyard Story Adventures</span>
        </h2>
        <p className="text-slate-600 text-sm sm:text-base font-medium">
          Read the story carefully, spot the highlighted diphthong sounds, and choose your path!
        </p>
      </div>

      {/* Story Passage Box with highlighted diphthong words */}
      <div className="relative bg-sky-50/80 border-l-8 border-sky-500 rounded-r-2xl p-6 text-left shadow-inner space-y-4">
        <button
          onClick={handleReadPassage}
          className="absolute top-3 right-3 bg-white hover:bg-sky-100 border border-sky-300 text-sky-700 p-2 rounded-full shadow-xs cursor-pointer"
          title="Read story out loud"
        >
          <Volume2 className="w-5 h-5" />
        </button>

        <div
          id="passageDisplay"
          className="text-lg sm:text-2xl text-slate-800 leading-relaxed font-serif"
          dangerouslySetInnerHTML={{ __html: node.text }}
        />

        <div className="pt-2 border-t border-sky-200">
          <p className="font-fredoka text-base sm:text-lg font-bold text-sky-900">
            ❓ {node.question}
          </p>
        </div>
      </div>

      {/* Branching Choices Grid */}
      <div id="branchOptions" className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {node.choices.map((ch, idx) => {
          const isSelected = selectedChoice?.text === ch.text;
          return (
            <button
              key={idx}
              onClick={() => handleSelectChoice(ch)}
              className={`font-fredoka text-base sm:text-lg font-bold p-4 rounded-2xl border-3 transition-all cursor-pointer min-h-[60px] text-left flex items-center justify-between ${
                isSelected
                  ? 'bg-sky-500 text-white border-sky-600 shadow-md scale-102'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 hover:border-sky-400'
              }`}
            >
              <span>{ch.text}</span>
              {isSelected && <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Story Feedback Box */}
      {feedbackText && (
        <div
          id="storyFeedback"
          className={`p-4 rounded-2xl text-left text-sm sm:text-base font-medium animate-pop-in border-2 ${
            selectedChoice?.correct
              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
              : 'bg-rose-50 border-rose-400 text-rose-900'
          }`}
        >
          {feedbackText}
        </div>
      )}

      {/* Action Button */}
      <div className="pt-2">
        <button
          id="storyActionBtn"
          onClick={handleAction}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-fredoka text-xl px-10 py-3.5 rounded-full shadow-lg transition-all cursor-pointer font-bold"
        >
          <span>
            {!hasAnswered
              ? 'Choose Path'
              : selectedChoice?.target === 'FINISH'
              ? 'Finish Story'
              : 'Continue Adventure'}
          </span>
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
