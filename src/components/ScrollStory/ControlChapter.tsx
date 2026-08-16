import React from 'react';
import { Activity, Disc, Target, Wind } from 'lucide-react';

interface ControlChapterProps {
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
}

export const ControlChapter: React.FC<ControlChapterProps> = ({
  selectedIndex,
  onSelectIndex,
}) => {
  const subsystems = [
    {
      id: 0,
      name: 'BRAKING',
      label: 'CARBON-CERAMIC BRAKING',
      icon: Disc,
      spec: '410mm carbon-ceramic front discs with 6-piston monobloc titanium calipers.',
    },
    {
      id: 1,
      name: 'SUSPENSION',
      label: 'ADAPTIVE SUSPENSION',
      icon: Activity,
      spec: 'Magnetorheological dampers sampling road topology at 1,000 Hz.',
    },
    {
      id: 2,
      name: 'WHEELS',
      label: 'FORGED ALLOY WHEEL',
      icon: Target,
      spec: 'Centrelock forged monobloc aerospace alloy wheels with Michelin Pilot Sport Cup 2.',
    },
    {
      id: 3,
      name: 'DYNAMICS',
      label: 'REAR-BIASED BALANCE',
      icon: Wind,
      spec: 'Electromechanical torque vectoring differential delivering telepathic rotation.',
    },
  ];

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Breadcrumb */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 06 — SUSPENSION & WHEELS
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            CORNER ASSEMBLIES DISPLACED
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-space text-amber-400">
          <Activity size={11} />
          <span>WHEELS & BRAKES SEPARATED</span>
        </div>
      </div>

      {/* Main Content & Interactive Subsystem Picker */}
      <div className="max-w-xl my-auto">
        <span className="font-space text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium block mb-2">
          CHASSIS KINEMATICS
        </span>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          CONTROL <br />
          AT THE LIMIT.
        </h2>

        <p className="mt-4 font-manrope text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-lg">
          Wheels, hubs and carbon-ceramic brake assemblies translate outward to expose the active suspension geometry and damping units.
        </p>

        {/* Subsystem Selection Pills */}
        <div className="grid grid-cols-2 gap-2 mt-6 pointer-events-auto">
          {subsystems.map((sub) => {
            const isSelected = selectedIndex === sub.id;
            const Icon = sub.icon;
            return (
              <button
                key={sub.id}
                onClick={() => onSelectIndex(sub.id)}
                className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-400/10 border-amber-400 text-white shadow-lg'
                    : 'bg-black/50 border-white/10 text-neutral-400 hover:border-white/30 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon
                    size={13}
                    className={isSelected ? 'text-amber-400' : 'text-neutral-400'}
                  />
                  <span className="font-space text-[10px] font-bold tracking-wider uppercase">
                    {sub.label}
                  </span>
                </div>
                <p className="font-manrope text-[11px] text-neutral-300 mt-1 line-clamp-2">
                  {sub.spec}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapter Progress Footer */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <span className="font-space text-[10px] tracking-widest text-neutral-400 uppercase">
          CHASSIS RUNNING GEAR SEPARATED
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          06 / 09 • DYNAMICS
        </span>
      </div>
    </div>
  );
};
