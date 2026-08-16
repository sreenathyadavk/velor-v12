import React, { useState } from 'react';
import { Volume2, Play, Flame, Gauge, Sparkles } from 'lucide-react';
import { soundEngine } from '../../utils/audioSynth';

export const PowertrainSection: React.FC = () => {
  const [rpm, setRpm] = useState(950);
  const [throttleActive, setThrottleActive] = useState(false);

  const triggerThrottleRev = (targetRpm: number) => {
    setThrottleActive(true);
    setRpm(targetRpm);
    soundEngine.revThrottle(targetRpm);
    setTimeout(() => {
      setThrottleActive(false);
      setRpm(950);
    }, 850);
  };

  const firingOrder = ['1', '12', '4', '9', '2', '11', '6', '7', '3', '10', '5', '8'];

  return (
    <section id="powertrain" className="relative w-full py-32 bg-[#050608] border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase">
                04 — HEART OF THE BEAST
              </span>
              <span className="h-[1px] w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              POWERTRAIN
            </h2>
          </div>
          <p className="font-space text-xs sm:text-sm tracking-wider text-neutral-400 max-w-md mt-4 md:mt-0 leading-relaxed uppercase">
            6.5-litre 65° Naturally Aspirated Atmospheric V12 paired with dual front axial-flux hybrid e-motors.
          </p>
        </div>

        {/* Powertrain Grid & Interactive Acoustic Engine Dyno */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Engine Specifications */}
          <div className="lg:col-span-6 glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-space tracking-[0.3em] uppercase text-amber-400 font-bold">
                ENGINEERING SPECIFICATION
              </span>
              <h3 className="font-cinzel text-2xl sm:text-3xl text-white font-bold mt-2">
                ATMOSPHERIC V12 AT 9,200 RPM
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-4 leading-relaxed">
                Machined from a solid billet aluminum block with plasma-coated cylinder liners, forged titanium connecting rods, and high-lift DLC camshafts. Delivers instantaneous throttle response in 0.08 seconds.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="border-l-2 border-amber-500/60 pl-4">
                  <span className="text-[10px] font-space text-neutral-500 uppercase tracking-widest">
                    Displacement
                  </span>
                  <p className="font-space text-xl sm:text-2xl font-bold text-white mt-0.5">
                    6,498 cc
                  </p>
                </div>
                <div className="border-l-2 border-amber-500/60 pl-4">
                  <span className="text-[10px] font-space text-neutral-500 uppercase tracking-widest">
                    Specific Output
                  </span>
                  <p className="font-space text-xl sm:text-2xl font-bold text-white mt-0.5">
                    126.2 HP / Litre
                  </p>
                </div>
                <div className="border-l-2 border-amber-500/60 pl-4">
                  <span className="text-[10px] font-space text-neutral-500 uppercase tracking-widest">
                    Compression Ratio
                  </span>
                  <p className="font-space text-xl sm:text-2xl font-bold text-white mt-0.5">
                    13.8 : 1
                  </p>
                </div>
                <div className="border-l-2 border-amber-500/60 pl-4">
                  <span className="text-[10px] font-space text-neutral-500 uppercase tracking-widest">
                    Exhaust Architecture
                  </span>
                  <p className="font-space text-xl sm:text-2xl font-bold text-amber-400 mt-0.5">
                    Inconel 625 Quad
                  </p>
                </div>
              </div>
            </div>

            {/* Firing Order Graphic */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <span className="text-[10px] font-space tracking-widest text-neutral-400 uppercase block mb-3">
                Cylinder Firing Order (Harmonic Balance)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {firingOrder.map((cyl, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-space font-semibold text-neutral-300"
                  >
                    #{cyl}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Engine Sound & Dyno Bench */}
          <div className="lg:col-span-6 glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 flex flex-col justify-between bg-radial-glow">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <Volume2 className="text-amber-400" size={22} />
                  <span className="font-space text-sm font-bold text-white uppercase tracking-wider">
                    ACOUSTIC HARMONIC DYNO BENCH
                  </span>
                </div>
                <span className="text-[10px] font-space text-neutral-400 border border-white/10 px-3 py-1 rounded-full uppercase">
                  Web Audio Synthesizer
                </span>
              </div>

              {/* Live Tachometer Visualization */}
              <div className="my-8 text-center py-6 border border-white/5 rounded-2xl bg-black/40">
                <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase">
                  ACTIVE ENGINE SPEED
                </span>
                <div className="font-space text-5xl sm:text-6xl font-bold text-white tracking-tight mt-2 flex items-baseline justify-center space-x-2">
                  <span className={throttleActive ? 'text-amber-400 animate-pulse' : 'text-white'}>
                    {rpm}
                  </span>
                  <span className="text-sm font-normal text-neutral-500 uppercase font-space">
                    RPM / 9,200 MAX
                  </span>
                </div>

                {/* Tachometer RPM Gauge Ring Bar */}
                <div className="max-w-md mx-auto px-6 mt-6">
                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 via-amber-500 to-red-500 transition-all duration-100 rounded-full"
                      style={{ width: `${(rpm / 9200) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] font-space text-neutral-500 mt-1 uppercase">
                    <span>1,000 IDLE</span>
                    <span>4,000 MID</span>
                    <span>7,000 SURGE</span>
                    <span className="text-red-400 font-bold">9,200 REDLINE</span>
                  </div>
                </div>
              </div>

              {/* Throttle Rev Preset Buttons */}
              <div className="space-y-3">
                <span className="text-[10px] font-space tracking-widest text-neutral-400 uppercase">
                  Test Acoustic Dyno Burst:
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => triggerThrottleRev(4800)}
                    className="p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-amber-400/50 text-xs font-space font-semibold uppercase text-neutral-200 transition-all"
                  >
                    4,800 RPM (Mid-Torque)
                  </button>
                  <button
                    onClick={() => triggerThrottleRev(7200)}
                    className="p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-amber-400/50 text-xs font-space font-semibold uppercase text-neutral-200 transition-all"
                  >
                    7,200 RPM (V12 Roar)
                  </button>
                  <button
                    onClick={() => triggerThrottleRev(9150)}
                    className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-space font-bold uppercase text-amber-400 transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                  >
                    9,200 RPM (Redline Scream)
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 text-[11px] font-space text-neutral-500 flex items-center justify-between">
              <span>Acoustic Frequency: 920 Hz Pure High-E Harmonic</span>
              <span className="text-amber-400">Zero Synthetic Speaker Sound</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
