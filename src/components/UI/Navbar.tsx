import React from 'react';
import { Sparkles, Sun, Moon, ArrowUpRight, Palette } from 'lucide-react';
import { LightingTheme, PaintOption } from '../../types/car';
import { PAINT_OPTIONS } from '../../data/carConfig';

interface NavbarProps {
  currentTheme: LightingTheme;
  onThemeToggle: () => void;
  activeChapter: number;
  onJumpToChapter: (index: number) => void;
  currentPaint: PaintOption;
  onSelectPaint: (paint: PaintOption) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTheme,
  onThemeToggle,
  activeChapter,
  onJumpToChapter,
  currentPaint,
  onSelectPaint,
}) => {
  const chapters = [
    { label: 'THE MACHINE', index: 0 },
    { label: 'CABIN', index: 1 },
    { label: 'STRUCTURE', index: 2 },
    { label: 'POWERTRAIN', index: 3 },
    { label: 'LAYERS', index: 4 },
    { label: 'ATELIER', index: 5 },
    { label: 'DOSSIER', index: 6 },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-5 sm:px-10 py-4 sm:py-5 flex items-center justify-between pointer-events-none select-none">
      {/* Brand Wordmark */}
      <div
        onClick={() => onJumpToChapter(0)}
        className="pointer-events-auto cursor-pointer flex items-center space-x-2.5"
      >
        <span className="font-display text-xl sm:text-2xl font-black tracking-[0.2em] text-white hover:text-amber-400 transition-colors">
          VÉLOR
        </span>
        <span className="hidden sm:inline-block text-[9px] font-space tracking-widest text-amber-400 border border-amber-400/40 px-1.5 py-0.5 rounded">
          V12
        </span>
      </div>

      {/* Cinematic Stage Nav Items (Desktop) */}
      <nav className="hidden xl:flex items-center space-x-1 p-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 pointer-events-auto shadow-xl">
        {chapters.map((ch) => {
          const isActive = activeChapter === ch.index;
          return (
            <button
              key={ch.index}
              onClick={() => onJumpToChapter(ch.index)}
              className={`px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-400 text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {ch.label}
            </button>
          );
        })}
      </nav>

      {/* Right Controls: Quick Color Swatches + Theme + Configure */}
      <div className="flex items-center space-x-2.5 sm:space-x-3 pointer-events-auto">
        {/* Quick Paint Color Swatches */}
        <div className="flex items-center space-x-1.5 p-1 sm:p-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 shadow-lg">
          <Palette size={12} className="text-neutral-400 ml-1.5 mr-0.5 hidden sm:inline-block" />
          {PAINT_OPTIONS.slice(0, 8).map((paint) => {
            const isSelected = currentPaint.id === paint.id;
            return (
              <button
                key={paint.id}
                onClick={() => onSelectPaint(paint)}
                title={`Paint: ${paint.name} (${paint.category})`}
                className={`w-5 h-5 rounded-full transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? 'ring-2 ring-amber-400 ring-offset-1 ring-offset-black scale-110 border-white'
                    : 'border-white/30 hover:scale-110 opacity-80 hover:opacity-100'
                }`}
                style={{ backgroundColor: paint.colorHex }}
              />
            );
          })}
        </div>

        {/* Environment Lighting Theme Toggle */}
        <button
          onClick={onThemeToggle}
          className="p-2 sm:p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-neutral-300 hover:text-white hover:border-amber-400/50 transition-all cursor-pointer shadow-lg"
          title={`Theme: ${currentTheme.replace('-', ' ')}`}
        >
          {currentTheme === 'golden-sunset' ? (
            <Sun size={14} className="text-amber-400" />
          ) : currentTheme === 'tokyo-midnight' ? (
            <Sparkles size={14} className="text-cyan-400" />
          ) : (
            <Moon size={14} className="text-neutral-300" />
          )}
        </button>

        {/* Configure Quick Action */}
        <button
          onClick={() => onJumpToChapter(5)}
          className="px-3 sm:px-3.5 py-1.5 rounded-full bg-white text-black font-mono font-bold text-[10px] uppercase tracking-wider hover:bg-amber-400 transition-colors flex items-center space-x-1.5 shadow-md cursor-pointer"
        >
          <span>CONFIGURE</span>
          <ArrowUpRight size={12} />
        </button>
      </div>
    </header>
  );
};
