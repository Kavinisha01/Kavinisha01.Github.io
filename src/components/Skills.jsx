import React, { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import { 
  Layout, Server, Database, Wrench, Cpu, Search, Sparkles, 
  Layers, Terminal, Zap, Activity, ArrowRight, Code2, ShieldCheck, Box
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap = {
  Layout: Layout,
  Server: Server,
  Database: Database,
  Wrench: Wrench,
  Cpu: Cpu,
};

// Distinct luminous tech themes per category (Strictly NO green)
const categoryThemes = {
  "Frontend": {
    accent: "text-cyan-400",
    border: "border-cyan-500/40",
    glowBorder: "group-hover:border-cyan-400/80 group-hover:shadow-cyan-500/20",
    badge: "bg-cyan-950/60 text-cyan-300 border-cyan-500/30",
    activeTab: "bg-cyan-950/50 text-cyan-300 border-cyan-400 shadow-sm shadow-cyan-500/20",
    pipelineActive: "bg-cyan-950/70 text-cyan-300 border-cyan-400/40",
    arrow: "text-cyan-400",
    dot: "bg-cyan-400 shadow-cyan-400/50"
  },
  "Backend & Cloud": {
    accent: "text-indigo-400",
    border: "border-indigo-500/40",
    glowBorder: "group-hover:border-indigo-400/80 group-hover:shadow-indigo-500/20",
    badge: "bg-indigo-950/60 text-indigo-300 border-indigo-500/30",
    activeTab: "bg-indigo-950/50 text-indigo-300 border-indigo-400 shadow-sm shadow-indigo-500/20",
    pipelineActive: "bg-indigo-950/70 text-indigo-300 border-indigo-400/40",
    arrow: "text-indigo-400",
    dot: "bg-indigo-400 shadow-indigo-400/50"
  },
  "Databases": {
    accent: "text-sky-400",
    border: "border-sky-500/40",
    glowBorder: "group-hover:border-sky-400/80 group-hover:shadow-sky-500/20",
    badge: "bg-sky-950/60 text-sky-300 border-sky-500/30",
    activeTab: "bg-sky-950/50 text-sky-300 border-sky-400 shadow-sm shadow-sky-500/20",
    pipelineActive: "bg-sky-950/70 text-sky-300 border-sky-400/40",
    arrow: "text-sky-400",
    dot: "bg-sky-400 shadow-sky-400/50"
  },
  "Tools & DevOps": {
    accent: "text-fuchsia-400",
    border: "border-fuchsia-500/40",
    glowBorder: "group-hover:border-fuchsia-400/80 group-hover:shadow-fuchsia-500/20",
    badge: "bg-fuchsia-950/60 text-fuchsia-300 border-fuchsia-500/30",
    activeTab: "bg-fuchsia-950/50 text-fuchsia-300 border-fuchsia-400 shadow-sm shadow-fuchsia-500/20",
    pipelineActive: "bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-400/40",
    arrow: "text-fuchsia-400",
    dot: "bg-fuchsia-400 shadow-fuchsia-400/50"
  },
  "Engineering": {
    accent: "text-amber-400",
    border: "border-amber-500/40",
    glowBorder: "group-hover:border-amber-400/80 group-hover:shadow-amber-500/20",
    badge: "bg-amber-950/60 text-amber-300 border-amber-500/30",
    activeTab: "bg-amber-950/50 text-amber-300 border-amber-400 shadow-sm shadow-amber-500/20",
    pipelineActive: "bg-amber-950/70 text-amber-300 border-amber-400/40",
    arrow: "text-amber-400",
    dot: "bg-amber-400 shadow-amber-400/50"
  }
};

export default function Skills() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedSkillId, setInspectedSkillId] = useState(null);

  const isSearching = searchQuery.trim().length > 0;
  const currentCategory = skillsData[activeCategoryIndex] || skillsData[0];
  const activeTheme = categoryThemes[currentCategory.category] || categoryThemes["Frontend"];

  // Aggregate or filter capabilities
  const displayedSkills = isSearching
    ? skillsData.flatMap((cat) =>
        cat.skills.filter(
          (s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.pipeline.toLowerCase().includes(searchQuery.toLowerCase())
        ).map((s) => ({ ...s, categoryName: cat.category }))
      )
    : currentCategory.skills.map((s) => ({ ...s, categoryName: currentCategory.category }));

  // Currently focused skill for the live telemetry HUD
  const activeInspectedSkill = displayedSkills.find((s) => s.id === inspectedSkillId) || displayedSkills[0];

  return (
    <section id="skills" className="py-24 relative border-t border-white/[0.04] bg-[#070b14]/70 overflow-hidden font-sans">
      
      {/* Dynamic Background Mesh Atmosphere */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-indigo-500/[0.03] blur-[180px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-cyan-500/[0.025] blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header with Monospace Telemetry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-indigo-400">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>02_CAPABILITY_MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Technical Stack &amp; Workflow Architecture
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Interactive capability nodes mapping component state flow, asynchronous event processing, and build toolchains.
            </p>
          </div>

          {/* Integrated Search & Filter Terminal */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter capability, engine, or pipeline..."
              className="w-full bg-slate-900/90 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/60 transition-colors shadow-inner"
            />
            {isSearching && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-indigo-400 font-mono">
                {displayedSkills.length} nodes
              </span>
            )}
          </div>
        </motion.div>

        {/* Spatial Domain Selector Bar */}
        {!isSearching && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {skillsData.map((cat, idx) => {
              const isActive = activeCategoryIndex === idx;
              const theme = categoryThemes[cat.category] || categoryThemes["Frontend"];
              const CatIcon = iconMap[cat.icon] || Layers;

              return (
                <button
                  key={cat.category}
                  onClick={() => {
                    setActiveCategoryIndex(idx);
                    setInspectedSkillId(null);
                  }}
                  className={`p-3.5 rounded-xl text-left transition-all duration-200 border relative group overflow-hidden outline-none ${
                    isActive
                      ? `${theme.activeTab} border-1 shadow-sm ${theme.glowBorder}`
                      : 'backdrop-blur-xl bg-slate-900/40 border-white/10 hover:border-white/20 hover:bg-slate-900/70 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isActive ? 'bg-white/10 text-white' : 'bg-slate-800/80 text-slate-400 group-hover:text-slate-200'
                    }`}>
                      <CatIcon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-mono text-[10px] text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-slate-300'}`}>
                    {cat.category}
                  </h3>
                  <p className="text-[10px] font-mono text-slate-500 mt-0.5">
                    {cat.skills.length} Capabilities
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Main Interactive Circuit Matrix (Creative Node Modules) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="wait">
            {displayedSkills.map((skill, idx) => {
              const theme = categoryThemes[skill.categoryName] || categoryThemes["Frontend"];
              const isSelected = inspectedSkillId === skill.id;

              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  onMouseEnter={() => setInspectedSkillId(skill.id)}
                  onClick={() => setInspectedSkillId(skill.id)}
                  className={`p-6 rounded-2xl backdrop-blur-2xl bg-slate-900/40 border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] transition-all duration-300 flex flex-col justify-between space-y-5 cursor-pointer group ${
                    isSelected ? `border-2 ${theme.border} bg-slate-900/70 shadow-lg` : theme.glowBorder
                  }`}
                >
                  
                  {/* Top Bar: Circuit Pin Number & Monospace Role */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${theme.dot}`}></span>
                      <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                        NODE_0{idx + 1}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isSearching && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400">
                          {skill.categoryName}
                        </span>
                      )}
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium border ${theme.badge}`}>
                        {skill.role}
                      </span>
                    </div>
                  </div>

                  {/* Node Title & Description */}
                  <div className="space-y-2">
                    <h3 className={`text-lg font-bold text-white transition-colors ${theme.accent}`}>
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>

                  {/* Connected Live Execution Pipeline Ribbon */}
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-amber-400" /> Pipeline Flow
                      </span>
                      <span className="text-slate-400">Live Stage Path</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                      {skill.pipeline.split('→').map((stage, sIdx, arr) => (
                        <React.Fragment key={sIdx}>
                          <span className={`px-2.5 py-1 rounded-lg border transition-all duration-200 ${
                            isSelected
                              ? theme.pipelineActive
                              : 'bg-slate-950/70 text-slate-300 border-white/5 group-hover:border-white/15'
                          }`}>
                            {stage.trim()}
                          </span>
                          {sIdx < arr.length - 1 && (
                            <span className={`font-bold ${theme.arrow}`}>→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Bottom: Connected Real-World Projects */}
                  {skill.projects && (
                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500 font-mono text-[10px]">Applied Projects:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {skill.projects.map((proj, pIdx) => (
                          <span
                            key={pIdx}
                            className="px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-white/5 font-medium text-[10px]"
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Live Architecture Blueprint Telemetry HUD */}
        {activeInspectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl backdrop-blur-2xl bg-slate-950/80 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-mono"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">ACTIVE TELEMETRY:</span>
                  <span className="text-white font-bold">{activeInspectedSkill.name}</span>
                  <span className="text-indigo-400">[{activeInspectedSkill.role}]</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Pipeline: {activeInspectedSkill.pipeline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-400 flex-shrink-0">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>100% Component Decoupling Verified</span>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
