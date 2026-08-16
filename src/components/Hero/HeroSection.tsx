import React, { useState } from 'react';
import { ChevronDown, Play, Sparkles, SlidersHorizontal, Eye } from 'lucide-react';
import { CarConfigState, CameraPreset } from '../../types/car';
import { CarCanvas } from '../CarScene/CarCanvas';
import { soundEngine } from '../../utils/audioSynth';
import { PAINT_OPTIONS } from '../../data/carConfig';

interface HeroSectionProps {
  config: CarConfigState;
  onUpdateConfig: (partial: Partial<CarConfigState>) => void;
  onEnterConfigurator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  onUpdateConfig,
  onEnterConfigurator,
}) => {
  const [revving, setRevving] = useState(false);

  const handleRevThrottle = () => {
    setRevving(true);
    soundEngine.revThrottle(8900);
    setTimeout(() => setRevving(false), 900);
  };

  const cameraAngles: { preset: CameraPreset; label: string }[] = [
    { preset: 'hero', label: 'Cinematic 3/4' },
    { preset: 'front-three-quarter', label: 'Front Apex' },
    { preset: 'profile', label: 'Profile Stance' },
    { preset: 'rear-diffuser', label: 'Rear Diffuser' },
  ];

  return (
    <section id="hero" className="relative w-full h-screen min-h-[700px] flex flex-col justify-between overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-luxury pointer-events-none z-0" />

      {/* Hero Ambient Top Watermark Typography (Cinematic scale behind 3D car) */}
      <div className="absolute top-[14%] left-0 right-0 flex flex-col items-center justify-center text-center pointer-events-none select-none z-0 px-4">
        <h1 className="font-cinzel text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.24em] text-white/10 uppercase leading-none transition-all">
          VÉLOR
        </h1>
        <div className="flex items-center space-x-6 mt-1 sm:mt-2">
          <span className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent to-amber-500/40" />
          <span className="font-space text-xs sm:text-sm tracking-[0.45em] text-amber-400/70 uppercase">
            FLAGSHIP V12 HYPERCAR
          </span>
          <span className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent to-amber-500/40" />
        </div>
      </div>

      {/* Main 3D Car Viewport (Occupies the entire screen canvas) */}
      <div className="absolute inset-0 z-10">
        <CarCanvas
          config={config}
          autoRotate={true}
          interactive={true}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />
      </div>

      {/* Foreground Hero Overlay (Top & Bottom Editorial Content) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-8 pt-28 sm:pt-32 flex flex-col pointer-events-none">
        <div className="max-w-xl">
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-md mb-4 pointer-events-auto">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span className="text-[11px] font-space tracking-[0.2em] uppercase text-neutral-300">
              Chassis No. 001 / 100 Worldwide
            </span>
          </div>

          <h2 className="font-cinzel text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-none">
            V12
          </h2>

          <p className="font-space text-sm sm:text-base tracking-[0.22em] text-amber-400 font-medium uppercase mt-2">
            ENGINEERED WITHOUT COMPROMISE.
          </p>

          <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-md mt-3 hidden sm:block">
            Atmospheric 6.5-litre V12 screaming to 9,200 RPM, paired with carbon composite monocoque chassis and computational active aero.
          </p>
        </div>
      </div>

      {/* Bottom Controls & Interaction Bar */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-8 pb-8 flex flex-col md:flex-row items-end md:items-center justify-between gap-6 pointer-events-none">
        {/* Left: Quick Paint Swatches & Sound Rev Button */}
        <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
          {/* Audio Rev Button */}
          <button
            onClick={handleRevThrottle}
            disabled={revving}
            className={`px-4 py-2.5 rounded-full border border-amber-500/40 bg-black/60 backdrop-blur-md text-xs font-space tracking-wider uppercase flex items-center space-x-2.5 transition-all hover:bg-amber-500/20 hover:border-amber-400 ${
              revving ? 'text-amber-400 scale-95 shadow-[0_0_25px_rgba(245,158,11,0.5)]' : 'text-neutral-200'
            }`}
          >
            <Play size={13} className={revving ? 'fill-amber-400 animate-pulse' : 'fill-neutral-300'} />
            <span>{revving ? '9,200 RPM ROAR...' : 'IGNITE & REV V12'}</span>
          </button>

          {/* Quick Paint Color Swatches */}
          <div className="hidden sm:flex items-center space-x-2 px-3 py-2 rounded-full border border-white/10 bg-black/60 backdrop-blur-md">
            <span className="text-[10px] font-space tracking-wider text-neutral-400 uppercase pr-1">
              Paint:
            </span>
            {PAINT_OPTIONS.slice(0, 5).map((paint) => (
              <button
                key={paint.id}
                onClick={() => onUpdateConfig({ paint })}
                title={paint.name}
                className={`w-5 h-5 rounded-full transition-transform hover:scale-125 border ${
                  config.paint.id === paint.id
                    ? 'border-amber-400 ring-2 ring-amber-400/40 scale-110'
                    : 'border-white/20'
                }`}
                style={{ backgroundColor: paint.colorHex }}
              />
            ))}
          </div>
        </div>

        {/* Center: Camera Angle Switcher */}
        <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-md pointer-events-auto">
          <Eye size={13} className="text-amber-400 mr-1.5" />
          {cameraAngles.map((cam) => (
            <button
              key={cam.preset}
              onClick={() => onUpdateConfig({ cameraPreset: cam.preset, aeroFlowActive: false })}
              className={`px-2.5 py-1 rounded-full text-[10px] font-space tracking-wider uppercase transition-all ${
                config.cameraPreset === cam.preset && !config.aeroFlowActive
                  ? 'bg-white/20 text-white font-medium'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {cam.label}
            </button>
          ))}
        </div>

        {/* Right: Telemetry Mini Specs & Explore CTA */}
        <div className="flex items-center space-x-4 pointer-events-auto">
          <div className="hidden md:flex flex-col text-right">
            <span className="font-space text-lg font-bold text-white tracking-wider">
              820 HP <span className="text-xs text-neutral-500 font-normal">/ 900 Nm</span>
            </span>
            <span className="text-[10px] font-space text-amber-400 tracking-widest uppercase">
              0–100 in 2.9s
            </span>
          </div>

          <button
            onClick={onEnterConfigurator}
            className="flex items-center space-x-2.5 px-6 py-3 rounded-full bg-white text-black font-space font-semibold text-xs tracking-[0.18em] uppercase hover:bg-amber-400 transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] cursor-pointer"
          >
            <SlidersHorizontal size={14} />
            <span>Open Studio</span>
          </button>
        </div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-space tracking-[0.3em] uppercase text-neutral-400 mb-1">
          SCROLL TO EXPLORE
        </span>
        <ChevronDown size={14} className="text-amber-400 animate-bounce" />
      </div>
    </section>
  );
};
