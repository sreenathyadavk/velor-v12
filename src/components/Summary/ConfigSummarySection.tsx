import React, { useMemo } from 'react';
import { Download, FileText, Calendar, Check, Sparkles, Shield, ArrowUpRight } from 'lucide-react';
import { CarConfigState } from '../../types/car';
import { VEHICLE_SPECS } from '../../data/carConfig';

interface ConfigSummarySectionProps {
  config: CarConfigState;
  onOpenReserveModal: () => void;
  onOpenPhotoModal: () => void;
}

export const ConfigSummarySection: React.FC<ConfigSummarySectionProps> = ({
  config,
  onOpenReserveModal,
  onOpenPhotoModal,
}) => {
  const totalPrice =
    VEHICLE_SPECS.basePrice +
    config.paint.price +
    config.wheel.price +
    config.caliper.price +
    config.interior.price +
    config.carbonPkg.price;

  // Generate deterministic bespoke VIN code based on configuration
  const bespokeVin = useMemo(() => {
    const pCode = config.paint.id.slice(0, 3).toUpperCase();
    const wCode = config.wheel.code;
    const iCode = config.interior.id.slice(4, 7).toUpperCase();
    return `VLR-V12-2026-${pCode}${wCode}-${iCode}99`;
  }, [config]);

  const summaryItems = [
    { label: 'Exterior Paint', value: config.paint.name, sub: config.paint.category, price: config.paint.price },
    { label: 'Forged Wheels', value: config.wheel.name, sub: config.wheel.finish, price: config.wheel.price },
    { label: 'Brake Calipers', value: config.caliper.name, sub: 'Brembo Monobloc', price: config.caliper.price },
    { label: 'Interior Appointment', value: config.interior.name, sub: config.interior.material, price: config.interior.price },
    { label: 'Aerodynamics Package', value: config.carbonPkg.name, sub: config.carbonPkg.finish, price: config.carbonPkg.price },
    { label: 'Roof Architecture', value: config.roofOption === 'carbon-lightweight' ? 'Carbon Lightweight Canopy' : 'Electrochromic Glass', sub: 'Aeronautical grade', price: 0 },
    { label: 'Greenhouse Tint', value: config.windowTint.replace('-', ' ').toUpperCase(), sub: 'Solar UV Filter', price: 0 },
  ];

  return (
    <section id="summary" className="relative w-full py-32 bg-[#07080a] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase">
                07 — COMMISSION DOSSIER
              </span>
              <span className="h-[1px] w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              YOUR VÉLOR V12
            </h2>
          </div>

          <div className="mt-4 md:mt-0 font-space text-xs text-neutral-400">
            <span className="text-neutral-500 uppercase tracking-widest block">BESPOKE CHASSIS VIN</span>
            <span className="text-amber-400 font-bold tracking-wider text-sm">{bespokeVin}</span>
          </div>
        </div>

        {/* Spec Sheet & Summary Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Summary Items Table */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <span className="font-space text-xs font-bold text-white uppercase tracking-widest">
                CONFIGURED SPECIFICATIONS
              </span>
              <span className="text-xs font-space text-neutral-400 uppercase">
                1 OF 100 CHASSIS
              </span>
            </div>

            <div className="space-y-4">
              {summaryItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-3 border-b border-white/5 text-xs font-space"
                >
                  <div>
                    <span className="text-neutral-500 uppercase tracking-wider block text-[10px]">
                      {item.label}
                    </span>
                    <span className="font-semibold text-white text-sm">{item.value}</span>
                    <span className="text-neutral-400 text-[11px] block mt-0.5">{item.sub}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-neutral-300 font-medium">
                      {item.price === 0 ? 'Included' : `+$${item.price.toLocaleString()}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-space text-neutral-400">
              <span>Powertrain: 6.5L Atmospheric V12</span>
              <span className="text-amber-400 font-bold">820 HP / 900 Nm</span>
            </div>
          </div>

          {/* Right: Pricing Card & Commission Action CTA */}
          <div className="lg:col-span-5 glass-panel p-8 sm:p-10 rounded-2xl border border-amber-500/20 bg-radial-glow flex flex-col justify-between space-y-8">
            <div>
              <div className="flex items-center space-x-2 text-amber-400 mb-2">
                <Sparkles size={16} />
                <span className="text-xs font-space font-bold uppercase tracking-widest">
                  COMMISSION SUMMARY
                </span>
              </div>

              <h3 className="font-cinzel text-2xl text-white font-bold">
                VÉLOR V12 ATELIER BUILD
              </h3>

              <div className="mt-6 space-y-3 pb-6 border-b border-white/10 text-xs font-space">
                <div className="flex justify-between text-neutral-400">
                  <span>Base Chassis Price</span>
                  <span className="text-white">${VEHICLE_SPECS.basePrice.toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Bespoke Options Tally</span>
                  <span className="text-amber-400">+${(totalPrice - VEHICLE_SPECS.basePrice).toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Delivery & Track Handover (Monaco / Global)</span>
                  <span className="text-green-400">Complimentary VIP</span>
                </div>
              </div>

              <div className="my-6">
                <span className="text-[10px] font-space tracking-widest text-neutral-400 uppercase">
                  TOTAL COMMISSION VALUATION
                </span>
                <p className="font-space text-4xl sm:text-5xl font-bold text-white tracking-tight mt-1 text-glow-gold">
                  ${totalPrice.toLocaleString()} <span className="text-sm font-normal text-amber-400">USD</span>
                </p>
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed font-space">
                Includes private factory delivery at the VÉLOR Atelier Monaco, bespoke owner luggage set, custom titanium key fob, and 3-year track support concierge.
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={onOpenReserveModal}
                className="w-full py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-space font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 transition-all shadow-[0_0_25px_rgba(245,158,11,0.35)] cursor-pointer"
              >
                <span>REQUEST ATELIER ALLOCATION</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                onClick={onOpenPhotoModal}
                className="w-full py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-space font-medium uppercase tracking-wider text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <Download size={14} className="text-amber-400" />
                <span>EXPORT PHOTO & DOSSIER</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
