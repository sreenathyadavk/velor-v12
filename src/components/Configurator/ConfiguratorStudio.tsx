import React, { useState } from 'react';
import {
  Sparkles,
  Layers,
  CircleDot,
  Compass,
  Sun,
  Moon,
  Camera,
  Maximize2,
  Check,
  Eye,
  Sliders,
  Shield,
  Lightbulb,
  DoorOpen,
  Volume2,
} from 'lucide-react';
import {
  CarConfigState,
  PaintOption,
  WheelOption,
  CaliperOption,
  InteriorOption,
  CarbonPackage,
  LightingTheme,
  CameraPreset,
} from '../../types/car';
import {
  PAINT_OPTIONS,
  WHEEL_OPTIONS,
  CALIPER_OPTIONS,
  INTERIOR_OPTIONS,
  CARBON_PACKAGES,
  VEHICLE_SPECS,
} from '../../data/carConfig';
import { CarCanvas } from '../CarScene/CarCanvas';
import { soundEngine } from '../../utils/audioSynth';

interface ConfiguratorStudioProps {
  config: CarConfigState;
  onUpdateConfig: (partial: Partial<CarConfigState>) => void;
  onOpenPhotoModal: () => void;
  canvasElementRef?: React.MutableRefObject<HTMLCanvasElement | null>;
}

type TabType = 'paint' | 'wheels' | 'interior' | 'carbon' | 'environment' | 'controls';

