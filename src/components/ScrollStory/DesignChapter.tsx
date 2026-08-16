import React from 'react';
import { Layers } from 'lucide-react';

export const DesignChapter: React.FC = () => {
  const technicalPills = [
    '1,140 MM ROOF APEX',
    'CAB-REARWARD PROPORTIONS',
    'NACA UNDERBODY DUCTING',
    'VENTURI GROUND EFFECT',
  ];

  return (
    <div className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none pointer-events-none">
      {/* Top Breadcrumb */}
      <div className="flex justify-between items-start pt-12 md:pt-14">
        <div>
          <span className="font-space text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-400 font-semibold uppercase block">
            STAGE 01 — OUTER BODY DISASSEMBLY
          </span>
          <span className="font-manrope text-xs text-neutral-400 tracking-wider uppercase">
            VEHICLE PROPORTIONS & BOUNDARY LAYER AIRFLOW
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-space text-amber-400">
          <Layers size={11} />
          <span>CARBON PANELS SEPARATING</span>
        </div>
      </div>

      {/* Main Editorial Content */}
      <div className="max-w-xl my-auto">
        <div className="flex items-center space-x-2 mb-2">
          <span className="font-space text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium block">
            AERODYNAMICS & PROPORTIONS
          </span>
          <span className="px-2 py-0.2 rounded-full bg-white/10 text-[8px] font-space uppercase text-neutral-300">
            CONCEPT SPECIFICATION
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          PROPORTION, <br />
          SHAPED BY AIRFLOW.
        </h2>

        <div className="mt-5 space-y-3">
          <p className="font-manrope text-sm sm:text-base text-neutral-200 leading-relaxed">
            The low 1,140mm roofline and cab-rearward stance are dictated by the need to minimize frontal area (1.88 m²) while maximizing laminar airflow attachment.
          </p>
          <p className="font-manrope text-xs sm:text-sm text-neutral-400 leading-relaxed">
            As the carbon-fiber outer body panels separate from the structural skeleton, they reveal integrated air curtains and internal NACA ducts designed to evacuate turbulent wheel-well wake without generating parasitic drag.
          </p>
        </div>

        {/* Technical Callout Badges */}
        <div className="grid grid-cols-2 gap-2 mt-6">
          {technicalPills.map((pill) => (
            <div
              key={pill}
              className="px-2.5 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm border border-white/10 text-[9px] font-space tracking-wider uppercase text-neutral-300 flex items-center space-x-2"
            >
              <div className="w-1 h-1 rounded-full bg-amber-400" />
              <span>{pill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chapter Progress Footer */}
      <div className="flex justify-between items-end pb-2 border-b border-white/10">
        <span className="font-space text-[10px] tracking-widest text-neutral-400 uppercase">
          BODY PANELS ELEVATING • AIRFLOW PATHS EXPOSED
        </span>
        <span className="font-space text-[9px] tracking-widest text-neutral-500 uppercase">
          01 / 09 • PROPORTIONS
        </span>
      </div>
    </div>
  );
};

