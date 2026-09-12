import React, { useState } from 'react';
import { 
  Code, 
  Layers, 
  Server, 
  Database, 
  ShieldCheck, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  Coffee, 
  Cpu, 
  Globe, 
  Palette, 
  Feather, 
  Smartphone, 
  Zap, 
  Repeat, 
  Network, 
  Send, 
  Boxes, 
  ShieldAlert, 
  Minimize2, 
  Binary, 
  Filter, 
  TrendingUp, 
  GitFork, 
  Key, 
  Lock, 
  Shield, 
  GitBranch, 
  CheckCircle, 
  Terminal, 
  Bot
} from 'lucide-react';
import { skillsData } from '../data/skillsData';

// Dynamic icon mapper
const iconMap = {
  Code,
  Layers,
  Server,
  Database,
  ShieldCheck,
  Sparkles,
  Coffee,
  Cpu,
  Globe,
  Palette,
  Feather,
  Smartphone,
  Zap,
  Repeat,
  Network,
  Send,
  Boxes,
  ShieldAlert,
  Minimize2,
  Binary,
  Filter,
  TrendingUp,
  GitFork,
  Key,
  Lock,
  Shield,
  GitBranch,
  CheckCircle,
  Terminal,
  Bot
};

export default function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSkills = skillsData.skills.filter(skill => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const matchesSearch = 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.highlight.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.level.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-cyan-950/50 border border-cyan-800/60 text-cyan-400">
            <Zap className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Full-Stack Skills Matrix
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Proficiencies organized by architectural domain, from low-level algorithms and relational schema design to client-side performance engineering.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center overflow-x-auto max-w-full p-1.5 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md gap-1">
            {skillsData.categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills, topics, or tools..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => {
            const IconComponent = iconMap[skill.icon] || Code;
            const isExploring = skill.category === 'exploring';

            return (
              <div
                key={skill.name}
                className="group p-4 rounded-2xl glass-panel-interactive flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2 rounded-xl border ${
                      isExploring 
                        ? 'bg-purple-950/50 border-purple-800/60 text-purple-400' 
                        : 'bg-indigo-950/50 border-indigo-800/60 text-indigo-400 group-hover:text-cyan-400'
                    } transition-colors`}>
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${
                      isExploring
                        ? 'bg-purple-950/60 text-purple-300 border-purple-800'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}>
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>

                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {skill.highlight}
                  </p>
                </div>

                {/* Proficiency Meter */}
                <div className="mt-4 pt-3 border-t border-slate-800/60">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>Proficiency</span>
                    <span className="text-cyan-400">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isExploring 
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                          : 'bg-gradient-to-r from-indigo-500 to-cyan-400'
                      }`}
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Core Architecture Principles Ribbon */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800/90 bg-dark-900/90">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">
              System Engineering & Architectural Principles
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {skillsData.engineeringPrinciples.map((principle, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5"
              >
                <div className="font-mono text-xs font-bold text-cyan-300">
                  {principle.title}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
