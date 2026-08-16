import React from 'react';
import { CarConfigState } from '../../types/car';

interface AerodynamicsChapterProps {
  config: CarConfigState;
  onUpdateConfig: (partial: Partial<CarConfigState>) => void;
}

export const AerodynamicsChapter: React.FC<AerodynamicsChapterProps> = ({
  config,
  onUpdateConfig,
}) => {
  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Tag */}
      <div className="flex items-center space-x-3 pt-12 md:pt-14 pointer-events-auto">
        <span className="font-space text-[10px] sm:text-xs tracking-[0.35em] text-cyan-400 font-semibold uppercase">
          03 — CONTROLLED FLUID DYNAMICS
        </span>
        <span className="h-[1px] w-8 bg-cyan-400/40" />
      </div>

      {/* Center Right Aero Panel */}
      <div className="my-auto max-w-lg ml-auto text-right pointer-events-auto pr-0 sm:pr-4">
        <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white uppercase leading-[1.08]">
          DESIGNED
          <br />
          <span className="text-cyan-400">FOR THE AIR.</span>
        </h2>

        <p className="font-manrope text-xs sm:text-sm text-neutral-300 max-w-md ml-auto mt-4 leading-relaxed">
          The bodywork is shaped around controlled airflow. Low-pressure zones are managed through the front intakes, underbody channels and rear aero surfaces, keeping the car stable as speed increases.
        </p>

        {/* Small Technical Labels */}
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 font-space text-[9px] sm:text-[10px] text-cyan-300 tracking-wider uppercase font-medium">
            FRONT AIR CURTAIN
          </span>
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 font-space text-[9px] sm:text-[10px] text-cyan-300 tracking-wider uppercase font-medium">
            UNDERBODY CHANNEL
          </span>
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 font-space text-[9px] sm:text-[10px] text-cyan-300 tracking-wider uppercase font-medium">
            REAR DIFFUSER
          </span>
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 font-space text-[9px] sm:text-[10px] text-cyan-300 tracking-wider uppercase font-medium">
            ACTIVE REAR ELEMENT
          </span>
        </div>

        {/* Dynamic Downforce vs Drag Coefficient Switcher */}
        <div className="mt-6 pt-5 border-t border-white/10 flex justify-end gap-3">
          <button
            onClick={() => onUpdateConfig({ wingDeployed: false, aeroFlowActive: true })}
            className={`px-3.5 py-2 rounded-xl border text-[10px] font-space uppercase transition-all cursor-pointer ${
              !config.wingDeployed
                ? 'border-cyan-400 bg-cyan-400/15 text-cyan-300 font-bold'
                : 'border-white/10 bg-black/40 text-neutral-400 hover:text-white'
            }`}
          >
            LOW-DRAG (Cd 0.28)
          </button>
          <button
            onClick={() => onUpdateConfig({ wingDeployed: true, aeroFlowActive: true })}
            className={`px-3.5 py-2 rounded-xl border text-[10px] font-space uppercase transition-all cursor-pointer ${
              config.wingDeployed
                ? 'border-cyan-400 bg-cyan-400/15 text-cyan-300 font-bold'
                : 'border-white/10 bg-black/40 text-neutral-400 hover:text-white'
            }`}
          >
            HIGH DOWNFORCE (680 KG)
          </button>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10 pointer-events-auto">
        <span className="font-space text-[10px] sm:text-xs text-neutral-400 uppercase tracking-widest">
          LAMINAR FLOW MANAGEMENT
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          03 / 08 • CHAPTER AERODYNAMICS
        </span>
      </div>
    </div>
  );
};
