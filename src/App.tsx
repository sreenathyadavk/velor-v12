import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CarConfigState, LightingTheme } from './types/car';
import { INITIAL_CAR_CONFIG } from './data/carConfig';
import { CarScene } from './components/Car/CarScene';
import { Navbar } from './components/UI/Navbar';
import { Preloader } from './components/UI/Preloader';
import { PhotoModal } from './components/UI/PhotoModal';
import { ReserveModal } from './components/UI/ReserveModal';
import { SingleStoryPanel } from './components/ScrollStory/SingleStoryPanel';
import { ConfigureChapter } from './components/ScrollStory/ConfigureChapter';
import { FinalChapter } from './components/ScrollStory/FinalChapter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [config, setConfig] = useState<CarConfigState>(INITIAL_CAR_CONFIG);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0.0);
  const [interactiveControls, setInteractiveControls] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [reserveModalOpen, setReserveModalOpen] = useState(false);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const canvasElementRef = useRef<HTMLCanvasElement | null>(null);

  // Progressive Continuous Disassembly & Reassembly Calculation:
  // 0.00 -> 0.12: 0.0 (Assembled)
  // 0.12 -> 0.88: 0.0 -> 1.0 (Progressive disassembly of Exterior + Mechanical assemblies)
  // 0.88 -> 0.93: 1.0 (Full exploded technical climax)
  // 0.93 -> 0.96: 1.0 -> 0.0 (Smooth physical reassembly)
  // 0.96 -> 1.00: 0.0 (Pristine assembled car for atelier & dossier)
  let explodedProgress = 0;
  if (scrollProgress < 0.12) {
    explodedProgress = 0;
  } else if (scrollProgress >= 0.12 && scrollProgress <= 0.88) {
    explodedProgress = (scrollProgress - 0.12) / (0.88 - 0.12);
  } else if (scrollProgress > 0.88 && scrollProgress <= 0.93) {
    explodedProgress = 1.0;
  } else if (scrollProgress > 0.93 && scrollProgress <= 0.96) {
    explodedProgress = 1.0 - (scrollProgress - 0.93) / (0.96 - 0.93);
  } else {
    explodedProgress = 0;
  }

  // Active chapter index calculation
  let activeChapter = 0;
  if (scrollProgress < 0.20) activeChapter = 0;
  else if (scrollProgress < 0.40) activeChapter = 1;
  else if (scrollProgress < 0.60) activeChapter = 2;
  else if (scrollProgress < 0.80) activeChapter = 3;
  else if (scrollProgress < 0.93) activeChapter = 4;
  else if (scrollProgress < 0.97) activeChapter = 5; // Atelier Configurator
  else activeChapter = 6; // Dossier & Portfolio Case Study

  // Update partial configuration
  const handleUpdateConfig = (partial: Partial<CarConfigState>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  };

  // Toggle Day/Night/Sunset/Tokyo lighting environments
  const handleThemeToggle = () => {
    const themeCycle: LightingTheme[] = [
      'studio-dark',
      'golden-sunset',
      'tokyo-midnight',
      'alpine-day',
    ];
    const currentIndex = themeCycle.indexOf(config.lightingTheme);
    const nextTheme = themeCycle[(currentIndex + 1) % themeCycle.length];
    handleUpdateConfig({ lightingTheme: nextTheme });
  };

  // Jump to specific stage with smooth scroll
  const handleJumpToChapter = (index: number) => {
    const stageProgressMap = [
      0.05, // 0 THE MACHINE
      0.28, // 1 THE CABIN
      0.48, // 2 THE STRUCTURE
      0.68, // 3 THE POWERTRAIN
      0.88, // 4 FULL EXPLODED
      0.95, // 5 MAKE IT YOURS (ATELIER)
      0.99, // 6 DOSSIER
    ];
    const targetProgress = stageProgressMap[index] ?? 0;
    if (lenisRef.current && containerRef.current) {
      const totalScroll = containerRef.current.scrollHeight - window.innerHeight;
      lenisRef.current.scrollTo(targetProgress * totalScroll, { duration: 1.4 });
    }
  };

  // Desktop mouse parallax listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseParallax({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Initialize Lenis + GSAP ScrollTrigger scrub timeline
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <div className="relative w-full bg-[#040507] text-neutral-100 overflow-x-hidden select-none font-sans-clean">
      {/* Loading Experience Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Editorial Luxury Top Navigation Bar with Instant Color Swatch Switcher */}
      <Navbar
        currentTheme={config.lightingTheme}
        onThemeToggle={handleThemeToggle}
        activeChapter={activeChapter}
        onJumpToChapter={handleJumpToChapter}
        currentPaint={config.paint}
        onSelectPaint={(paint) => handleUpdateConfig({ paint })}
      />

      {/* ========================================================
          FIXED FULLSCREEN 3D THREE.JS CANVAS BACKGROUND
          Always pointer-events-auto for effortless 360° drag rotation
         ======================================================== */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <CarScene
          config={config}
          scrollProgress={scrollProgress}
          interactiveControls={interactiveControls}
          mouseParallax={mouseParallax}
          explodedProgress={explodedProgress}
          onCanvasReady={(c) => {
            canvasElementRef.current = c;
          }}
        />
      </div>

      {/* ========================================================
          PINNED SCROLLYTELLING OVERLAY STAGE (STRICT SINGLE STORY PANEL)
         ======================================================== */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Single Storytelling Narrative Panel (0.00 to 0.93) */}
        <SingleStoryPanel scrollProgress={scrollProgress} />

        {/* MAKE IT YOURS (ATELIER CONFIGURATOR: 0.93 to 0.97) */}
        <div
          className={`absolute inset-0 transition-all duration-700 ease-out pointer-events-none ${
            scrollProgress >= 0.93 && scrollProgress < 0.97
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-4'
          }`}
        >
          <ConfigureChapter
            config={config}
            onUpdateConfig={handleUpdateConfig}
            interactiveControls={interactiveControls}
            onToggleInteractiveControls={() =>
              setInteractiveControls((prev) => !prev)
            }
            onOpenPhotoModal={() => setPhotoModalOpen(true)}
          />
        </div>

        {/* CASE STUDY & DOSSIER (0.97 to 1.00) */}
        <div
          className={`absolute inset-0 transition-all duration-700 ease-out pointer-events-none ${
            scrollProgress >= 0.97
              ? 'opacity-100 translate-y-0 overflow-y-auto pointer-events-auto'
              : 'opacity-0 -translate-y-4'
          }`}
        >
          <FinalChapter
            config={config}
            onOpenReserveModal={() => setReserveModalOpen(true)}
            onOpenPhotoModal={() => setPhotoModalOpen(true)}
          />
        </div>
      </div>

      {/* ========================================================
          SCROLL TRACK (PROVIDES SMOOTH DISTANCE FOR PROGRESS)
         ======================================================== */}
      <div
        ref={containerRef}
        className="relative w-full h-[800vh] pointer-events-none"
      />

      {/* Photo Capture Modal */}
      <PhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        config={config}
        canvasElement={canvasElementRef.current}
      />

      {/* Reservation Allocation Modal */}
      <ReserveModal
        isOpen={reserveModalOpen}
        onClose={() => setReserveModalOpen(false)}
        config={config}
      />
    </div>
  );
}
