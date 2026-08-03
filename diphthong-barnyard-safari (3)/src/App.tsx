import { useState, useEffect } from 'react';
import { Level, GameMode, Sticker, QuizReviewItem, PhonicsQuestion } from './types';
import { QUESTIONS_LEVEL_1, QUESTIONS_LEVEL_2 } from './data/questions';
import { STICKER_POOL } from './data/stickers';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { RunnerScreen } from './components/RunnerScreen';
import { CowGameScreen } from './components/CowGameScreen';
import { StoryScreen } from './components/StoryScreen';
import { ReportScreen } from './components/ReportScreen';
import { StickerAlbumModal } from './components/StickerAlbumModal';
import { CustomWordGenerator } from './components/CustomWordGenerator';
import { HighlightedTextReader } from './components/HighlightedTextReader';
import { speakText, cancelSpeech } from './utils/audio';

export default function App() {
  const [currentLevel, setCurrentLevel] = useState<Level>(1);
  const [currentMode, setCurrentMode] = useState<GameMode>('home');
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [collectedStickers, setCollectedStickers] = useState<Sticker[]>(() => {
    try {
      const saved = localStorage.getItem('diphthong_safari_stickers');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);

  // Runner state
  const [runnerQuestions, setRunnerQuestions] = useState<PhonicsQuestion[]>([]);
  const [lastModeFinished, setLastModeFinished] = useState<GameMode>('practice');
  const [quizReviews, setQuizReviews] = useState<QuizReviewItem[]>([]);
  const [newlyUnlockedSticker, setNewlyUnlockedSticker] = useState<Sticker | null>(null);

  // Custom question state
  const [customQuestion, setCustomQuestion] = useState<PhonicsQuestion | null>(null);

  // Save stickers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('diphthong_safari_stickers', JSON.stringify(collectedStickers));
    } catch {
      // ignore
    }
  }, [collectedStickers]);

  const handleStartMode = (mode: GameMode) => {
    cancelSpeech();
    setNewlyUnlockedSticker(null);

    if (mode === 'practice' || mode === 'quiz') {
      const pool = currentLevel === 1 ? QUESTIONS_LEVEL_1 : QUESTIONS_LEVEL_2;
      // Shuffle copy
      const shuffled = [...pool].sort(() => 0.5 - Math.random());
      setRunnerQuestions(shuffled);
    }

    setCurrentMode(mode);
  };

  const handleSetLevel = (lvl: Level) => {
    setCurrentLevel(lvl);
  };

  const awardRandomSticker = (): Sticker | null => {
    const uncollected = STICKER_POOL.filter(s => !collectedStickers.some(cs => cs.id === s.id));
    const targetPool = uncollected.length > 0 ? uncollected : STICKER_POOL;
    const picked = targetPool[Math.floor(Math.random() * targetPool.length)];

    if (!collectedStickers.some(s => s.id === picked.id)) {
      setCollectedStickers(prev => [...prev, picked]);
    }
    return picked;
  };

  const handleFinishRunner = (scoreGained: number, reviews?: QuizReviewItem[]) => {
    setScore(prev => prev + scoreGained);
    if (scoreGained > 0) setStreak(prev => prev + 1);

    setLastModeFinished(currentMode);
    if (reviews) setQuizReviews(reviews);

    const sticker = awardRandomSticker();
    setNewlyUnlockedSticker(sticker);

    setCurrentMode('report');
  };

  const handleFinishGame = (scoreGained: number) => {
    setScore(prev => prev + scoreGained);
    if (scoreGained > 0) setStreak(prev => prev + 1);

    setLastModeFinished('game');
    const sticker = awardRandomSticker();
    setNewlyUnlockedSticker(sticker);

    setCurrentMode('report');
  };

  const handleFinishStory = (scoreGained: number) => {
    setScore(prev => prev + scoreGained);
    if (scoreGained > 0) setStreak(prev => prev + 1);

    setLastModeFinished('interactive');
    const sticker = awardRandomSticker();
    setNewlyUnlockedSticker(sticker);

    setCurrentMode('report');
  };

  const handlePlayCustomWord = (q: PhonicsQuestion) => {
    setCustomQuestion(q);
    setRunnerQuestions([q]);
    setCurrentMode('practice');
  };

  const handleSpeakContext = () => {
    // If text is highlighted on screen, prioritize reading the highlighted text!
    const activeSelection = window.getSelection()?.toString().trim();
    if (activeSelection && activeSelection.length > 0) {
      speakText(activeSelection);
      return;
    }

    let msg = '';
    if (currentMode === 'home') {
      msg = 'Welcome to Diphthong Barnyard Safari! Choose Level 1 or Level 2, then pick a game mode to start practicing vowel sound blends!';
    } else if (currentMode === 'practice') {
      msg = 'Practice Playground mode. Tap a sound block to complete the word, then press Check Sound!';
    } else if (currentMode === 'quiz') {
      msg = 'Super Vowel Quiz mode. Answer all questions to unlock your score report card!';
    } else if (currentMode === 'game') {
      msg = 'Moo-ve the Cow game mode. Match the target diphthong sound to help Bessie walk across the pasture!';
    } else if (currentMode === 'interactive') {
      msg = 'Barnyard Story Adventures. Read the story and tap your path choices to advance!';
    } else if (currentMode === 'custom') {
      msg = 'Custom Word Builder. Create custom phonics word puzzles or generate new ones with Gemini AI!';
    } else if (currentMode === 'report') {
      msg = `Splendid Effort! You finished ${lastModeFinished} mode and scored ${score} total points!`;
    }
    speakText(msg);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF6] text-[#2D3748] flex flex-col items-center justify-between p-4 sm:p-6 antialiased selection:bg-purple-200 selection:text-purple-950">
      {/* Floating Reader for highlighted text */}
      <HighlightedTextReader />

      <div className="w-full flex flex-col items-center max-w-4xl">
        {/* Global Navigation Header */}
        <Header
          score={score}
          streak={streak}
          collectedCount={collectedStickers.length}
          totalStickersCount={STICKER_POOL.length}
          currentMode={currentMode}
          onGoHome={() => setCurrentMode('home')}
          onOpenStickerAlbum={() => setIsAlbumOpen(true)}
          onSpeakContext={handleSpeakContext}
        />

        {/* Dynamic View Mode Router */}
        <main className="w-full flex justify-center">
          {currentMode === 'home' && (
            <HomeScreen
              currentLevel={currentLevel}
              onSetLevel={handleSetLevel}
              onStartMode={handleStartMode}
              collectedStickers={collectedStickers}
              totalStickers={STICKER_POOL}
              onOpenStickerAlbum={() => setIsAlbumOpen(true)}
            />
          )}

          {(currentMode === 'practice' || currentMode === 'quiz') && (
            <RunnerScreen
              mode={currentMode}
              questions={customQuestion ? [customQuestion] : runnerQuestions}
              onFinishRunner={handleFinishRunner}
            />
          )}

          {currentMode === 'game' && (
            <CowGameScreen onFinishGame={handleFinishGame} />
          )}

          {currentMode === 'interactive' && (
            <StoryScreen onFinishStory={handleFinishStory} />
          )}

          {currentMode === 'custom' && (
            <CustomWordGenerator
              onPlayCustomWord={handlePlayCustomWord}
              onBackToHome={() => setCurrentMode('home')}
            />
          )}

          {currentMode === 'report' && (
            <ReportScreen
              lastMode={lastModeFinished}
              totalScore={score}
              newSticker={newlyUnlockedSticker}
              quizReviews={quizReviews}
              onReturnHome={() => {
                setCustomQuestion(null);
                setCurrentMode('home');
              }}
              onPlayAgain={() => {
                handleStartMode(lastModeFinished);
              }}
            />
          )}
        </main>
      </div>

      {/* Interactive Sticker Album Modal */}
      {isAlbumOpen && (
        <StickerAlbumModal
          collectedStickers={collectedStickers}
          onClose={() => setIsAlbumOpen(false)}
        />
      )}

      {/* Child Friendly Footer */}
      <footer className="mt-8 text-center text-xs text-slate-500 font-medium">
        <p>🌾 Diphthong Barnyard Safari — Interactive Phonics Learning</p>
      </footer>
    </div>
  );
}
