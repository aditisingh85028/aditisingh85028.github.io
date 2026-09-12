import React from 'react';
import { 
  ArrowRight, 
  Download, 
  MapPin, 
  Sparkles, 
  ExternalLink,
  Layers,
  Database,
  Shield,
  Zap,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 sm:pt-32 pb-14 md:pb-20 overflow-hidden">
      {/* Background ambient lighting confined to overflow-hidden */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="glow-spotlight w-[450px] h-[450px] -top-24 left-1/4 bg-indigo-600/15"></div>
        <div className="glow-spotlight w-[400px] h-[400px] top-1/2 right-0 bg-cyan-600/15"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-medium text-slate-200 mb-6 backdrop-blur-md shadow-lg shadow-emerald-500/10 hover:border-emerald-500/50 transition-colors">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 absolute"></span>
          <span className="pl-1 text-emerald-300 font-semibold">{profileData.availability}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Bio and CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-400 tracking-wider uppercase">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {profileData.location}
                </span>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {profileData.college}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-300">
                  {profileData.name}
                </span>
              </h1>

              <p className="text-lg sm:text-2xl font-semibold text-slate-300">
                {profileData.title} &bull; <span className="text-slate-400 font-normal text-base sm:text-xl">Class of 2027</span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              {profileData.headline}
            </p>

            {/* Core Domain Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                Production MERN Stack
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                Relational MongoDB Schemas
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                HMAC & JWT Security
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Micro-Optimized Web Vitals
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5"
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-slate-900/90 border border-slate-700/80 hover:border-slate-500 hover:bg-slate-800/90 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Resume (PDF)</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-950/60 transition-all"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Contact Me</span>
              </a>
            </div>

          </div>

          {/* Right Column: Clean Executive Profile Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl glass-panel border border-slate-700/70 shadow-2xl p-6 sm:p-7 space-y-5 bg-dark-900/90">
              
              {/* Profile Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-[1px] shadow-lg shadow-indigo-600/20 flex-shrink-0">
                    <div className="w-full h-full bg-[#090d16] rounded-[11px] flex items-center justify-center">
                      <span className="font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300 text-lg">
                        AS
                      </span>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">{profileData.name}</h2>
                    <p className="text-xs font-mono text-cyan-400">Full Stack Engineer (MERN)</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-[10px] font-mono text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Available</span>
                </div>
              </div>

              {/* Core Pillars */}
              <div className="space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Specialized Engineering Areas
                </div>
                
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                    <span>Full-Stack Media & Commerce Platforms</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Designed OTT Stream and Nexus E-Commerce with 57+ REST endpoints and multi-tier role authorization.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                    <span>Granular MongoDB Schemas & In-Memory Cache</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Compound indexing, TTL indexes, and node-cache integration achieving sub-85ms search latency.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>Fintech Integrations & Payment Hardening</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Razorpay & Stripe terminal checkouts backed by server-side HMAC-SHA256 signature verification.
                  </p>
                </div>
              </div>

              {/* Quick Links Footer */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-indigo-400 hover:bg-slate-700 transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors"
                    aria-label="Email Address"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:underline"
                >
                  <span>Full Resume (PDF)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Live Metrics Ribbon */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {profileData.stats.map((stat) => (
            <div 
              key={stat.label} 
              className="p-3.5 sm:p-4 rounded-xl glass-panel border border-slate-800/80 hover:border-indigo-500/30 transition-all hover:-translate-y-0.5"
            >
              <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-slate-400 mt-1 line-clamp-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
