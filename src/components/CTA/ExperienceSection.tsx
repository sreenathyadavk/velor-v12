import React from 'react';
import { Compass, Calendar, Shield, ArrowUpRight, MapPin } from 'lucide-react';
import { ATELIERS } from '../../data/carConfig';

interface ExperienceSectionProps {
  onOpenReserveModal: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenReserveModal }) => {
  return (
    <section id="experience" className="relative w-full py-32 bg-[#050608] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-3 mb-3">
            <span className="h-[1px] w-8 bg-amber-400/40" />
            <span className="font-space text-xs tracking-[0.35em] text-amber-400 font-semibold uppercase">
              08 — BESPOKE PRIVILEGE
            </span>
            <span className="h-[1px] w-8 bg-amber-400/40" />
          </div>
          <h2 className="font-cinzel text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white uppercase">
            EXPERIENCE THE MACHINE
          </h2>
          <p className="font-space text-xs sm:text-sm tracking-wider text-neutral-400 mt-4 leading-relaxed uppercase">
            Private consultations, dynamic track testing at Circuit de Monaco and Paul Ricard, and personalized tailoring by appointment.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              onClick={onOpenReserveModal}
              className="px-8 py-4 rounded-full bg-white text-black font-space font-bold uppercase tracking-widest text-xs flex items-center space-x-3 hover:bg-amber-400 transition-all duration-300 shadow-[0_0_35px_rgba(255,255,255,0.25)] cursor-pointer"
            >
              <span>SCHEDULE PRIVATE PREVIEW</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Global Ateliers List */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-6 pb-2 border-b border-white/10">
            <MapPin size={16} className="text-amber-400" />
            <span className="font-space text-xs font-bold uppercase tracking-widest text-white">
              GLOBAL ATELIERS & VIP HUBS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ATELIERS.map((atelier, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-xl border border-white/[0.08] hover:border-amber-400/40 transition-all group"
              >
                <div className="flex justify-between items-start">
                  <h4 className="font-cinzel text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {atelier.city}
                  </h4>
                  <span className="text-[10px] font-space text-neutral-500 uppercase tracking-wider">
                    {atelier.timezone}
                  </span>
                </div>
                <p className="text-xs font-space text-amber-400/80 uppercase mt-0.5">{atelier.country}</p>
                <p className="text-xs text-neutral-400 mt-3 font-space">{atelier.address}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Heritage Manifesto Card */}
        <div className="glass-panel p-8 sm:p-12 rounded-2xl border border-white/10 text-center max-w-4xl mx-auto">
          <h3 className="font-cinzel text-2xl sm:text-3xl text-neutral-200 font-normal leading-relaxed">
            "We do not build for volume or trend. We forge timeless mechanical sculpture for the discerning few who demand perfection without compromise."
          </h3>
          <p className="font-space text-xs tracking-[0.3em] text-amber-400 uppercase mt-6 font-semibold">
            VÉLOR AUTOMOBILI PRINCIPALITY OF MONACO
          </p>
        </div>
      </div>
    </section>
  );
};
