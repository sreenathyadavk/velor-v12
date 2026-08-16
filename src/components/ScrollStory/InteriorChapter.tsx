import React from 'react';
import { Compass } from 'lucide-react';

export const InteriorChapter: React.FC = () => {
  const cabinFeatures = [
    { title: 'F1-INCLINED SEATING', desc: 'Direct chassis feedback through carbon bucket' },
    { title: 'MILLED TITANIUM', desc: 'Tactile switchgear without digital menu bloat' },
    { title: 'ANILINE LEATHER', desc: 'Uncorrected organic surface texture' },
    { title: 'DIRECT STEERING', desc: 'Pure hydraulic-feel variable ratio rack' },
  ];

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Breadcrumb */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 03 — INTERIOR REVEAL
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            CABIN ARCHITECTURE EXPOSED
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-space text-amber-400">
          <Compass size={11} />
          <span>BODY MOVED OUTWARD</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-xl my-auto">
        <span className="font-space text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium block mb-2">
          HUMAN-MACHINE INTERFACE
        </span>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          THE DRIVER <br />
          AT THE CENTRE.
        </h2>

        <div className="mt-5 space-y-3">
          <p className="font-manrope text-sm sm:text-base text-neutral-200 leading-relaxed">
            The cabin reduces the distance between driver and machine.
          </p>
          <p className="font-manrope text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Materials, controls and displays are arranged around clarity rather than excess. The outer shell opens outward while the interior cockpit remains anchored at the geometric center.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6">
          {cabinFeatures.map((f) => (
            <div
              key={f.title}
              className="p-2.5 rounded-lg bg-black/50 backdrop-blur-sm border border-white/10"
            >
              <div className="font-space text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                {f.title}
              </div>
              <div className="font-manrope text-[11px] text-neutral-300 mt-0.5">
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chapter Progress Footer */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <span className="font-space text-[10px] tracking-widest text-neutral-400 uppercase">
          COCKPIT CENTERED • EXTERIOR DISPLACED
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          03 / 09 • INTERIOR
        </span>
      </div>
    </div>
  );
};
