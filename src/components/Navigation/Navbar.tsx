import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sun, Moon, Menu, X, ChevronRight, Sparkles } from 'lucide-react';
import { LightingTheme } from '../../types/car';
import { soundEngine } from '../../utils/audioSynth';

interface NavbarProps {
  currentTheme: LightingTheme;
  onThemeToggle: () => void;
  onNavigateToConfig: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTheme,
  onThemeToggle,
  onNavigateToConfig,
  activeSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [monacoTime, setMonacoTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update Monaco Atelier Clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Monaco',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setMonacoTime(formatted);
      } catch {
        setMonacoTime('19:00:00');
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleSound = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    if (!muted && !soundEngine.getIsRunning()) {
      soundEngine.startEngine();
    }
  };

  const navLinks = [
    { id: 'hero', label: '00 INTRO' },
    { id: 'machine', label: '01 MACHINE' },
    { id: 'performance', label: '02 PERFORMANCE' },
    { id: 'aerodynamics', label: '03 AERODYNAMICS' },
    { id: 'powertrain', label: '04 POWER' },
    { id: 'chassis', label: '05 CONTROL' },
    { id: 'configurator', label: '06 CONFIGURE' },
    { id: 'summary', label: '07 SPECIFICATION' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#060709]/85 backdrop-blur-md border-b border-white/[0.08] py-3.5'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Brand Mark */}
          <div
            onClick={() => scrollToSection('hero')}
            className="cursor-pointer group flex items-center space-x-3"
          >
            <span className="font-cinzel text-2xl sm:text-3xl tracking-[0.28em] font-bold text-white group-hover:text-amber-400 transition-colors">
              VÉLOR
            </span>
            <span className="hidden sm:inline-block text-[10px] font-space tracking-[0.3em] uppercase px-2 py-0.5 rounded-full border border-white/20 text-neutral-400">
              V12
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs font-space tracking-[0.16em]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`transition-all duration-300 relative py-1 hover:text-white ${
                    isActive ? 'text-amber-400 font-semibold' : 'text-neutral-400'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-amber-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Utilities: Clock, Sound, Theme, Configurator Button */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Atelier Clock */}
            <div className="hidden xl:flex flex-col text-right pr-3 border-r border-white/10">
              <span className="text-[9px] font-space uppercase tracking-widest text-neutral-500">
                Monaco Atelier
              </span>
              <span className="text-xs font-space font-medium text-neutral-300">
                {monacoTime} CET
              </span>
            </div>

            {/* Sound Engine Toggle */}
            <button
              onClick={toggleSound}
              title={isMuted ? 'Start V12 Engine Acoustics' : 'Mute Engine Acoustics'}
              className="p-2 sm:px-3 sm:py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-amber-400/50 text-neutral-300 hover:text-amber-400 transition-all flex items-center space-x-2 text-xs font-space"
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} className="text-amber-400 animate-pulse" />}
              <span className="hidden sm:inline text-[11px] tracking-wider uppercase">
                {isMuted ? 'Audio Off' : 'V12 Active'}
              </span>
            </button>

            {/* Day / Night Theme Switch */}
            <button
              onClick={onThemeToggle}
              title="Toggle Day/Night Environment"
              className="p-2 sm:px-3 sm:py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-neutral-300 hover:text-white transition-all flex items-center space-x-1.5 text-xs font-space"
            >
              {currentTheme === 'studio-dark' ? (
                <>
                  <Moon size={15} className="text-blue-400" />
                  <span className="hidden md:inline text-[11px] uppercase tracking-wider text-neutral-400">Studio</span>
                </>
              ) : currentTheme === 'golden-sunset' ? (
                <>
                  <Sun size={15} className="text-amber-400" />
                  <span className="hidden md:inline text-[11px] uppercase tracking-wider text-amber-300">Sunset</span>
                </>
              ) : (
                <>
                  <Sparkles size={15} className="text-cyan-400" />
                  <span className="hidden md:inline text-[11px] uppercase tracking-wider text-neutral-300">Tokyo</span>
                </>
              )}
            </button>

            {/* Primary Bespoke CTA */}
            <button
              onClick={onNavigateToConfig}
              className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-xs font-space tracking-[0.16em] uppercase px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)] cursor-pointer"
            >
              <span>Configure</span>
              <ChevronRight size={14} />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-full border border-white/15 bg-white/5 text-neutral-300 hover:text-white"
              aria-label="Open Navigation Menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Luxury Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#060709]/98 backdrop-blur-2xl flex flex-col justify-between p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <span className="font-cinzel text-2xl tracking-[0.25em] font-bold text-white">
              VÉLOR
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full border border-white/20 text-neutral-300 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col space-y-6 my-auto py-6">
            {navLinks.map((link, idx) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left font-cinzel text-2xl tracking-[0.15em] text-neutral-300 hover:text-amber-400 transition-colors flex items-center justify-between group"
              >
                <span>{link.label}</span>
                <span className="text-xs font-space text-neutral-600 group-hover:text-amber-400">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col space-y-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToConfig();
              }}
              className="w-full py-4 rounded-full bg-amber-500 text-black font-space font-bold uppercase tracking-widest text-sm text-center shadow-lg shadow-amber-500/20"
            >
              Enter 3D Configurator
            </button>
            <div className="flex justify-between text-xs font-space text-neutral-500">
              <span>Monaco • London • Tokyo • Zurich</span>
              <span>{monacoTime} CET</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
