import React, { useState, useEffect } from 'react';
import { Volume2, Play } from 'lucide-react';
import { speakText, stripEmojisAndHtml } from '../utils/audio';

export const HighlightedTextReader: React.FC = () => {
  const [selectedText, setSelectedText] = useState<string>('');
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) {
        // Delay hiding slightly so user can click the tooltip button
        setTimeout(() => {
          const currentSel = window.getSelection();
          if (!currentSel || currentSel.isCollapsed) {
            setSelectedText('');
            setPosition(null);
          }
        }, 300);
        return;
      }

      const text = selection.toString().trim();
      const clean = stripEmojisAndHtml(text);

      if (clean.length > 0) {
        setSelectedText(text);
        try {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          // Position floating pill centered above or below selection
          const x = Math.min(Math.max(rect.left + rect.width / 2, 80), window.innerWidth - 80);
          const y = rect.top > 60 ? rect.top - 48 : rect.bottom + 12;
          setPosition({ x, y });
        } catch {
          setPosition({ x: window.innerWidth / 2, y: 80 });
        }
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
    };
  }, []);

  if (!selectedText || !position) return null;

  const handleRead = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    speakText(selectedText);
  };

  return (
    <div
      style={{
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translateX(-50%)',
        zIndex: 9999
      }}
      className="animate-pop-in"
    >
      <button
        onMouseDown={handleRead}
        onClick={handleRead}
        className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-fredoka text-sm px-4 py-2 rounded-full shadow-xl border-2 border-purple-300 cursor-pointer transition-all"
        title="Read highlighted text out loud"
      >
        <Volume2 className="w-4 h-4 text-purple-200 animate-pulse" />
        <span>🔊 Read Highlighted Text</span>
      </button>
    </div>
  );
};