export const ConfiguratorStudio: React.FC<ConfiguratorStudioProps> = ({
  config,
  onUpdateConfig,
  onOpenPhotoModal,
  canvasElementRef,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('paint');

  // Calculate live total price
  const totalPrice =
    VEHICLE_SPECS.basePrice +
    config.paint.price +
    config.wheel.price +
    config.caliper.price +
    config.interior.price +
    config.carbonPkg.price;

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'paint', label: '01 EXTERIOR', icon: Sparkles },
    { id: 'wheels', label: '02 WHEELS & BRAKES', icon: CircleDot },
    { id: 'interior', label: '03 COCKPIT', icon: Compass },
    { id: 'carbon', label: '04 CARBON & ROOF', icon: Layers },
    { id: 'environment', label: '05 LIGHTING', icon: Sun },
    { id: 'controls', label: '06 ACTIONS', icon: Sliders },
  ];

  const cameraAngles: { preset: CameraPreset; label: string }[] = [
    { preset: 'hero', label: 'Studio 3/4' },
    { preset: 'front-three-quarter', label: 'Front Apex' },
    { preset: 'profile', label: 'Side Profile' },
    { preset: 'rear-diffuser', label: 'Rear Diffuser' },
    { preset: 'cockpit', label: 'Cockpit View' },
    { preset: 'top-down', label: 'Top-Down Aero' },
  ];

  const lightingThemes: { id: LightingTheme; label: string; icon: any; desc: string }[] = [
    { id: 'studio-dark', label: 'Studio Noir', icon: Moon, desc: 'Dramatic studio rim lighting' },
    { id: 'golden-sunset', label: 'Sunset Dunes', icon: Sun, desc: 'Warm desert golden hour' },
    { id: 'tokyo-midnight', label: 'Tokyo Cyber', icon: Sparkles, desc: 'Electric neon reflection cuts' },
    { id: 'alpine-day', label: 'Alpine Daylight', icon: Sun, desc: 'High-key natural daylight' },
  ];

  return (
    <section id="configurator" className="relative w-full min-h-screen py-24 bg-[#050608] border-t border-white/[0.08] overflow-hidden flex flex-col justify-between">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-space text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase">
                06 — ATELIER BESPOKE STUDIO
              </span>
              <span className="h-[1px] w-8 bg-amber-400/40" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              CONFIGURE YOUR V12
            </h2>
          </div>

          {/* Live Total Price Banner */}
          <div className="mt-4 lg:mt-0 flex items-baseline space-x-3">
            <span className="text-xs font-space text-neutral-400 uppercase tracking-widest">
              Total Commission:
            </span>
            <span className="font-space text-2xl sm:text-3xl font-bold text-amber-400">
              ${totalPrice.toLocaleString()} <span className="text-xs text-neutral-500 font-normal">USD</span>
            </span>
          </div>
        </div>

        {/* Configurator Layout: 3D Viewport on Left/Top, Tab Controls on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ========================================================
              LEFT/TOP: 3D CAR VIEWPORT & VIEW CONTROLS
             ======================================================== */}
          <div className="lg:col-span-8 flex flex-col space-y-4">
            <div className="relative w-full h-[450px] sm:h-[540px] md:h-[600px] rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-2xl">
              {/* 3D Canvas */}
              <CarCanvas
                config={config}
                autoRotate={false}
                interactive={true}
                className="w-full h-full cursor-grab active:cursor-grabbing"
                onCanvasReady={(c) => {
                  if (canvasElementRef) canvasElementRef.current = c;
                }}
              />

              {/* Viewport Top Watermark */}
              <div className="absolute top-4 left-4 z-10 pointer-events-none flex items-center space-x-2">
                <span className="font-cinzel text-sm tracking-[0.2em] font-bold text-white/50 uppercase">
                  VÉLOR ATELIER
                </span>
                <span className="text-[10px] font-space text-amber-400/80 px-2 py-0.5 rounded border border-amber-400/30 bg-black/40 backdrop-blur-sm">
                  {config.lightingTheme.toUpperCase()}
                </span>
              </div>

              {/* Camera Angle Switcher Bar inside 3D canvas */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 pointer-events-auto">
                  <Eye size={13} className="text-amber-400 ml-2 mr-1" />
                  {cameraAngles.map((cam) => (
                    <button
                      key={cam.preset}
                      onClick={() => onUpdateConfig({ cameraPreset: cam.preset, aeroFlowActive: false })}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-space tracking-wider uppercase transition-all ${
                        config.cameraPreset === cam.preset && !config.aeroFlowActive
                          ? 'bg-amber-400 text-black font-bold'
                          : 'text-neutral-300 hover:text-white'
                      }`}
                    >
                      {cam.label}
                    </button>
                  ))}
                </div>

                {/* Photo Snapshot Button */}
                <button
                  onClick={onOpenPhotoModal}
                  className="pointer-events-auto px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white text-xs font-space font-medium tracking-wider uppercase flex items-center space-x-2 transition-all hover:border-amber-400 cursor-pointer"
                >
                  <Camera size={14} className="text-amber-400" />
                  <span className="hidden sm:inline">Snapshot</span>
                </button>
              </div>
            </div>

            {/* Quick Status Pill under 3D canvas */}
            <div className="flex flex-wrap items-center justify-between text-xs font-space text-neutral-400 px-2">
              <div className="flex items-center space-x-4">
                <span>Selected: <strong className="text-white">{config.paint.name}</strong></span>
                <span>•</span>
                <span>Wheels: <strong className="text-white">{config.wheel.name}</strong></span>
                <span>•</span>
                <span>Interior: <strong className="text-white">{config.interior.name}</strong></span>
              </div>
              <span className="text-[11px] text-amber-400">Drag to rotate • Scroll to zoom</span>
            </div>
          </div>

          {/* ========================================================
              RIGHT: BESPOKE STUDIO CONTROL TABS
             ======================================================== */}
          <div className="lg:col-span-4 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col space-y-6">
            {/* Category Tab Buttons */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/50 border border-white/10">
              {tabs.map((t) => {
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`py-2 px-2 rounded-lg text-[10px] sm:text-[11px] font-space tracking-wider uppercase font-semibold transition-all ${
                      isActive
                        ? 'bg-amber-500 text-black shadow-md'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {t.label.split(' ')[1]}
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENT: 01 EXTERIOR PAINT */}
            {activeTab === 'paint' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                    EXTERIOR PAINT FINISH
                  </span>
                  <span className="text-xs font-space text-amber-400 font-semibold">
                    {config.paint.price === 0 ? 'INCLUDED' : `+$${config.paint.price.toLocaleString()}`}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {PAINT_OPTIONS.map((paint) => {
                    const isSelected = config.paint.id === paint.id;
                    return (
                      <button
                        key={paint.id}
                        onClick={() => onUpdateConfig({ paint })}
                        className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                          isSelected
                            ? 'border-amber-400 bg-white/10 ring-1 ring-amber-400'
                            : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5 mb-2">
                          <span
                            className="w-5 h-5 rounded-full border border-white/30 shrink-0 shadow-inner"
                            style={{ backgroundColor: paint.colorHex }}
                          />
                          <span className="text-xs font-space font-bold text-white truncate">
                            {paint.name}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-space text-neutral-400">
                          <span>{paint.category}</span>
                          <span className={isSelected ? 'text-amber-400 font-bold' : ''}>
                            {paint.price === 0 ? 'Std' : `+$${(paint.price / 1000).toFixed(0)}k`}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 text-xs text-neutral-300 font-space">
                  <p className="font-semibold text-amber-400 mb-1">{config.paint.name}</p>
                  <p className="text-neutral-400 leading-relaxed text-[11px]">
                    {config.paint.description}
                  </p>
                </div>
              </div>
            )}

            {/* TAB CONTENT: 02 WHEELS & BRAKES */}
            {activeTab === 'wheels' && (
              <div className="space-y-6">
                {/* Wheels */}
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-3">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                      FORGED WHEEL DESIGN
                    </span>
                    <span className="text-xs font-space text-amber-400 font-semibold">
                      {config.wheel.price === 0 ? 'INCLUDED' : `+$${config.wheel.price.toLocaleString()}`}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {WHEEL_OPTIONS.map((wheel) => {
                      const isSelected = config.wheel.id === wheel.id;
                      return (
                        <button
                          key={wheel.id}
                          onClick={() => onUpdateConfig({ wheel })}
                          className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                            isSelected
                              ? 'border-amber-400 bg-white/10 ring-1 ring-amber-400'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-space font-bold text-amber-400">
                                {wheel.code}
                              </span>
                              <span className="text-xs font-space font-bold text-white">
                                {wheel.name}
                              </span>
                            </div>
                            <p className="text-[10px] text-neutral-400 mt-0.5">{wheel.finish}</p>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-space font-semibold text-neutral-200">
                              {wheel.price === 0 ? 'Standard' : `+$${wheel.price.toLocaleString()}`}
                            </span>
                            <span className="block text-[9px] font-space text-green-400">
                              -{wheel.weightSavingsKg} kg rotational
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Brake Calipers */}
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-3">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                      BRAKE CALIPER FINISH
                    </span>
                    <span className="text-xs font-space text-amber-400 font-semibold">
                      {config.caliper.price === 0 ? 'INCLUDED' : `+$${config.caliper.price.toLocaleString()}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {CALIPER_OPTIONS.map((caliper) => {
                      const isSelected = config.caliper.id === caliper.id;
                      return (
                        <button
                          key={caliper.id}
                          onClick={() => onUpdateConfig({ caliper })}
                          className={`p-2.5 rounded-xl border text-left transition-all flex items-center space-x-2.5 ${
                            isSelected
                              ? 'border-amber-400 bg-white/10'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                            style={{ backgroundColor: caliper.colorHex }}
                          />
                          <span className="text-xs font-space font-medium text-white truncate">
                            {caliper.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: 03 INTERIOR COCKPIT */}
            {activeTab === 'interior' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                    INTERIOR APPOINTMENT
                  </span>
                  <span className="text-xs font-space text-amber-400 font-semibold">
                    {config.interior.price === 0 ? 'INCLUDED' : `+$${config.interior.price.toLocaleString()}`}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {INTERIOR_OPTIONS.map((interior) => {
                    const isSelected = config.interior.id === interior.id;
                    return (
                      <button
                        key={interior.id}
                        onClick={() => onUpdateConfig({ interior })}
                        className={`w-full p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'border-amber-400 bg-white/10 ring-1 ring-amber-400'
                            : 'border-white/10 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center space-x-2.5">
                            <span
                              className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                              style={{ backgroundColor: interior.primaryColor }}
                            />
                            <span className="text-xs font-space font-bold text-white">
                              {interior.name}
                            </span>
                          </div>
                          <span className="text-xs font-space font-semibold text-amber-400">
                            {interior.price === 0 ? 'Standard' : `+$${interior.price.toLocaleString()}`}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-relaxed">
                          {interior.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB CONTENT: 04 CARBON & ROOF */}
            {activeTab === 'carbon' && (
              <div className="space-y-6">
                {/* Carbon Aerodynamics Package */}
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-3">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                      CARBON FIBER AERO PACKAGE
                    </span>
                    <span className="text-xs font-space text-amber-400 font-semibold">
                      {config.carbonPkg.price === 0 ? 'INCLUDED' : `+$${config.carbonPkg.price.toLocaleString()}`}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {CARBON_PACKAGES.map((carbon) => {
                      const isSelected = config.carbonPkg.id === carbon.id;
                      return (
                        <button
                          key={carbon.id}
                          onClick={() => onUpdateConfig({ carbonPkg: carbon })}
                          className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                            isSelected
                              ? 'border-amber-400 bg-white/10 ring-1 ring-amber-400'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div>
                            <span className="text-xs font-space font-bold text-white block">
                              {carbon.name}
                            </span>
                            <span className="text-[10px] text-neutral-400">{carbon.description}</span>
                          </div>
                          <span className="text-xs font-space font-semibold text-amber-400 shrink-0 ml-2">
                            {carbon.price === 0 ? 'Included' : `+$${(carbon.price / 1000).toFixed(0)}k`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Roof Canopy Option */}
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-3">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                      ROOF CANOPY ARCHITECTURE
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onUpdateConfig({ roofOption: 'carbon-lightweight' })}
                      className={`p-3 rounded-xl border text-left text-xs font-space ${
                        config.roofOption === 'carbon-lightweight'
                          ? 'border-amber-400 bg-white/10 text-white font-bold'
                          : 'border-white/10 bg-white/5 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Lightweight Carbon
                    </button>
                    <button
                      onClick={() => onUpdateConfig({ roofOption: 'electrochromic-glass' })}
                      className={`p-3 rounded-xl border text-left text-xs font-space ${
                        config.roofOption === 'electrochromic-glass'
                          ? 'border-amber-400 bg-white/10 text-white font-bold'
                          : 'border-white/10 bg-white/5 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Electrochromic Glass
                    </button>
                  </div>
                </div>

                {/* Privacy Glass Tint */}
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-3">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                      GREENHOUSE TINT
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['privacy-dark', 'light-smoke', 'crystal-clear'] as const).map((tint) => (
                      <button
                        key={tint}
                        onClick={() => onUpdateConfig({ windowTint: tint })}
                        className={`p-2 rounded-lg border text-center text-[10px] font-space uppercase ${
                          config.windowTint === tint
                            ? 'border-amber-400 bg-white/10 text-white font-bold'
                            : 'border-white/10 bg-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {tint.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: 05 LIGHTING ENVIRONMENT */}
            {activeTab === 'environment' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                    DAY / NIGHT LIGHTING ENVIRONMENT
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {lightingThemes.map((theme) => {
                    const isSelected = config.lightingTheme === theme.id;
                    const Icon = theme.icon;
                    return (
                      <button
                        key={theme.id}
                        onClick={() => onUpdateConfig({ lightingTheme: theme.id })}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'border-amber-400 bg-white/10 ring-1 ring-amber-400'
                            : 'border-white/10 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center space-x-2 mb-1.5">
                          <Icon size={16} className={isSelected ? 'text-amber-400' : 'text-neutral-400'} />
                          <span className="text-xs font-space font-bold text-white">
                            {theme.label}
                          </span>
                        </div>
                        <p className="text-[10px] text-neutral-400">{theme.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB CONTENT: 06 ACTIONS & TOGGLES */}
            {activeTab === 'controls' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-white">
                    INTERACTIVE VEHICLE ACTIONS
                  </span>
                </div>

                <div className="space-y-2.5">
                  {/* Scissor Doors */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-2.5">
                      <DoorOpen size={16} className="text-amber-400" />
                      <span className="text-xs font-space font-medium text-white">Scissor Doors</span>
                    </div>
                    <button
                      onClick={() => onUpdateConfig({ doorsOpen: !config.doorsOpen })}
                      className={`px-3 py-1 rounded-full text-[11px] font-space uppercase ${
                        config.doorsOpen ? 'bg-amber-400 text-black font-bold' : 'bg-white/10 text-white'
                      }`}
                    >
                      {config.doorsOpen ? 'Open' : 'Closed'}
                    </button>
                  </div>

                  {/* Matrix Headlights */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-2.5">
                      <Lightbulb size={16} className="text-blue-400" />
                      <span className="text-xs font-space font-medium text-white">Matrix Headlights</span>
                    </div>
                    <button
                      onClick={() => onUpdateConfig({ headlightsOn: !config.headlightsOn })}
                      className={`px-3 py-1 rounded-full text-[11px] font-space uppercase ${
                        config.headlightsOn ? 'bg-blue-400 text-black font-bold' : 'bg-white/10 text-white'
                      }`}
                    >
                      {config.headlightsOn ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Active Rear Wing */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-2.5">
                      <Shield size={16} className="text-cyan-400" />
                      <span className="text-xs font-space font-medium text-white">Active Rear Aerofoil</span>
                    </div>
                    <button
                      onClick={() => onUpdateConfig({ wingDeployed: !config.wingDeployed })}
                      className={`px-3 py-1 rounded-full text-[11px] font-space uppercase ${
                        config.wingDeployed ? 'bg-cyan-400 text-black font-bold' : 'bg-white/10 text-white'
                      }`}
                    >
                      {config.wingDeployed ? 'Deployed (22°)' : 'Retracted'}
                    </button>
                  </div>

                  {/* Hazards Flasher */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-2.5">
                      <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                      <span className="text-xs font-space font-medium text-white">Hazard Indicators</span>
                    </div>
                    <button
                      onClick={() => onUpdateConfig({ hazardsOn: !config.hazardsOn })}
                      className={`px-3 py-1 rounded-full text-[11px] font-space uppercase ${
                        config.hazardsOn ? 'bg-amber-500 text-black font-bold' : 'bg-white/10 text-white'
                      }`}
                    >
                      {config.hazardsOn ? 'Flashing' : 'Off'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
