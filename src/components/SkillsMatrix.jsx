import React, { useState } from 'react';
import { 
  Code, 
  Layers, 
  Server, 
  Database, 
  ShieldCheck, 
  Sparkles, 
  Search, 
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
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter groups
  const filteredGroups = skillsData.domainGroups
    .filter(group => activeTab === 'all' || group.id === activeTab)
    .map(group => {
      if (!searchQuery.trim()) return group;
      const matchingSkills = group.skills.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.desc.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...group, skills: matchingSkills };
    })
    .filter(group => group.skills.length > 0);

  return (
    <section id="skills" className="py-16 sm:py-24 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-cyan-950/50 border border-cyan-800/60 text-cyan-400">
            <Zap className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Full-Stack Technical Skills
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm sm:leading-relaxed max-w-2xl mx-auto">
            Organized across core engineering domains: high-performance frontend interfaces, robust backend APIs, relational MongoDB architectures, and hardened security.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 mb-8 sm:mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center overflow-x-auto no-scrollbar p-1 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md gap-1 max-w-full">
            {skillsData.categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeTab === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword..."
              className="w-full pl-9 pr-4 py-1.5 sm:py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

        </div>

        {/* Domain Categorized Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredGroups.map((group) => {
            const GroupIcon = iconMap[group.icon] || Code;
            const isExploring = group.id === 'exploring';

            return (
              <div
                key={group.id}
                className="p-5 sm:p-6 rounded-2xl glass-panel border border-slate-800/90 hover:border-slate-700/90 transition-all flex flex-col justify-between space-y-4 bg-dark-900/80"
              >
                <div>
                  {/* Group Header */}
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80 mb-4">
                    <div className={`p-2 rounded-xl border ${
                      isExploring 
                        ? 'bg-purple-950/50 border-purple-800/60 text-purple-400' 
                        : 'bg-indigo-950/50 border-indigo-800/60 text-indigo-400'
                    }`}>
                      <GroupIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {group.title}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400">
                        {group.skills.length} core competencies
                      </span>
                    </div>
                  </div>

                  {/* Skills Badges List */}
                  <div className="space-y-2.5">
                    {group.skills.map((skill) => {
                      const SkillIcon = iconMap[skill.icon] || Code;
                      return (
                        <div
                          key={skill.name}
                          className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/40 transition-colors flex items-start gap-2.5 group"
                        >
                          <SkillIcon className="w-4 h-4 text-cyan-400/80 group-hover:text-cyan-300 mt-0.5 flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                              {skill.name}
                            </div>
                            <div className="text-[11px] text-slate-400 leading-snug mt-0.5">
                              {skill.desc}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Core Architecture Principles */}
        <div className="mt-12 sm:mt-16 p-5 sm:p-7 rounded-2xl glass-panel border border-slate-800/90 bg-dark-900/90">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base sm:text-lg font-bold text-white">
              System Engineering & Architectural Principles
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {skillsData.engineeringPrinciples.map((principle, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1"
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
