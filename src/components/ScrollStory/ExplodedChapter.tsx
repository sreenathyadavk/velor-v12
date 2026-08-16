import React from 'react';
import { Layers, Shield, Cpu, Disc, Zap, Eye } from 'lucide-react';

interface ExplodedChapterProps {
  explodedProgress: number;
}

export const ExplodedChapter: React.FC<ExplodedChapterProps> = ({
  explodedProgress,
}) => {
  const strata = [
    { name: 'ROOF & GLASSHOUSE', icon: Eye, color: 'text-sky-400' },
    { name: 'AERO BODYWORK', icon: Layers, color: 'text-amber-400' },
    { name: 'COCKPIT & INTERIOR', icon: Cpu, color: 'text-emerald-400' },
    { name: 'CARBON CHASSIS TUB', icon: Shield, color: 'text-neutral-200' },
    { name: 'V12 POWERTRAIN', icon: Zap, color: 'text-red-400' },
    { name: 'WHEELS & BRAKING', icon: Disc, color: 'text-amber-300' },
  ];

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Breadcrumb */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 07 — COMPLETE EXPLODED VIEW
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            6-TIER TECHNICAL DECONSTRUCTION
          </span>
        </div>

        <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-space text-amber-400">
          <Layers size={11} />
          <span>EXPANSION {Math.round(explodedProgress * 100)}%</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-xl my-auto">
        <span className="font-space text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium block mb-2">
          ENGINEERING ARCHITECTURE
        </span>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          ENGINEERED <br />
          IN LAYERS.
        </h2>

        <p className="mt-2 font-space text-xs sm:text-sm tracking-[0.2em] text-amber-400 uppercase font-semibold">
          EVERY COMPONENT. ONE PURPOSE.
        </p>

        <div className="mt-4 space-y-3">
          <p className="font-manrope text-sm sm:text-base text-neutral-200 leading-relaxed">
            The finished silhouette is only the beginning.
          </p>
          <p className="font-manrope text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Underneath the surface sits a network of structure, powertrain, suspension and braking systems designed to work as one. The vehicle physically expands across six harmonic strata.
          </p>
        </div>

        {/* 6 Strata Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-6">
          {strata.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={s.name}
                className="p-2.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center space-x-2"
              >
                <Icon size={13} className={s.color} />
                <span className="font-space text-[9px] tracking-wider uppercase text-neutral-300 font-medium">
                  {s.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chapter Progress Footer */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <span className="font-space text-[10px] tracking-widest text-neutral-400 uppercase">
          FULL MECHANICAL DISASSEMBLY • SCROLL TO REASSEMBLE
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          07 / 09 • DECONSTRUCTION
        </span>
      </div>
    </div>
  );
};
