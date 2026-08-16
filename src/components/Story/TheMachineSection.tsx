import React from 'react';
import { ShieldCheck, Cpu, Feather, Compass } from 'lucide-react';

export const TheMachineSection: React.FC = () => {
  const engineeringPillars = [
    {
      icon: Feather,
      title: '1,380 KG DRY WEIGHT',
      subtitle: 'Carbon-Composite Monocoque',
      desc: 'Formed from 4K pre-preg carbon fiber baked under 12 bars of autoclave pressure. Unrivalled torsional rigidity of 65,000 Nm/deg.',
    },
    {
      icon: ShieldCheck,
      title: 'FORM FOLLOWS AIRFLOW',
      subtitle: 'Sculpted by Fluid Dynamics',
      desc: 'Every intake and contour serves a thermodynamic purpose. Clean air feeds the high-compression V12; turbulent wake is deflected.',
    },
    {
      icon: Cpu,
      title: 'E-AXLE HYBRID VECTOR',
      subtitle: 'Instant Torque Fill',
      desc: 'Dual front electric motors eliminate atmospheric throttle lag, delivering instantaneous 220 Nm torque before the V12 reaches peak surge.',
    },
    {
      icon: Compass,
      title: 'BESPOKE COMMISSION',
      subtitle: 'Hand-Crafted in Monaco',
      desc: 'Strictly limited to 100 numbered chassis worldwide. Each vehicle requires over 800 hours of master artisan assembly.',
    },
  ];

  return (
    <section id="machine" className="relative w-full py-32 bg-[#07080a] border-t border-white/[0.06] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase">
                01 — ARCHITECTURE
              </span>
              <span className="h-[1px] w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              THE MACHINE
            </h2>
          </div>

          <p className="font-space text-xs sm:text-sm tracking-wider text-neutral-400 max-w-md mt-4 md:mt-0 leading-relaxed uppercase">
            A radical synthesis of aeronautical carbon craftsmanship and raw atmospheric mechanical engineering.
          </p>
        </div>

        {/* Big Editorial Manifesto Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7">
            <h3 className="font-cinzel text-2xl sm:text-3xl md:text-4xl text-neutral-200 leading-snug font-normal">
              "We refused turbochargers to preserve the sacred mechanical acoustic purity of a 9,200 RPM atmospheric V12."
            </h3>
            <div className="flex items-center space-x-4 mt-6">
              <span className="w-10 h-[1.5px] bg-amber-400" />
              <span className="font-space text-xs tracking-[0.25em] text-neutral-400 uppercase">
                VÉLOR CHIEF AERODYNAMICIST & CHASSIS DIRECTOR
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-white/10">
            <div className="flex justify-between items-center pb-4 border-b border-white/10 text-xs font-space">
              <span className="text-neutral-400 uppercase tracking-wider">Chassis Construction</span>
              <span className="text-amber-400 font-semibold uppercase">Full Carbon Monocoque</span>
            </div>
            <div className="flex justify-between items-center py-4 border-b border-white/10 text-xs font-space">
              <span className="text-neutral-400 uppercase tracking-wider">Torsional Rigidity</span>
              <span className="text-white font-semibold">65,000 Nm / degree</span>
            </div>
            <div className="flex justify-between items-center py-4 border-b border-white/10 text-xs font-space">
              <span className="text-neutral-400 uppercase tracking-wider">Front/Rear Weight Ratio</span>
              <span className="text-white font-semibold">43% Front / 57% Rear</span>
            </div>
            <div className="flex justify-between items-center pt-4 text-xs font-space">
              <span className="text-neutral-400 uppercase tracking-wider">Production Cap</span>
              <span className="text-amber-400 font-bold uppercase">100 Numbered Examples</span>
            </div>
          </div>
        </div>

        {/* 4 Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {engineeringPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-xl border border-white/[0.08] hover:border-amber-400/40 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all mb-5">
                  <Icon size={20} />
                </div>
                <h4 className="font-space text-sm font-bold tracking-wider text-white uppercase mb-1">
                  {pillar.title}
                </h4>
                <p className="text-xs font-space text-amber-400/80 uppercase tracking-wider mb-3">
                  {pillar.subtitle}
                </p>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
