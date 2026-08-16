import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const ChassisChapter: React.FC = () => {
  const chassisSpecs = [
    { label: 'MONOCOQUE', val: 'Full Carbon Fibre Tub' },
    { label: 'TORSIONAL RIGIDITY', val: '65,000 Nm/deg' },
    { label: 'SUSPENSION', val: 'Double Wishbone Pushrod' },
    { label: 'WEIGHT BIAS', val: '43% Front / 57% Rear' },
  ];

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Breadcrumb */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 04 — CHASSIS REVEAL
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            STRUCTURAL SKELETON EXPOSED
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-space text-amber-400">
          <ShieldCheck size={11} />
          <span>CARBON CORE GROUNDED</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-xl my-auto">
        <span className="font-space text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium block mb-2">
          STRUCTURAL FOUNDATION
        </span>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          STRUCTURE. <br />
          EVERYTHING BENEATH <br />
          THE SURFACE.
        </h2>

        <div className="mt-5 space-y-3">
          <p className="font-manrope text-sm sm:text-base text-neutral-200 leading-relaxed">
            A rigid structural core provides the foundation for the suspension, braking and powertrain systems.
          </p>
          <p className="font-manrope text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Formed from autoclave-cured pre-preg carbon composites, the chassis resists violent lateral and torsional forces without adding dead weight.
          </p>
        </div>

        {/* Chassis Spec List */}
        <div className="grid grid-cols-2 gap-2 mt-6">
          {chassisSpecs.map((s) => (
            <div
              key={s.label}
              className="p-2.5 rounded-lg bg-black/50 backdrop-blur-sm border border-white/10"
            >
              <span className="font-space text-[8px] tracking-widest text-neutral-500 uppercase block">
                {s.label}
              </span>
              <span className="font-space text-xs sm:text-sm font-bold text-white tracking-wide block mt-0.5">
                {s.val}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Chapter Progress Footer */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <span className="font-space text-[10px] tracking-widest text-neutral-400 uppercase">
          CHASSIS BED EXPOSED • CAMERA EXTERIOR
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          04 / 09 • STRUCTURE
        </span>
      </div>
    </div>
  );
};
