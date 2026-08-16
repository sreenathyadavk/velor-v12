import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../../utils/audioSynth';

interface IntroChapterProps {
  onEngineStart?: () => void;
}

export const IntroChapter: React.FC<IntroChapterProps> = ({ onEngineStart }) => {
  const [audioActive, setAudioActive] = React.useState(false);

  const toggleSound = () => {
    if (!audioActive) {
      soundEngine.startEngine();
      setAudioActive(true);
      if (onEngineStart) onEngineStart();
    } else {
      soundEngine.stopEngine();
      setAudioActive(false);
    }
  };

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Metadata Header */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            V12 / GRAND TOURER / DIGITAL CONCEPT / 2026
          </span>
          <span className="font-manrope text-[11px] text-neutral-400 tracking-wider uppercase">
            DIGITAL DESIGN & ENGINEERING SHOWCASE
          </span>
        </div>

        {/* Engine Acoustic Signature Toggle */}
        <button
          onClick={toggleSound}
          className="pointer-events-auto flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 hover:border-amber-400/50 text-[10px] font-space uppercase text-neutral-300 hover:text-white transition-all cursor-pointer shadow-lg"
        >
          {audioActive ? (
            <>
              <Volume2 size={13} className="text-amber-400 animate-pulse" />
              <span className="text-amber-400">V12 RUNNING (950 RPM)</span>
            </>
          ) : (
            <>
              <VolumeX size={13} className="text-neutral-400" />
              <span>START V12 SOUND</span>
            </>
          )}
        </button>
      </div>

      {/* Hero Display Typography */}
      <div className="max-w-2xl my-auto">
        <div className="flex items-center space-x-2 mb-2">
          <span className="font-space text-xs sm:text-sm tracking-[0.45em] text-amber-400 font-semibold uppercase block">
            VÉLOR
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[8px] font-space uppercase tracking-widest text-neutral-300">
            CONCEPT STUDY
          </span>
        </div>

        <h1 className="font-display text-7xl sm:text-8xl md:text-9xl font-extrabold tracking-tight text-white leading-none">
          V12
        </h1>

        <div className="mt-5 border-l border-amber-400/80 pl-4 space-y-2 max-w-lg">
          <p className="font-space text-sm sm:text-base tracking-[0.2em] uppercase text-white font-bold">
            ATMOSPHERIC HYPERCAR ARCHITECTURE.
          </p>
          <p className="font-manrope text-xs sm:text-sm text-neutral-300 leading-relaxed">
            An interactive engineering case study exploring vehicle proportions, boundary-layer aerodynamics, T1000 carbon monocoque rigidity, and naturally aspirated V12 powertrain dynamics.
          </p>
        </div>
      </div>

      {/* Bottom Status & Creator Mark */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <div className="flex items-center space-x-2 text-neutral-400">
          <span className="font-space text-[10px] sm:text-xs tracking-[0.3em] uppercase text-neutral-300">
            SCROLL TO DISASSEMBLE ↓
          </span>
        </div>

        <div className="font-space text-[9px] tracking-widest text-neutral-400 uppercase">
          DESIGNED BY SREENATH • 00 / 09
        </div>
      </div>
    </div>
  );
};
