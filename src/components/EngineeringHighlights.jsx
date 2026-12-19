import React, { useState } from 'react';
import { engineeringCapabilities } from '../data/portfolioData';
import { Layers, Smartphone, Network, Zap, Figma, ShieldCheck, ArrowRight, ArrowDown, CheckCircle2, Cpu, GitBranch, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap = {
  Layers: Layers,
  Smartphone: Smartphone,
  Network: Network,
  Zap: Zap,
  Figma: Figma,
  ShieldCheck: ShieldCheck,
};

export default function EngineeringHighlights() {
  const [selectedLayerIndex, setSelectedLayerIndex] = useState(0);

  // Group the 6 existing capabilities into 3 interconnected architectural layers with luminous accents
  const systemLayers = [
    {
      layerId: "layer-01",
      layerNumber: "LAYER 01",
      layerTitle: "Interface & Design Engineering",
      layerRole: "User Experience, Responsive Breakpoints & Design Systems",
      flowDirection: "Translates user requirements into fluid, accessible digital interfaces",
      nextLayerTrigger: "Provides structured DOM & interaction models to Component Logic",
      theme: {
        accentText: "text-fuchsia-400",
        badge: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40 shadow-sm shadow-fuchsia-500/20",
        activeBorder: "border-fuchsia-400",
        activeBg: "bg-fuchsia-950/50",
        cardBorder: "border-l-2 border-fuchsia-500/80",
        iconBg: "bg-fuchsia-500/15 text-fuchsia-400 border border-fuchsia-500/30",
        dot: "bg-fuchsia-500 border-fuchsia-300 shadow-lg shadow-fuchsia-500/70",
        dotLight: "bg-fuchsia-400"
      },
      capabilities: [
        engineeringCapabilities.find((c) => c.id === 'responsive-design') || engineeringCapabilities[1],
        engineeringCapabilities.find((c) => c.id === 'uiux-engineering') || engineeringCapabilities[4],
      ]
    },
    {
      layerId: "layer-02",
      layerNumber: "LAYER 02",
      layerTitle: "Component & Runtime Architecture",
      layerRole: "React Component Hierarchy, State Encapsulation & 60fps Optimization",
      flowDirection: "Encapsulates reactive state and orchestrates Virtual DOM updates",
      nextLayerTrigger: "Dispatches normalized data payloads to Backend Services",
      theme: {
        accentText: "text-cyan-400",
        badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
        activeBorder: "border-cyan-400",
        activeBg: "bg-cyan-950/40",
        cardBorder: "border-l-2 border-cyan-500/60",
        iconBg: "bg-cyan-500/10 text-cyan-400",
        dot: "bg-cyan-500 border-cyan-300 shadow-cyan-500/50",
        dotLight: "bg-cyan-400"
      },
      capabilities: [
        engineeringCapabilities.find((c) => c.id === 'frontend-arch') || engineeringCapabilities[0],
        engineeringCapabilities.find((c) => c.id === 'performance') || engineeringCapabilities[3],
      ]
    },
    {
      layerId: "layer-03",
      layerNumber: "LAYER 03",
      layerTitle: "Backend Integration & Reliability",
      layerRole: "Cloud Persistence, Asynchronous APIs & Version Control Discipline",
      flowDirection: "Guarantees data integrity, authentication state, and resilient deployments",
      nextLayerTrigger: "Completes the closed-loop system lifecycle with persistent storage",
      theme: {
        accentText: "text-indigo-400",
        badge: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
        activeBorder: "border-indigo-400",
        activeBg: "bg-indigo-950/40",
        cardBorder: "border-l-2 border-indigo-500/60",
        iconBg: "bg-indigo-500/10 text-indigo-400",
        dot: "bg-indigo-500 border-indigo-300 shadow-indigo-500/50",
        dotLight: "bg-indigo-400"
      },
      capabilities: [
        engineeringCapabilities.find((c) => c.id === 'api-backend') || engineeringCapabilities[2],
        engineeringCapabilities.find((c) => c.id === 'problem-solving') || engineeringCapabilities[5],
      ]
    }
  ];

  const currentLayer = systemLayers[selectedLayerIndex] || systemLayers[0];

  return (
    <section id="architecture" className="py-24 relative border-t border-white/[0.04] bg-[#070b14]/50 overflow-hidden font-sans">
      
      {/* Subtle Background Atmosphere */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[350px] bg-indigo-500/[0.03] blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              04. System Thinking
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Engineering Architecture &amp; System Flow
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
              How technical decisions connect into an end-to-end engineering system — from design token translation to cloud synchronization and code reliability.
            </p>
          </div>

          {/* System Mode Indicator */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>3-Tier Architecture Lifecycle</span>
          </div>
        </motion.div>

        {/* Connected Interactive Systems Visualization (No Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Vertical Systems Flow Spine (4 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-4"
          >
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest block mb-2">
              System Lifecycle Stream
            </span>

            {/* Continuous Vertical Flow Nodes */}
            <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-[2px] before:bg-white/10">
              {systemLayers.map((layer, idx) => {
                const isSelected = selectedLayerIndex === idx;
                return (
                  <div key={layer.layerId} className="relative group">
                    
                    {/* Glowing Node Dot */}
                    <span className={`absolute -left-[29px] top-3.5 w-3.5 h-3.5 rounded-full border-2 transition-all ${
                      isSelected
                        ? `${layer.theme.dot} scale-110 shadow-md`
                        : 'bg-slate-900 border-slate-600 group-hover:border-slate-400'
                    }`} />

                    {/* Step Selector Button */}
                    <button
                      onClick={() => setSelectedLayerIndex(idx)}
                      className={`w-full text-left p-4 rounded-lg transition-all outline-none ${
                        isSelected
                          ? `${layer.theme.activeBg} border-l-2 ${layer.theme.activeBorder} text-white pl-4`
                          : 'hover:bg-white/[0.02] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] font-mono tracking-wider font-semibold ${layer.theme.accentText}`}>
                          {layer.layerNumber}
                        </span>
                        {isSelected && (
                          <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                            ● Active Tier
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-slate-100 group-hover:text-white transition-colors">
                        {layer.layerTitle}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {layer.layerRole}
                      </p>
                    </button>

                    {/* Directional Connector between steps */}
                    {idx < systemLayers.length - 1 && (
                      <div className="absolute -bottom-4 left-[-24px] text-slate-500 text-[10px] font-bold">
                        ↓
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Systems Metric Note */}
            <div className="pt-6 border-t border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <GitBranch className="w-3.5 h-3.5 text-indigo-400" />
                <span>Cause-and-Effect Alignment</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Design system tokens directly dictate component structure, preventing layout recalculation down to database transactions.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Layer Inspector & Deep-Dive System Stream (8 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLayer.layerId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="space-y-8"
              >
                
                {/* Active Layer Header Bar */}
                <div className="pb-4 border-b border-white/10 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold border ${currentLayer.theme.badge}`}>
                      {currentLayer.layerNumber}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {currentLayer.layerTitle}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-medium">
                    {currentLayer.layerRole}
                  </p>
                </div>

                {/* Direct Capability Deconstructions (Open Flow Stream) */}
                <div className="space-y-5">
                  {currentLayer.capabilities.map((cap) => {
                    const CapIcon = iconMap[cap.icon] || Layers;
                    return (
                      <div
                        key={cap.id}
                        className={`p-6 rounded-xl bg-slate-900/40 ${currentLayer.theme.cardBorder} hover:bg-slate-900/70 transition-all space-y-3`}
                      >
                        {/* Title & Icon */}
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 ${currentLayer.theme.iconBg}`}>
                            <CapIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-base font-bold text-white">
                              {cap.title}
                            </h4>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-11">
                          {cap.description}
                        </p>

                        {/* Architectural Points Matrix */}
                        <div className="pt-2 pl-11 flex flex-wrap gap-2 text-xs">
                          {cap.points.map((pt, pIdx) => (
                            <span
                              key={pIdx}
                              className="px-2.5 py-1 rounded bg-slate-950/70 text-slate-300 border border-white/5 flex items-center gap-1.5 font-mono text-[11px]"
                            >
                              <span className={`w-1 h-1 rounded-full ${currentLayer.theme.dotLight}`}></span>
                              {pt}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Live Cause-and-Effect Flow Link */}
                <div className="p-4 rounded-lg bg-slate-950/60 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className={`font-mono text-[11px] font-bold ${currentLayer.theme.accentText}`}>SYSTEM FLOW:</span>
                    <span className="text-slate-300">{currentLayer.flowDirection}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300 text-[11px] font-mono flex-shrink-0">
                    <span>{currentLayer.nextLayerTrigger}</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Architectural Quality Banner */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-400 font-semibold block">
                  Quality Standard:
                </span>
                <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                  Every project is constructed with mobile-first responsiveness, zero horizontal overflow, semantic HTML accessibility, and clean component isolation for long-term maintainability.
                </p>
              </div>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href="#projects"
                className="whitespace-nowrap px-4 py-2 rounded-[6px] bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold transition-colors"
              >
                Explore Projects →
              </motion.a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
