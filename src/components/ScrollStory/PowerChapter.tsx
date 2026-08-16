import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { soundEngine } from '../../utils/audioSynth';

export const PowerChapter: React.FC = () => {
  const [revving, setRevving] = useState(false);

  const handleRevEngine = () => {
    soundEngine.revThrottle(8800);
    setRevving(true);
    setTimeout(() => setRevving(false), 2400);
  };

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-16 select-none pointer-events-none">
      {/* Discreet Stage Marker */}
      <div className="pt-10 md:pt-14">
        <span className="font-space text-[9px] sm:text-[10px] tracking-[0.4em] text-neutral-400 font-medium uppercase block">
          05 — POWERTRAIN
        </span>
      </div>

      {/* Hero Minimalist Typography */}
      <div className="max-w-lg my-auto space-y-6">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-[1.08]">
          THE HEART <br />
          <span className="font-bold">OF THE MACHINE.</span>
        </h2>

        {/* Triple Engine Focal Specification */}
        <div className="space-y-1 pt-2 border-l border-white/20 pl-4">
          <div className="font-space text-lg sm:text-xl font-bold tracking-wider text-white">
            V12
          </div>
          <div className="font-space text-sm sm:text-base text-neutral-300 tracking-widest font-medium">
            6.5 L
          </div>
          <div className="font-space text-xs tracking-[0.25em] text-neutral-400 uppercase">
            NATURALLY ASPIRATED
          </div>
        </div>

        {/* Single Refined Philosophy Statement */}
        <p className="font-manrope text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-md pt-2">
          A study in mechanical response, balance and driver connection.
        </p>

        {/* Minimal Audio Resonance Trigger */}
        <div className="pt-3 pointer-events-auto">
          <button
            onClick={handleRevEngine}
            className="flex items-center space-x-2.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-white/40 text-neutral-200 hover:text-white font-space text-[10px] uppercase tracking-widest transition-all cursor-pointer"
          >
            <Volume2 size={12} className={revving ? 'text-amber-400 animate-pulse' : ''} />
            <span>{revving ? '9,200 RPM HARMONIC' : 'ACOUSTIC SIGNATURE'}</span>
          </button>
        </div>
      </div>

      {/* Clean Bottom Rule */}
      <div className="flex justify-between items-end pb-3 border-b border-white/10">
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          ATMOSPHERIC V12 ARCHITECTURE
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          05 / 09
        </span>
      </div>
    </div>
  );
};

