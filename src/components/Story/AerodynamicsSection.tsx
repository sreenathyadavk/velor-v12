import React from 'react';
import { Wind, Activity, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CarConfigState } from '../../types/car';

interface AerodynamicsSectionProps {
  config: CarConfigState;
  onUpdateConfig: (partial: Partial<CarConfigState>) => void;
}

export const AerodynamicsSection: React.FC<AerodynamicsSectionProps> = ({
  config,
  onUpdateConfig,
}) => {
  const aeroFeatures = [
    {
      title: 'FRONT S-DUCT EXTRACTION',
      subtitle: 'Vortex Inversion',
      desc: 'Channeling high-pressure air entering the lower nose splitter upward through the bonnet, canceling front axle lift at speeds exceeding 220 km/h.',
    },
    {
      title: 'DUAL VENTURI DIFFUSER TUNNELS',
      subtitle: 'Ground-Effect Suction',
      desc: 'Sculpted carbon underbody tunnels generate 380 kg of clean suction downforce with minimal parasite drag penalty.',
    },
    {
      title: 'ACTIVE AEROFOIL WING',
      subtitle: 'Dual Swan-Neck Carbon Pylons',
      desc: 'Continuously adjusting between 4° low-drag high-speed mode (Cd 0.28) and 22° braking airbrake mode (680 kg total downforce).',
    },
  ];

  return (
    <section id="aerodynamics" className="relative w-full py-32 bg-[#07080a] border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase">
                03 — FLUID DYNAMICS
              </span>
              <span className="h-[1px] w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              AERODYNAMICS
            </h2>
          </div>
          <p className="font-space text-xs sm:text-sm tracking-wider text-neutral-400 max-w-md mt-4 md:mt-0 leading-relaxed uppercase">
            Sculpted over 1,200 hours in sub-scale and full-scale supersonic wind tunnels to master atmospheric boundary layers.
          </p>
        </div>

        {/* Interactive Aero Tunnel Control HUD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
          {/* Aero Interactive Controls */}
          <div className="lg:col-span-6 glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <Wind className="text-cyan-400" size={22} />
                  <span className="font-space text-sm font-bold text-white uppercase tracking-wider">
                    AERO TUNNEL SIMULATION
                  </span>
                </div>
                <span className="text-[10px] font-space tracking-widest text-cyan-400 border border-cyan-400/30 px-3 py-1 rounded-full uppercase bg-cyan-400/10">
                  {config.aeroFlowActive ? 'Streamlines Active' : 'Idle'}
                </span>
              </div>

              <div className="mt-8 space-y-6">
                {/* Wind Tunnel Streamlines Toggle */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                  <div>
                    <h4 className="font-space text-xs font-bold text-white uppercase tracking-wider">
                      Wind Tunnel Flow Visualization
                    </h4>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      Renders computational fluid streamline particles across 3D body.
                    </p>
                  </div>
                  <button
                    onClick={() => onUpdateConfig({ aeroFlowActive: !config.aeroFlowActive })}
                    className={`px-4 py-2 rounded-full text-xs font-space font-semibold tracking-wider uppercase transition-all ${
                      config.aeroFlowActive
                        ? 'bg-cyan-400 text-black shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {config.aeroFlowActive ? 'Deactivate' : 'Activate Streamlines'}
                  </button>
                </div>

                {/* Active Rear Wing Angle Toggle */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                  <div>
                    <h4 className="font-space text-xs font-bold text-white uppercase tracking-wider">
                      Active Rear Aerofoil
                    </h4>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {config.wingDeployed ? 'High-Downforce Track Attack Angle (22°)' : 'Low-Drag High Velocity Mode (4°)'}
                    </p>
                  </div>
                  <button
                    onClick={() => onUpdateConfig({ wingDeployed: !config.wingDeployed })}
                    className={`px-4 py-2 rounded-full text-xs font-space font-semibold tracking-wider uppercase transition-all ${
                      config.wingDeployed
                        ? 'bg-amber-400 text-black shadow-[0_0_20px_rgba(251,191,36,0.4)]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {config.wingDeployed ? 'Deployed (22°)' : 'Retracted (4°)'}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10">
              <div>
                <span className="text-[10px] font-space text-neutral-500 uppercase tracking-widest">
                  Drag Coefficient (Cd)
                </span>
                <p className="font-space text-3xl font-bold text-white mt-1">
                  {config.wingDeployed ? '0.36' : '0.28'} <span className="text-xs text-amber-400 font-normal">Cd</span>
                </p>
              </div>
              <div>
                <span className="text-[10px] font-space text-neutral-500 uppercase tracking-widest">
                  Downforce @ 250 KM/H
                </span>
                <p className="font-space text-3xl font-bold text-cyan-400 mt-1">
                  {config.wingDeployed ? '680' : '390'} <span className="text-xs text-neutral-400 font-normal">KG</span>
                </p>
              </div>
            </div>
          </div>

          {/* Aerodynamic Diagram Infographic Card */}
          <div className="lg:col-span-6 glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 flex flex-col justify-between">
            <h3 className="font-cinzel text-xl text-white font-bold mb-6">
              COMPUTATIONAL FLUID DYNAMICS SPECIFICATION
            </h3>

            <div className="space-y-6">
              {aeroFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 mt-1 shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="font-space text-xs font-bold text-white tracking-wider uppercase">
                      {feat.title}
                    </h4>
                    <span className="text-[10px] font-space text-amber-400/80 tracking-widest uppercase">
                      {feat.subtitle}
                    </span>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-space text-neutral-400">
              <span>Aero Balance Shift: 44% Front / 56% Rear</span>
              <span className="text-amber-400 uppercase font-semibold">FIA GT3 Homologation Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
