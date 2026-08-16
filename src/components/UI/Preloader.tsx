import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFading(true);
          setTimeout(onComplete, 450);
          return 100;
        }
        const jump = Math.floor(Math.random() * 18) + 12;
        return Math.min(100, prev + jump);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-10 bg-[#040507] text-white transition-opacity duration-500 select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="pt-6">
        <span className="font-space text-[10px] tracking-[0.4em] text-neutral-500 uppercase">
          V12 / 2026
        </span>
      </div>

      <div className="text-center space-y-3 max-w-xs w-full">
        <h1 className="font-cinzel text-3xl sm:text-4xl font-bold tracking-[0.35em] text-white">
          VÉLOR
        </h1>
        <p className="font-space text-[10px] tracking-[0.3em] text-amber-400 font-semibold uppercase">
          ENGINEERED WITHOUT COMPROMISE.
        </p>

        {/* Minimal Progress Bar */}
        <div className="pt-6 w-full space-y-2">
          <div className="w-full h-[1px] bg-white/10 overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[9px] font-space text-neutral-500">
            <span>INITIALIZING EXPERIENCE</span>
            <span className="text-amber-400">{progress}%</span>
          </div>
        </div>
      </div>

      <div className="pb-6 text-center">
        <span className="text-[9px] font-space text-neutral-600 tracking-widest uppercase">
          STUDIO ATELIER
        </span>
      </div>
    </div>
  );
};

