import React from 'react';
import { Sticker } from '../types';
import { STICKER_POOL } from '../data/stickers';
import { X, Sparkles, Volume2, Lock } from 'lucide-react';
import { playSfx, speakText } from '../utils/audio';

interface StickerAlbumModalProps {
  collectedStickers: Sticker[];
  onClose: () => void;
}

export const StickerAlbumModal: React.FC<StickerAlbumModalProps> = ({
  collectedStickers,
  onClose
}) => {
  const [selectedSticker, setSelectedSticker] = React.useState<Sticker | null>(null);

  const isUnlocked = (stickerId: string) => {
    return collectedStickers.some(s => s.id === stickerId);
  };

  const handleStickerClick = (sticker: Sticker) => {
    if (!isUnlocked(sticker.id)) {
      playSfx('incorrect');
      speakText('Complete more phonics challenges to unlock this farm animal badge!');
      return;
    }

    setSelectedSticker(sticker);
    playSfx('click');
    speakText(`${sticker.name}! ${sticker.soundText} ... Fun Fact: ${sticker.fact}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-pop-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full cursor-pointer transition-all"
          title="Close Album"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 font-fredoka font-bold text-lg sm:text-2xl px-5 py-2 rounded-full border border-amber-300">
            <Sparkles className="w-6 h-6 text-amber-600" />
            <span>Barnyard Sticker Album</span>
          </div>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Tap any unlocked badge to hear its voice line and farm fact!
          </p>
          <div className="text-xs sm:text-sm font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full inline-block border border-amber-200">
            Unlocked: {collectedStickers.length} / {STICKER_POOL.length} Badges
          </div>
        </div>

        {/* Selected Sticker Spotlight Detail */}
        {selectedSticker && (
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-300 p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left animate-pop-in">
            <div className="text-6xl sm:text-7xl shrink-0 animate-bounce-subtle">
              {selectedSticker.emoji}
            </div>
            <div className="space-y-1">
              <h4 className="font-fredoka text-xl font-bold text-amber-950 flex items-center gap-2 justify-center sm:justify-start">
                <span>{selectedSticker.name}</span>
                <button
                  onClick={() => speakText(`${selectedSticker.name}! ${selectedSticker.soundText}`)}
                  className="bg-amber-200 text-amber-900 p-1 rounded-full hover:bg-amber-300 cursor-pointer"
                  title="Listen"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </h4>
              <p className="text-xs sm:text-sm text-purple-900 font-bold italic">
                "{selectedSticker.soundText}"
              </p>
              <p className="text-xs sm:text-sm text-slate-700">
                💡 {selectedSticker.fact}
              </p>
            </div>
          </div>
        )}

        {/* Stickers Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
          {STICKER_POOL.map((sticker) => {
            const unlocked = isUnlocked(sticker.id);
            const isSelected = selectedSticker?.id === sticker.id;

            return (
              <div
                key={sticker.id}
                onClick={() => handleStickerClick(sticker)}
                className={`relative rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer border-3 aspect-square ${
                  unlocked
                    ? isSelected
                      ? 'bg-amber-100 border-amber-500 shadow-md scale-105'
                      : 'bg-amber-50/70 hover:bg-amber-100/90 border-amber-200 hover:border-amber-400 shadow-xs'
                    : 'bg-slate-100 border-slate-200 opacity-60'
                }`}
              >
                {unlocked ? (
                  <>
                    <span className="text-4xl sm:text-5xl">{sticker.emoji}</span>
                    <span className="text-xs font-fredoka font-bold text-amber-900 truncate w-full text-center">
                      {sticker.name.split(' ')[0]}
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="w-6 h-6 text-slate-400 mb-1" />
                    <span className="text-[10px] font-bold text-slate-400">Locked</span>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Done Button */}
        <div className="text-center pt-2">
          <button
            onClick={onClose}
            className="bg-amber-500 hover:bg-amber-600 text-white font-fredoka text-lg px-8 py-2.5 rounded-full shadow-md cursor-pointer transition-all font-bold"
          >
            Close Album
          </button>
        </div>
      </div>
    </div>
  );
};
