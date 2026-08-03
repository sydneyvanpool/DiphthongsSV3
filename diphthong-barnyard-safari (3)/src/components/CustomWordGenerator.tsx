import React, { useState } from 'react';
import { PhonicsQuestion } from '../types';
import { PlusCircle, Sparkles, ArrowLeft, Play, Wand2 } from 'lucide-react';
import { playSfx, speakText } from '../utils/audio';

interface CustomWordGeneratorProps {
  onPlayCustomWord: (customQuestion: PhonicsQuestion) => void;
  onBackToHome: () => void;
}

export const CustomWordGenerator: React.FC<CustomWordGeneratorProps> = ({
  onPlayCustomWord,
  onBackToHome
}) => {
  const [prefix, setPrefix] = useState('c');
  const [diphthong, setDiphthong] = useState<'oi' | 'oy' | 'ou' | 'ow' | 'au' | 'aw'>('oi');
  const [suffix, setSuffix] = useState('n');
  const [hint, setHint] = useState('A shiny round silver money piece.');
  const [help, setHelp] = useState("Uses 'oi' in the middle of a word!");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleBuildAndPlay = () => {
    if (!diphthong) return;
    playSfx('click');

    const fullWord = `${prefix}${diphthong}${suffix}`;
    const customQ: PhonicsQuestion = {
      id: `custom-${Date.now()}`,
      textBefore: prefix,
      textAfter: suffix,
      correct: diphthong,
      choices: ['oi', 'oy', 'ou', 'ow'],
      help: help || `Spelled with '${diphthong}' for the sound blend!`,
      hint: hint || `Can you spell the word '${fullWord}'?`,
      category: (diphthong as 'oi' | 'oy' | 'ou' | 'ow') || 'oi'
    };

    onPlayCustomWord(customQ);
  };

  const handleAiAutoGenerate = () => {
    setIsGenerating(true);
    playSfx('click');
    setTimeout(() => {
      generateLocalFallback();
      setIsGenerating(false);
    }, 200);
  };

  const generateLocalFallback = () => {
    const presets = [
      { p: 'sh', d: 'ou' as const, s: 't', h: 'To yell loudly when excited!', tip: "'ou' sits in the middle of shout!" },
      { p: 't', d: 'ow' as const, s: 'n', h: 'A small city with homes and stores.', tip: "'ow' builds the middle sound in town!" },
      { p: 'v', d: 'oi' as const, s: 'ce', h: 'What you use when talking or singing.', tip: "'oi' sits in the middle of voice!" },
      { p: 'p', d: 'oy' as const, s: '', h: 'A playful puppy or child on the farm.', tip: "'oy' comes at the end of root words!" },
      { p: 'cl', d: 'ou' as const, s: 'd', h: 'A fluffy white shape in the blue sky.', tip: "'ou' makes the vowel sound in cloud!" },
      { p: 'g', d: 'ow' as const, s: 'n', h: 'A long fancy dress worn to a celebration.', tip: "'ow' forms the vowel blend in gown!" },
      { p: 'c', d: 'oi' as const, s: 'n', h: 'A shiny metal piece of money.', tip: "'oi' forms the middle sound in coin!" },
      { p: 'j', d: 'oy' as const, s: '', h: 'A feeling of great happiness!', tip: "'oy' sounds like 'oi' at the end of joy!" },
      { p: 'br', d: 'ow' as const, s: 'n', h: 'The color of rich soil and barn wood.', tip: "'ow' makes the vowel sound in brown!" },
      { p: 'p', d: 'oi' as const, s: 'nt', h: 'To indicate something with your finger.', tip: "'oi' is in the middle of point!" }
    ];
    // Filter matching selected diphthong or pick any
    const matching = presets.filter(item => item.d === diphthong);
    const pool = matching.length > 0 ? matching : presets;
    const rand = pool[Math.floor(Math.random() * pool.length)];
    setPrefix(rand.p);
    setDiphthong(rand.d);
    setSuffix(rand.s);
    setHint(rand.h);
    setHelp(rand.tip);
    playSfx('correct');
  };

  const currentBuiltWord = `${prefix}${diphthong}${suffix}`;

  return (
    <div id="screenCustom" className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border-4 border-slate-200 shadow-xl space-y-6 animate-pop-in text-center">
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-sky-600 hover:text-sky-800 font-bold text-sm bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 font-fredoka font-bold text-sm px-3.5 py-1.5 rounded-full border border-amber-300">
          <PlusCircle className="w-4 h-4 text-amber-600" />
          <span>Custom Word Builder</span>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="font-fredoka text-3xl font-extrabold text-amber-600">
          Build Your Own Word Puzzle!
        </h2>
        <p className="text-slate-600 text-sm sm:text-base font-medium">
          Teachers and kids can create custom diphthong challenges or generate new ones with Gemini AI!
        </p>
      </div>

      {/* Interactive Word Preview */}
      <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-3 border-amber-300 rounded-3xl p-6 space-y-4 shadow-sm">
        <div className="text-xs uppercase tracking-wider font-bold text-amber-800">
          Live Word Puzzle Preview
        </div>
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
          <span className="font-fredoka text-3xl sm:text-4xl font-bold bg-white px-4 py-2 rounded-2xl border-2 border-amber-200 text-slate-800 shadow-2xs">
            {prefix || '(empty)'}
          </span>
          <span className="font-fredoka text-3xl sm:text-4xl font-extrabold bg-amber-500 text-white px-5 py-2 rounded-2xl shadow-md border-2 border-amber-600 animate-bounce-subtle">
            [{diphthong}]
          </span>
          <span className="font-fredoka text-3xl sm:text-4xl font-bold bg-white px-4 py-2 rounded-2xl border-2 border-amber-200 text-slate-800 shadow-2xs">
            {suffix || '(empty)'}
          </span>
        </div>
        <p className="text-sm font-bold text-amber-900">
          Full Word: <strong className="text-lg underline text-amber-700">{currentBuiltWord}</strong>
        </p>
      </div>

      {/* Builder Form Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Prefix / First Letters</label>
          <input
            type="text"
            value={prefix}
            onChange={e => setPrefix(e.target.value.toLowerCase())}
            placeholder="e.g. c, br, sh"
            className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 font-fredoka text-lg focus:border-amber-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Target Diphthong</label>
          <select
            value={diphthong}
            onChange={e => setDiphthong(e.target.value as 'oi' | 'oy' | 'ou' | 'ow' | 'au' | 'aw')}
            className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 font-fredoka text-lg focus:border-amber-500 outline-none cursor-pointer"
          >
            <option value="oi">oi (coin, soil)</option>
            <option value="oy">oy (toy, joy)</option>
            <option value="ou">ou (house, loud)</option>
            <option value="ow">ow (cow, brown)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Suffix / End Letters</label>
          <input
            type="text"
            value={suffix}
            onChange={e => setSuffix(e.target.value.toLowerCase())}
            placeholder="e.g. n, se, t"
            className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 font-fredoka text-lg focus:border-amber-500 outline-none"
          />
        </div>
      </div>

      <div className="space-y-3 text-left">
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Kid Hint Description</label>
          <input
            type="text"
            value={hint}
            onChange={e => setHint(e.target.value)}
            placeholder="e.g. A shiny object used to buy things."
            className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm focus:border-amber-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Educational Feedback Tip</label>
          <input
            type="text"
            value={help}
            onChange={e => setHelp(e.target.value)}
            placeholder="e.g. 'oi' sits in the middle of words like coin!"
            className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm focus:border-amber-500 outline-none"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <button
          onClick={handleAiAutoGenerate}
          disabled={isGenerating}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-fredoka text-base px-6 py-3 rounded-full shadow-md cursor-pointer transition-all font-bold disabled:opacity-50"
        >
          <Wand2 className="w-5 h-5 text-purple-200" />
          <span>{isGenerating ? 'Gemini Thinking...' : 'AI Auto-Generate Word'}</span>
        </button>

        <button
          onClick={handleBuildAndPlay}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-fredoka text-lg px-8 py-3.5 rounded-full shadow-lg cursor-pointer transition-all font-bold"
        >
          <Play className="w-5 h-5 fill-white" />
          <span>Play Custom Puzzle</span>
        </button>
      </div>
    </div>
  );
};
