import React, { useState, useEffect } from 'react';
import { Gauge, Zap, Timer, Flame, Play, RefreshCw } from 'lucide-react';
import { soundEngine } from '../../utils/audioSynth';

export const PerformanceSection: React.FC = () => {
  // Launch Control Simulation state
  const [isLaunching, setIsLaunching] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [currentGear, setCurrentGear] = useState(1);
  const [currentRpm, setCurrentRpm] = useState(950);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [gForce, setGForce] = useState(0);

  const startLaunchControl = () => {
    if (isLaunching) return;
    setIsLaunching(true);
    setSpeed(0);
    setCurrentGear(1);
    setCurrentRpm(4500); // Stall launch control RPM
    setElapsedTime(0);
    setGForce(1.42);

    soundEngine.revThrottle(9100);

    const startTime = Date.now();
    const interval = setInterval(() => {
      const delta = (Date.now() - startTime) / 1000;
      setElapsedTime(parseFloat(delta.toFixed(2)));

      if (delta < 2.9) {
        // 0 to 100 km/h in 2.9s
        const currentSpd = Math.round((delta / 2.9) * 100);
        setSpeed(currentSpd);
        setCurrentGear(delta < 1.4 ? 1 : 2);
        setCurrentRpm(Math.round(4500 + (delta / 2.9) * 4700));
        setGForce(parseFloat((1.45 - delta * 0.15).toFixed(2)));
      } else if (delta < 6.8) {
        // 100 to 200 km/h in 6.8s
        const currentSpd = Math.round(100 + ((delta - 2.9) / 3.9) * 100);
        setSpeed(currentSpd);
        setCurrentGear(delta < 4.8 ? 3 : 4);
        setCurrentRpm(Math.round(5800 + ((delta - 2.9) / 3.9) * 3300));
        setGForce(parseFloat((1.05 - (delta - 2.9) * 0.1).toFixed(2)));
      } else if (delta < 14.5) {
        // 200 to 300 km/h in 14.5s
        const currentSpd = Math.round(200 + ((delta - 6.8) / 7.7) * 100);
        setSpeed(currentSpd);
        setCurrentGear(delta < 10.2 ? 5 : 6);
        setCurrentRpm(Math.round(6200 + ((delta - 6.8) / 7.7) * 2800));
        setGForce(0.65);
      } else {
        setSpeed(340);
        setCurrentGear(7);
        setCurrentRpm(9000);
        setGForce(0.25);
        clearInterval(interval);
        setTimeout(() => setIsLaunching(false), 2000);
      }
    }, 40);
  };

  const performanceStats = [
    {
      value: '820',
      unit: 'HP',
      label: 'PEAK HORSEPOWER',
      sub: '@ 9,200 RPM',
      icon: Zap,
    },
    {
      value: '2.9',
      unit: 'SEC',
      label: '0–100 KM/H',
      sub: 'Launch Control Active',
      icon: Timer,
    },
    {
      value: '340',
      unit: 'KM/H',
      label: 'MAX TERMINAL VELOCITY',
      sub: 'Electronically Governed',
      icon: Gauge,
    },
    {
      value: '900',
      unit: 'NM',
      label: 'MAXIMUM TORQUE',
      sub: 'Combined V12 + E-Axle',
      icon: Flame,
    },
  ];

  return (
    <section id="performance" className="relative w-full py-32 bg-[#050608] border-t border-white/[0.06] overflow-hidden">
      {/* Subtle background graphics */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase">
                02 — BENCHMARK
              </span>
              <span className="h-[1px] w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              PERFORMANCE
            </h2>
          </div>
          <p className="font-space text-xs sm:text-sm tracking-wider text-neutral-400 max-w-md mt-4 md:mt-0 leading-relaxed uppercase">
            Savage atmospheric acceleration orchestrated through an 8-speed seamless dual-clutch transmission.
          </p>
        </div>

        {/* 4 Hero Metric Displays (High-Impact Typography) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {performanceStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-8 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-amber-400/50 transition-all duration-300"
              >
                <div className="absolute top-6 right-6 text-neutral-600 group-hover:text-amber-400 transition-colors">
                  <Icon size={24} />
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="font-space text-5xl sm:text-6xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                    {stat.value}
                  </span>
                  <span className="font-space text-base font-semibold text-amber-400 tracking-wider uppercase">
                    {stat.unit}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <h4 className="font-space text-xs tracking-[0.2em] text-neutral-200 font-bold uppercase">
                    {stat.label}
                  </h4>
                  <p className="text-[11px] font-space text-neutral-500 uppercase mt-1">
                    {stat.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Launch Control Simulator & Dyno Telemetry HUD */}
        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center space-x-2.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="font-space text-xs tracking-[0.25em] text-neutral-300 uppercase font-semibold">
                  LIVE TELEMETRY LAB
                </span>
              </div>
              <h3 className="font-cinzel text-xl sm:text-2xl text-white font-bold mt-1">
                0–300 KM/H LAUNCH CONTROL SIMULATOR
              </h3>
            </div>

            <button
              onClick={startLaunchControl}
              disabled={isLaunching}
              className={`px-6 py-3 rounded-full font-space font-semibold text-xs tracking-[0.2em] uppercase flex items-center space-x-3 transition-all ${
                isLaunching
                  ? 'bg-amber-500 text-black shadow-[0_0_30px_rgba(245,158,11,0.6)] animate-pulse'
                  : 'bg-white text-black hover:bg-amber-400 cursor-pointer shadow-lg'
              }`}
            >
              {isLaunching ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>WARPING ACCELERATION...</span>
                </>
              ) : (
                <>
                  <Play size={14} className="fill-black" />
                  <span>INITIATE LAUNCH CONTROL</span>
                </>
              )}
            </button>
          </div>

          {/* Telemetry Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 mt-8">
            <div className="flex flex-col">
              <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase">
                Velocity
              </span>
              <span className="font-space text-3xl sm:text-4xl font-bold text-white mt-1">
                {speed} <span className="text-xs text-amber-400 font-normal">KM/H</span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase">
                Current Gear
              </span>
              <span className="font-space text-3xl sm:text-4xl font-bold text-amber-400 mt-1">
                G{currentGear}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase">
                Tachometer
              </span>
              <span className="font-space text-3xl sm:text-4xl font-bold text-white mt-1">
                {currentRpm} <span className="text-xs text-neutral-500 font-normal">RPM</span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase">
                Longitudinal G-Force
              </span>
              <span className="font-space text-3xl sm:text-4xl font-bold text-neutral-200 mt-1">
                {gForce} <span className="text-xs text-red-400 font-normal">G</span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-space tracking-widest text-neutral-500 uppercase">
                Split Timer
              </span>
              <span className="font-space text-3xl sm:text-4xl font-bold text-amber-400 mt-1">
                {elapsedTime} <span className="text-xs text-neutral-400 font-normal">S</span>
              </span>
            </div>
          </div>

          {/* Speedometer Bar Visualizer */}
          <div className="mt-8">
            <div className="flex justify-between text-[11px] font-space text-neutral-400 uppercase mb-2">
              <span>0 KM/H</span>
              <span className={speed >= 100 ? 'text-amber-400 font-bold' : ''}>100 KM/H (2.9s)</span>
              <span className={speed >= 200 ? 'text-amber-400 font-bold' : ''}>200 KM/H (6.8s)</span>
              <span className={speed >= 300 ? 'text-amber-400 font-bold' : ''}>300 KM/H (14.5s)</span>
              <span>340 MAX</span>
            </div>
            <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-red-500 transition-all duration-75 rounded-full"
                style={{ width: `${(speed / 340) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
