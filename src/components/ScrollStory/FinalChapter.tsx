import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Camera, Code, Cpu, Disc, FileText, Layers, Shield, Sparkles, Wind, Zap } from 'lucide-react';
import { CarConfigState } from '../../types/car';

interface FinalChapterProps {
  config: CarConfigState;
  onOpenReserveModal: () => void;
  onOpenPhotoModal: () => void;
}

export const FinalChapter: React.FC<FinalChapterProps> = ({
  config,
  onOpenReserveModal,
  onOpenPhotoModal,
}) => {
  const [activeTab, setActiveTab] = useState<'dossier' | 'case-study'>('dossier');

  const engineeringPillars = [
    {
      title: 'T1000 CARBON MONOCOQUE',
      icon: Shield,
      summary: '12-bar autoclave cured tub with 54,000 Nm/° torsional stiffness and integrated aluminum subframes.',
      desc: 'Eliminates structural compliance so the suspension geometry maintains 100% of its designed camber and toe curves under extreme 1.8G lateral loads.',
    },
    {
      title: 'ATMOSPHERIC 6.5L V12',
      icon: Zap,
      summary: '65° bank angle, dry-sump lubrication, 12 CNC velocity stacks, and 9,500 RPM mechanical ceiling.',
      desc: 'Delivers instantaneous, lag-free throttle resolution to let the driver modulate rear tire slip angles with single-horsepower accuracy on corner exit.',
    },
    {
      title: 'INBOARD PUSHROD KINEMATICS',
      icon: Disc,
      summary: 'Unequal-length forged wishbones with inboard horizontal coilover dampers and 420mm CCM-R brakes.',
      desc: 'Relocates heavy spring and damper mass inboard to minimize unsprung inertia and optimize aerodynamic front-tunnel airflow.',
    },
    {
      title: 'VENTURI GROUND EFFECT',
      icon: Wind,
      summary: 'Continuous underbody tunnels accelerating airflow into an expansive rear diffuser.',
      desc: 'Generates high downforce via negative underbody pressure (Bernoulli principle) with significantly less drag penalty than conventional wings.',
    },
  ];

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Header */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 09 — TECHNICAL DOSSIER & ARCHITECTURE
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            DIGITAL AUTOMOTIVE CONCEPT • 2026
          </span>
        </div>

        <div className="flex items-center space-x-2 pointer-events-auto">
          <button
            onClick={onOpenPhotoModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 hover:border-amber-400/50 text-[10px] font-space uppercase text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            <Camera size={12} className="text-amber-400" />
            <span>EXPORT STILL</span>
          </button>
        </div>
      </div>

      {/* Main Editorial Case Study Grid */}
      <div className="max-w-5xl my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pointer-events-auto py-6">
        {/* Left Column: Dossier & Technical Tabs */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-space text-xs tracking-[0.35em] text-amber-400 uppercase font-semibold">
                VÉLOR V12
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[8px] font-space uppercase tracking-widest text-neutral-300">
                CONCEPT SPECIFICATION
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mt-1">
              ENGINEERING DOSSIER & CASE STUDY
            </h2>
          </div>

          {/* Dossier / Portfolio Tab Switcher */}
          <div className="flex items-center space-x-1.5 p-1 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 text-[9px] font-space uppercase max-w-sm">
            <button
              onClick={() => setActiveTab('dossier')}
              className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'dossier'
                  ? 'bg-amber-400 text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <FileText size={11} />
              <span>TECHNICAL DOSSIER</span>
            </button>
            <button
              onClick={() => setActiveTab('case-study')}
              className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'case-study'
                  ? 'bg-amber-400 text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Code size={11} />
              <span>PORTFOLIO STUDY</span>
            </button>
          </div>

          {/* TAB 1: TECHNICAL DOSSIER */}
          {activeTab === 'dossier' && (
            <div className="space-y-3">
              <p className="font-manrope text-xs sm:text-sm text-neutral-200 leading-relaxed">
                An interactive technical exploration of modern hypercar design principles—uniting lightweight carbon composite structures, atmospheric internal combustion harmonics, pushrod kinematics, and ground-effect fluid dynamics.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {engineeringPillars.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.title}
                      className="p-3 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1"
                    >
                      <div className="flex items-center space-x-1.5 text-amber-400">
                        <Icon size={12} />
                        <span className="font-space text-[9px] font-bold tracking-wider uppercase text-white">
                          {p.title}
                        </span>
                      </div>
                      <p className="font-manrope text-[11px] text-neutral-300 leading-snug">
                        {p.summary}
                      </p>
                      <p className="font-manrope text-[10px] text-neutral-400 leading-relaxed pt-0.5">
                        {p.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: PORTFOLIO CASE STUDY */}
          {activeTab === 'case-study' && (
            <div className="space-y-3">
              <p className="font-manrope text-xs sm:text-sm text-neutral-200 leading-relaxed">
                Authored by Sreenath as a premier 3D WebGL automotive engineering showcase. Designed to demonstrate spatial choreography, real-time physically based shading, and technical automotive design storytelling in the browser.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10 max-w-md">
                <div>
                  <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase block mb-1">
                    ROLE & FOCUS
                  </span>
                  <ul className="font-manrope text-xs text-neutral-300 space-y-0.5">
                    <li>3D WebGL Engineering</li>
                    <li>Automotive UX & Ergonomics</li>
                    <li>Shader & Material Tuning</li>
                    <li>Choreographed Kinematics</li>
                  </ul>
                </div>

                <div>
                  <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase block mb-1">
                    TECHNOLOGY STACK
                  </span>
                  <ul className="font-manrope text-xs text-neutral-300 space-y-0.5">
                    <li>React 19 & TypeScript</li>
                    <li>Three.js & React Three Fiber</li>
                    <li>GSAP ScrollTrigger</li>
                    <li>Tailwind CSS & Web Audio</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Attribution & Links */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/sreenathyadavk/velor-v12"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-space text-[10px] uppercase tracking-wider transition-all cursor-pointer"
            >
              <Code size={12} className="text-amber-400" />
              <span>GITHUB REPO ↗</span>
            </a>

            <button
              onClick={onOpenReserveModal}
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-space font-bold text-[10px] uppercase tracking-wider transition-all shadow-lg cursor-pointer"
            >
              <span>REQUEST SPECIFICATION DOSSIER</span>
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>

        {/* Right Column: Spec Sheet Card with Explicit Concept Notice */}
        <div className="lg:col-span-5 bg-black/80 backdrop-blur-xl border border-white/15 rounded-2xl p-5 shadow-2xl space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-white/10">
            <div>
              <span className="font-space text-[10px] font-bold text-white uppercase tracking-wider block">
                COMMISSIONED SPECIFICATION
              </span>
              <span className="font-space text-[8px] text-amber-400 uppercase tracking-widest">
                CONCEPT TARGET PARAMETERS
              </span>
            </div>
            <span className="font-space text-[9px] text-neutral-400">CHASSIS #001 / 024</span>
          </div>

          <div className="space-y-2 text-xs font-manrope">
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-neutral-400">Exterior Finish</span>
              <span className="text-white font-medium">{config.paint.name} ({config.paint.category})</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-neutral-400">Braking System</span>
              <span className="text-white font-medium">{config.caliper.name} (420mm CCM-R)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-neutral-400">Wheel Architecture</span>
              <span className="text-white font-medium">{config.wheel.name}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-neutral-400">Cabin Materiality</span>
              <span className="text-white font-medium">{config.interior.name}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-neutral-400">Target Powertrain</span>
              <span className="text-white font-medium">6.5L Atmospheric V12 (840 HP Target)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-neutral-400">Transmission</span>
              <span className="text-white font-medium">8-Speed Seamless DCT Transaxle</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-neutral-400">Chassis Rigidity</span>
              <span className="text-white font-medium">54,000 Nm/° Carbon Tub</span>
            </div>
          </div>

          <div className="pt-2 text-[10px] font-manrope text-neutral-400 leading-relaxed italic border-t border-white/10">
            * VÉLOR V12 is a fictional design concept. All performance numbers represent target concept engineering specifications.
          </div>
        </div>
      </div>

      {/* Footer Signature */}
      <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-2 pb-2 border-t border-white/10 pt-3 pointer-events-auto">
        <div className="text-center sm:text-left">
          <div className="font-space text-[10px] font-bold text-white tracking-widest uppercase">
            VÉLOR V12 • DIGITAL CONCEPT & TECHNICAL EXPLAINER
          </div>
          <div className="font-manrope text-[10px] text-neutral-400">
            Authored & designed by <span className="text-amber-400 font-medium">Sreenath</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-[9px] font-space text-neutral-500 uppercase tracking-widest">
          <span>CONCEPT SPECIFICATION</span>
          <span>•</span>
          <span>GSAP SCROLLTRIGGER</span>
        </div>
      </div>
    </div>
  );
};

