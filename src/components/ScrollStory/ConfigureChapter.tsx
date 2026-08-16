import React, { useState } from 'react';
import { Palette, Disc, Shield, Camera, Sun, Moon, Gauge, Sparkles } from 'lucide-react';
import { CarConfigState, LightingTheme, PaintOption } from '../../types/car';
import {
  PAINT_OPTIONS,
  WHEEL_OPTIONS,
  CALIPER_OPTIONS,
  INTERIOR_OPTIONS,
} from '../../data/carConfig';

interface ConfigureChapterProps {
  config: CarConfigState;
  onUpdateConfig: (partial: Partial<CarConfigState>) => void;
  interactiveControls: boolean;
  onToggleInteractiveControls: () => void;
  onOpenPhotoModal: () => void;
}

export const ConfigureChapter: React.FC<ConfigureChapterProps> = ({
  config,
  onUpdateConfig,
  onOpenPhotoModal,
}) => {
  const [activeTab, setActiveTab] = useState<'paint' | 'calipers' | 'wheels' | 'interior' | 'env'>('paint');
  const [selectedToneGroup, setSelectedToneGroup] = useState<'ALL' | 'LIGHT' | 'NEUTRAL' | 'DARK' | 'COLOR'>('ALL');
  const [autoContrastPairing, setAutoContrastPairing] = useState<boolean>(true);

  const lightingThemes: { id: LightingTheme; label: string; icon: any }[] = [
    { id: 'studio-dark', label: 'NIGHT', icon: Moon },
    { id: 'alpine-day', label: 'DAY', icon: Sun },
    { id: 'golden-sunset', label: 'SUNSET', icon: Sun },
    { id: 'tokyo-midnight', label: 'TOKYO', icon: Moon },
  ];

  // Calculate visual contrast profile between paint and caliper
  const getContrastProfile = () => {
    const isPaintDark = ['#08090b', '#071a38', '#16352b', '#0b3025', '#3a0712', '#0f1013', '#30343a', '#4b5057', '#3d176e'].includes(config.paint.colorHex.toLowerCase());
    const isCaliperGoldOrRed = ['caliper-electric-gold', 'caliper-signal-red'].includes(config.caliper.id);
    const isCaliperBright = ['#f5b800', '#88db00', '#c8963e', '#ea5504', '#d8dee9'].includes(config.caliper.colorHex);
    const isMatching = config.paint.colorHex.toLowerCase() === config.caliper.colorHex.toLowerCase();

    if (isMatching) return { label: 'TONE-ON-TONE MATCH', desc: 'Monochromatic track execution', badge: 'bg-white/10 text-neutral-300 border-white/20' };
    if (isPaintDark && isCaliperGoldOrRed) {
      return {
        label: `${config.caliper.name.toUpperCase()} HIGH-CONTRAST`,
        desc: `High-visibility optical pop against ${config.paint.name}`,
        badge: 'bg-amber-400/20 text-amber-300 border-amber-400/40',
      };
    }
    if ((isPaintDark && isCaliperBright) || (!isPaintDark && !isCaliperBright)) {
      return {
        label: 'HIGH VISIBILITY CONTRAST',
        desc: `Dynamic pop through forged rim spokes`,
        badge: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
      };
    }
    return {
      label: 'COMPLEMENTARY ACCENT',
      desc: 'Bespoke supercar performance balance',
      badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    };
  };

  const contrast = getContrastProfile();

  // Filtered paints based on tone group selection
  const displayedPaints = selectedToneGroup === 'ALL'
    ? PAINT_OPTIONS
    : PAINT_OPTIONS.filter((p) => p.toneGroup === selectedToneGroup);

  // Handle Paint Selection with optional intelligent auto-contrast pairing
  const handleSelectPaint = (paint: PaintOption) => {
    if (autoContrastPairing && paint.recommendedCaliperId) {
      const recCaliper = CALIPER_OPTIONS.find((c) => c.id === paint.recommendedCaliperId);
      if (recCaliper) {
        onUpdateConfig({ paint, caliper: recCaliper });
        return;
      }
    }
    onUpdateConfig({ paint });
  };

  // Quick helper to apply specific contrast caliper
  const handleApplyCaliperById = (caliperId: string) => {
    const targetCaliper = CALIPER_OPTIONS.find((c) => c.id === caliperId);
    if (targetCaliper) {
      onUpdateConfig({ caliper: targetCaliper });
    }
  };

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Header */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 08 — BESPOKE ATELIER
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            REASSEMBLED COMMISSION STUDIO
          </span>
        </div>

        {/* Studio Actions */}
        <div className="flex items-center space-x-2 pointer-events-auto">
          <button
            onClick={onOpenPhotoModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 hover:border-amber-400/50 text-[10px] font-space uppercase text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            <Camera size={12} className="text-amber-400" />
            <span className="hidden sm:inline">CAPTURE STUDIO STILL</span>
            <span className="sm:hidden">PHOTO</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Left Editorial + Right Configurator Drawer */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 my-auto">
        {/* Left Headline & Dynamic Contrast Inspector */}
        <div className="max-w-md">
          <span className="font-space text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium block mb-2">
            ATELIER CONFIGURATION
          </span>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            MAKE IT <br />
            YOURS.
          </h2>

          <p className="mt-4 font-manrope text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Reassembled in full cohesion. Bespoke hypercar finishes with calibrated physical clearcoat and metallic response, paired with high-contrast Brembo monobloc calipers.
          </p>

          {/* Quick Body + Caliper Contrast Duo Pill */}
          <div className="mt-5 inline-flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10 pointer-events-auto">
            <div className="flex items-center space-x-2.5">
              <div className="flex items-center -space-x-1.5">
                <div
                  className="w-6 h-6 rounded-full border-2 border-black shadow-md"
                  style={{ backgroundColor: config.paint.colorHex }}
                  title={`Body: ${config.paint.name}`}
                />
                <div
                  className="w-6 h-6 rounded-full border-2 border-black shadow-md flex items-center justify-center text-[7px] font-black text-white font-mono"
                  style={{ backgroundColor: config.caliper.colorHex }}
                  title={`Caliper: ${config.caliper.name}`}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: config.caliper.accentHex || '#fff' }}
                  />
                </div>
              </div>
              <div className="text-[10px] font-space">
                <span className="text-white font-bold block">{config.paint.name}</span>
                <span className="text-neutral-400 text-[9px] flex items-center gap-1">
                  <span>w/</span>
                  <span className="text-amber-400 font-medium">{config.caliper.name}</span>
                </span>
              </div>
            </div>

            {/* Quick Contrast Switchers */}
            <div className="flex items-center space-x-1.5 border-t sm:border-t-0 sm:border-l border-white/10 pt-2 sm:pt-0 sm:pl-3">
              <button
                onClick={() => handleApplyCaliperById('caliper-electric-gold')}
                className={`px-2 py-1 rounded-lg text-[8px] font-space uppercase tracking-wider flex items-center space-x-1 border transition-all cursor-pointer ${
                  config.caliper.id === 'caliper-electric-gold'
                    ? 'bg-amber-400 text-black font-bold border-amber-400'
                    : 'bg-white/5 border-white/10 text-neutral-300 hover:border-amber-400/50'
                }`}
                title="Pair with Electric Gold Calipers"
              >
                <div className="w-2 h-2 rounded-full bg-[#c8963e]" />
                <span>GOLD</span>
              </button>
              <button
                onClick={() => handleApplyCaliperById('caliper-signal-red')}
                className={`px-2 py-1 rounded-lg text-[8px] font-space uppercase tracking-wider flex items-center space-x-1 border transition-all cursor-pointer ${
                  config.caliper.id === 'caliper-signal-red'
                    ? 'bg-red-500 text-white font-bold border-red-500'
                    : 'bg-white/5 border-white/10 text-neutral-300 hover:border-red-400/50'
                }`}
                title="Pair with Signal Red Calipers"
              >
                <div className="w-2 h-2 rounded-full bg-[#d0001f]" />
                <span>RED</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Floating Control Panel */}
        <div className="w-full lg:w-[420px] bg-black/85 backdrop-blur-xl border border-white/15 rounded-2xl p-5 shadow-2xl pointer-events-auto space-y-4">
          {/* Category Tabs */}
          <div className="grid grid-cols-5 gap-1 p-1 bg-white/5 rounded-xl border border-white/10">
            {[
              { id: 'paint', label: 'PAINT', icon: Palette },
              { id: 'calipers', label: 'BRAKES', icon: Gauge },
              { id: 'wheels', label: 'WHEELS', icon: Disc },
              { id: 'interior', label: 'CABIN', icon: Shield },
              { id: 'env', label: 'LIGHT', icon: Sun },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-1.5 rounded-lg text-[9px] font-space tracking-wider uppercase flex flex-col sm:flex-row items-center justify-center space-y-0.5 sm:space-y-0 sm:space-x-1 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-black font-bold shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Icon size={11} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: BESPOKE HYPERCAR PAINT WITH TONE FILTERS */}
          {activeTab === 'paint' && (
            <div className="space-y-3">
              {/* Header with Title & Material Category Specs */}
              <div className="flex justify-between items-center text-[10px] font-space">
                <div>
                  <span className="text-neutral-400 uppercase tracking-wider block">BESPOKE FINISH</span>
                  <span className="text-amber-400 font-bold uppercase text-xs">{config.paint.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300 block">
                    {config.paint.category} • Clearcoat {(config.paint.clearcoat * 100).toFixed(0)}%
                  </span>
                  <span className="text-[8px] font-mono text-neutral-400">
                    Roughness {config.paint.roughness.toFixed(2)} • Met {config.paint.metalness.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Tone Filter Sub-Pills */}
              <div className="flex items-center space-x-1 p-0.5 bg-white/5 rounded-lg border border-white/10 text-[8px] font-space">
                {(['ALL', 'LIGHT', 'NEUTRAL', 'DARK', 'COLOR'] as const).map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setSelectedToneGroup(tone)}
                    className={`flex-1 py-1 rounded transition-all uppercase cursor-pointer ${
                      selectedToneGroup === tone
                        ? 'bg-white/20 text-white font-bold'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {tone}
                  </button>
                ))}
              </div>

              {/* Paint Swatches Grid */}
              <div className="grid grid-cols-6 gap-2">
                {displayedPaints.map((p) => {
                  const isSelected = config.paint.id === p.id;
                  const isSatin = p.category === 'Satin' || p.category === 'Matte';
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelectPaint(p)}
                      className={`relative aspect-square rounded-xl transition-all p-1 cursor-pointer flex flex-col items-center justify-center border ${
                        isSelected
                          ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-black scale-110 border-white z-10'
                          : 'border-white/20 hover:scale-105 opacity-85 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: p.colorHex }}
                      title={`${p.name} (${p.category}) - ${p.tagline}`}
                    >
                      {isSatin && (
                        <div className="absolute inset-0 rounded-xl bg-black/15 pointer-events-none border border-white/20" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Paint Narrative & Auto-Contrast Toggle */}
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[9px] font-space">
                <span className="text-neutral-400 leading-normal">{config.paint.description}</span>
                <button
                  onClick={() => setAutoContrastPairing(!autoContrastPairing)}
                  className={`px-2 py-1 rounded-md border shrink-0 ml-2 transition-colors cursor-pointer flex items-center space-x-1 ${
                    autoContrastPairing
                      ? 'bg-amber-400/20 text-amber-300 border-amber-400/40'
                      : 'bg-white/5 text-neutral-400 border-white/10'
                  }`}
                  title="Automatically pair contrasting calipers with selected paint"
                >
                  <Sparkles size={9} />
                  <span>AUTO-CONTRAST</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: BRAKE CALIPERS WITH CONTRAST DETAILS */}
          {activeTab === 'calipers' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-space">
                <div>
                  <span className="text-neutral-400 uppercase tracking-wider block">BREMBO 10-PISTON MONOBLOC</span>
                  <span className="text-amber-400 font-bold uppercase text-xs">{config.caliper.name}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300">
                  {config.caliper.price === 0 ? 'STANDARD' : `+$${config.caliper.price.toLocaleString()}`}
                </span>
              </div>

              {/* Contrast Harmony Badge & Recommended Real-World Cues */}
              <div className={`p-2.5 rounded-xl border text-[10px] font-space flex items-center justify-between ${contrast.badge}`}>
                <div>
                  <span className="font-bold block tracking-wider uppercase">{contrast.label}</span>
                  <span className="text-[9px] font-manrope opacity-85 block mt-0.5">
                    {config.caliper.tagline || contrast.desc}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 shrink-0 pl-2">
                  <div
                    className="w-4 h-4 rounded-full border border-black/40 shadow-sm"
                    style={{ backgroundColor: config.paint.colorHex }}
                    title={`Body: ${config.paint.name}`}
                  />
                  <span className="text-xs">×</span>
                  <div
                    className="w-4 h-4 rounded-full border border-black/40 ring-1 ring-white shadow-sm flex items-center justify-center"
                    style={{ backgroundColor: config.caliper.colorHex }}
                    title={`Caliper: ${config.caliper.name}`}
                  >
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: config.caliper.accentHex || '#ffffff' }}
                    />
                  </div>
                </div>
              </div>

              {/* Caliper Color Selection Grid with Dual-Color Badges */}
              <div className="grid grid-cols-4 gap-2 pt-0.5">
                {CALIPER_OPTIONS.map((cal) => {
                  const isSelected = config.caliper.id === cal.id;
                  const isHighlightContrast = ['caliper-electric-gold', 'caliper-signal-red'].includes(cal.id);
                  return (
                    <button
                      key={cal.id}
                      onClick={() => onUpdateConfig({ caliper: cal })}
                      className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col items-center justify-center space-y-1.5 relative ${
                        isSelected
                          ? 'bg-amber-400/15 border-amber-400 text-white'
                          : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {isHighlightContrast && (
                        <span className="absolute -top-1.5 right-1 px-1 py-0.2 rounded bg-amber-400 text-black text-[7px] font-mono font-bold">
                          POP
                        </span>
                      )}
                      {/* Dual-Tone Swatch: Caliper Monobloc Body + Secondary Script Accent */}
                      <div
                        className={`w-6 h-6 rounded-full border transition-transform flex items-center justify-center ${
                          isSelected ? 'scale-110 ring-2 ring-amber-400 border-white shadow-md' : 'border-white/30'
                        }`}
                        style={{ backgroundColor: cal.colorHex }}
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full shadow-sm"
                          style={{ backgroundColor: cal.accentHex || '#ffffff' }}
                          title={`Secondary Script Accent: ${cal.accentHex}`}
                        />
                      </div>
                      <div className="font-space text-[8px] tracking-tight uppercase font-semibold text-center truncate w-full">
                        {cal.name.replace(' Caliper', '').replace(' Yellow', '').replace(' Red', '').replace(' Green', '').replace(' Gold', '').replace(' Electric', '').replace(' Orange', '').replace(' Silver', '').replace(' Stealth', '')}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Real-World Pairing Advice */}
              <div className="text-[9px] font-manrope text-neutral-400 border-t border-white/10 pt-2 flex items-center justify-between">
                <span>Secondary script detail: <strong className="text-neutral-200">White Brembo Insignia</strong></span>
                <span className="text-amber-400/90 font-mono">420mm CCM-R ROTORS</span>
              </div>
            </div>
          )}

          {/* TAB 3: WHEEL DESIGNS */}
          {activeTab === 'wheels' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-space">
                <div>
                  <span className="text-neutral-400 uppercase tracking-wider block">WHEEL ARCHITECTURE</span>
                  <span className="text-amber-400 font-bold uppercase text-xs">{config.wheel.name}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300">
                  {config.wheel.price === 0 ? 'INCLUDED' : `+$${config.wheel.price.toLocaleString()}`}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {WHEEL_OPTIONS.map((w) => {
                  const isSelected = config.wheel.id === w.id;
                  return (
                    <button
                      key={w.id}
                      onClick={() => onUpdateConfig({ wheel: w })}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-400/10 border-amber-400 text-white'
                          : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <div className="font-space text-[10px] font-bold uppercase tracking-wider">
                        {w.name}
                      </div>
                      <div className="font-manrope text-[9px] text-neutral-400 mt-0.5 truncate">
                        {w.style} • {w.weightSavingsKg}kg lighter
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: INTERIOR THEMES */}
          {activeTab === 'interior' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-space">
                <div>
                  <span className="text-neutral-400 uppercase tracking-wider block">CABIN THEME</span>
                  <span className="text-amber-400 font-bold uppercase text-xs">{config.interior.name}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300">
                  {config.interior.price === 0 ? 'INCLUDED' : `+$${config.interior.price.toLocaleString()}`}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {INTERIOR_OPTIONS.map((theme) => {
                  const isSelected = config.interior.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => onUpdateConfig({ interior: theme })}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-400/10 border-amber-400 text-white'
                          : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5 mb-1">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: theme.accentColor }} />
                      </div>
                      <div className="font-space text-[10px] font-bold uppercase tracking-wider">
                        {theme.name}
                      </div>
                      <div className="font-manrope text-[9px] text-neutral-400 mt-0.5 truncate">
                        {theme.material.split('&')[0]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: ENVIRONMENT THEMES */}
          {activeTab === 'env' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-space">
                <span className="text-neutral-400 uppercase tracking-wider">LIGHTING ATMOSPHERE</span>
                <span className="text-amber-400 font-bold uppercase">{config.lightingTheme.replace('-', ' ')}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {lightingThemes.map((env) => {
                  const Icon = env.icon;
                  const isSelected = config.lightingTheme === env.id;
                  return (
                    <button
                      key={env.id}
                      onClick={() => onUpdateConfig({ lightingTheme: env.id })}
                      className={`p-2.5 rounded-xl border flex items-center space-x-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-400/10 border-amber-400 text-white'
                          : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Icon size={12} className={isSelected ? 'text-amber-400' : 'text-neutral-400'} />
                      <span className="font-space text-[10px] font-bold uppercase tracking-wider">
                        {env.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chapter Progress Footer */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <span className="font-space text-[10px] tracking-widest text-neutral-400 uppercase">
          BESPOKE ATELIER ACTIVE
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          08 / 09 • CONFIGURE
        </span>
      </div>
    </div>
  );
};
