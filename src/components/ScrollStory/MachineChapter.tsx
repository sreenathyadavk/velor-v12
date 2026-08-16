import React from 'react';
import { Shield, Layers, Gauge } from 'lucide-react';

export const MachineChapter: React.FC = () => {
  return (
    <div className="relative w-full h-screen flex flex-col justify-center p-8 sm:p-12 md:p-20 select-none pointer-events-none">
      <div className="max-w-2xl pointer-events-auto">
        <div className="flex items-center space-x-3 mb-4">
          <span className="font-space text-xs tracking-[0.35em] text-amber-400 font-semibold uppercase">
            01 — THE MACHINE
          </span>
          <span className="h-[1px] w-12 bg-amber-400/40" />
        </div>

        <h2 className="font-cinzel text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight uppercase">
          SCULPTED
          <br />
          <span className="text-neutral-400">BY SPEED.</span>
        </h2>

        <p className="font-space text-xs sm:text-sm tracking-wider text-neutral-300 max-w-lg mt-6 leading-relaxed uppercase">
          A single-piece carbon composite monocoque tub cures under 12 bars of autoclave pressure, producing an unyielding structure with zero structural flex under maximum lateral load.
        </p>

        {/* Technical Specs Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
          <div>
            <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase block">
              CHASSIS MASS
            </span>
            <span className="font-space text-2xl font-bold text-white mt-1 block">
              1,380 <span className="text-xs text-amber-400">KG</span>
            </span>
          </div>

          <div>
            <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase block">
              TORSIONAL RIGIDITY
            </span>
            <span className="font-space text-2xl font-bold text-white mt-1 block">
              65,000 <span className="text-xs text-amber-400">Nm/°</span>
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase block">
              WEIGHT DISTRIBUTION
            </span>
            <span className="font-space text-2xl font-bold text-white mt-1 block">
              43 : 57 <span className="text-xs text-amber-400">F/R</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
