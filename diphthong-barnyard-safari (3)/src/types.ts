export type Level = 1 | 2;

export type GameMode = 'home' | 'practice' | 'quiz' | 'game' | 'interactive' | 'custom' | 'report';

export interface PhonicsQuestion {
  id: string;
  textBefore: string;
  textAfter: string;
  correct: string;
  choices: string[];
  help: string;
  hint: string;
  wordMeaning?: string;
  category: 'oi' | 'oy' | 'ou' | 'ow' | 'au' | 'aw' | 'ew' | 'oo';
}

export interface CowGameQuestion {
  id: string;
  prompt: string;
  targetSound: string;
  correct: string;
  choices: string[];
  help: string;
}

export interface StoryChoice {
  text: string;
  target: string;
  correct: boolean;
}

export interface StoryNode {
  id: string;
  text: string;
  question: string;
  choices: StoryChoice[];
}

export interface Sticker {
  id: string;
  emoji: string;
  name: string;
  fact: string;
  soundText: string;
}

export interface QuizReviewItem {
  questionText: string;
  chosen: string;
  correct: string;
  isRight: boolean;
  help: string;
}
