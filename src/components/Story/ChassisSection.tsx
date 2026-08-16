import React from 'react';
import { Disc, Layers, Sliders, Shield, Zap } from 'lucide-react';

export const ChassisSection: React.FC = () => {
  const chassisSpecs = [
    {
      icon: Disc,
      title: '420MM CARBON-CERAMIC BRAKES',
      subtitle: '10-Piston Monobloc Calipers',
      desc: 'Silicon-carbide matrix rotors capable of withstanding 1,000°C continuous track temperature. Brings the V12 from 100 to 0 km/h in an astonishing 28.5 meters.',
    },
    {
      icon: Layers,
      title: 'MAGNETORHEOLOGICAL PUSHROD SUSPENSION',
      subtitle: 'Active 1,000 Hz Damping',
      desc: 'Inboard pushrod geometry with active fluid damper control, scanning tarmac micro-contours 1,000 times per second to virtually eliminate body roll.',
    },
    {
      icon: Sliders,
      title: 'E-DIFFERENTIAL TORQUE VECTORING',
      subtitle: 'Millisecond Lateral Bias',
      desc: 'Active yaw control channels instant torque to the outer wheels during corner apex entry, creating laser-guided turn-in precision without understeer.',
    },
  ];

  return (
    <section id="chassis" className="relative w-full py-32 bg-[#07080a] border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase">
                05 — DYNAMICS & CONTROL
              </span>
              <span className="h-[1px] w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              CONTROL
            </h2>
          </div>
          <p className="font-space text-xs sm:text-sm tracking-wider text-neutral-400 max-w-md mt-4 md:mt-0 leading-relaxed uppercase">
            Surgical steering precision and uncompromising deceleration geometry calibrated on the Nürburgring Nordschleife.
          </p>
        </div>

        {/* 3 Chassis Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {chassisSpecs.map((spec, idx) => {
            const Icon = spec.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-8 rounded-2xl border border-white/[0.08] hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 mb-6">
                    <Icon size={24} />
                  </div>
                  <h4 className="font-space text-base font-bold text-white tracking-wider uppercase mb-1">
                    {spec.title}
                  </h4>
                  <span className="text-xs font-space text-amber-400/90 uppercase tracking-widest block mb-4">
                    {spec.subtitle}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {spec.desc}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-space text-neutral-500">
                  <span>Track Calibrated</span>
                  <span className="text-white font-semibold">0.02s Reaction Time</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chassis Telemetry Banner */}
        <div className="glass-panel-light p-8 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            <div>
              <h5 className="font-space text-sm font-bold text-white uppercase tracking-wider">
                DYNAMIC DRIVE MODES: STRADA / CORSA / QUALIFYING
              </h5>
              <p className="text-xs text-neutral-400 mt-0.5">
                Adjusts active differential preload, aero angle of attack, exhaust bypass valves, and magnetorheological damping.
              </p>
            </div>
          </div>
          <div className="font-space text-xs tracking-widest text-amber-400 uppercase font-semibold border border-amber-400/30 px-4 py-2 rounded-full">
            100–0 KM/H IN 28.5M
          </div>
        </div>
      </div>
    </section>
  );
};
