import React from 'react';
import { Gauge } from 'lucide-react';

export const PerformanceChapter: React.FC = () => {
  const metrics = [
    { label: 'POWER', value: '820 HP', sub: 'NATURALLY ASPIRATED' },
    { label: 'DISPLACEMENT', value: '6.5 L', sub: 'V12 ARCHITECTURE' },
    { label: '0—100 KM/H', value: '2.9 S', sub: 'SURFACE LAUNCH' },
    { label: 'TOP SPEED', value: '340 KM/H', sub: 'ELECTRONIC CEILING' },
  ];

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Breadcrumb */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 02 — BODY & GLASS SEPARATION
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            EXTERNAL ENVELOPE SEPARATING
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-space text-amber-400">
          <Gauge size={11} />
          <span>GLASS & TRIM DISPLACING</span>
        </div>
      </div>

      {/* Main Content + Metrics */}
      <div className="max-w-xl my-auto">
        <span className="font-space text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium block mb-2">
          DYNAMIC CHARACTER
        </span>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          PERFORMANCE <br />
          WITHOUT THEATRE.
        </h2>

        <div className="mt-5 space-y-3">
          <p className="font-manrope text-sm sm:text-base text-neutral-200 leading-relaxed">
            The concept is built around immediate response and progressive power delivery rather than numbers alone.
          </p>
          <p className="font-manrope text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Every input is intended to remain legible to the driver. The glasshouse and exterior trim separate upward to reveal the mechanical foundation underneath.
          </p>
        </div>

        {/* 4-Stat Metric Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-7">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="p-3 rounded-lg bg-black/60 backdrop-blur-md border border-white/10"
            >
              <span className="font-space text-[8px] tracking-widest text-neutral-500 uppercase block mb-1">
                {m.label}
              </span>
              <div className="font-space text-xl sm:text-2xl font-bold text-white tracking-tight">
                {m.value}
              </div>
              <span className="font-manrope text-[8px] text-amber-400/90 tracking-wider uppercase block mt-0.5">
                {m.sub}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Chapter Progress Footer */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <span className="font-space text-[10px] tracking-widest text-neutral-400 uppercase">
          GLASSHOUSE ELEVATED
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          02 / 09 • PERFORMANCE
        </span>
      </div>
    </div>
  );
};
