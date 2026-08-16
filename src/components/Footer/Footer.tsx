import React from 'react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#040507] border-t border-white/10 py-16 text-neutral-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Col */}
          <div className="space-y-4">
            <div onClick={scrollToTop} className="cursor-pointer">
              <span className="font-cinzel text-3xl font-bold tracking-[0.25em] text-white">
                VÉLOR
              </span>
              <p className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase mt-1">
                V12 HYPERCAR
              </p>
            </div>
            <p className="text-xs font-space text-neutral-500 leading-relaxed">
              Engineered without compromise. Principality of Monaco. Strictly limited production of 100 numbered examples.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h5 className="font-space text-xs font-bold uppercase tracking-widest text-white">
              VEHICLE ARCHITECTURE
            </h5>
            <ul className="space-y-2 text-xs font-space">
              <li><a href="#machine" className="hover:text-amber-400 transition-colors">01 Carbon Monocoque</a></li>
              <li><a href="#performance" className="hover:text-amber-400 transition-colors">02 820 HP Telemetry</a></li>
              <li><a href="#aerodynamics" className="hover:text-amber-400 transition-colors">03 Active Aerodynamics</a></li>
              <li><a href="#powertrain" className="hover:text-amber-400 transition-colors">04 6.5L V12 Powertrain</a></li>
              <li><a href="#chassis" className="hover:text-amber-400 transition-colors">05 Carbon Ceramic Dynamics</a></li>
            </ul>
          </div>

          {/* Bespoke Atelier */}
          <div className="space-y-3">
            <h5 className="font-space text-xs font-bold uppercase tracking-widest text-white">
              ATELIER COMMISSION
            </h5>
            <ul className="space-y-2 text-xs font-space">
              <li><a href="#configurator" className="hover:text-amber-400 transition-colors">3D Interactive Configurator</a></li>
              <li><a href="#summary" className="hover:text-amber-400 transition-colors">Bespoke Spec Sheet</a></li>
              <li><a href="#experience" className="hover:text-amber-400 transition-colors">VIP Private Preview</a></li>
              <li><span className="text-neutral-500">Owner Track Concierge</span></li>
            </ul>
          </div>

          {/* Legal / Ethics */}
          <div className="space-y-3">
            <h5 className="font-space text-xs font-bold uppercase tracking-widest text-white">
              PORTFOLIO SHOWCASE
            </h5>
            <p className="text-xs font-space text-neutral-500 leading-relaxed">
              Fictional ultra-luxury automotive brand conceptualized as a creative design and 3D engineering showcase.
            </p>
            <p className="text-[11px] font-space text-amber-400/80">
              Built with React, Three.js, React Three Fiber & Web Audio API.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-space text-neutral-600 gap-4">
          <p>© 2026 VÉLOR AUTOMOBILI. ALL RIGHTS RESERVED.</p>
          <button
            onClick={scrollToTop}
            className="hover:text-amber-400 transition-colors uppercase tracking-widest text-[11px]"
          >
            RETURN TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
