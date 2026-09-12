import React from 'react';
import { 
  Layers, 
  ExternalLink, 
  Github, 
  ArrowRight, 
  Code2, 
  CheckCircle, 
  Maximize2
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import { ImageWithFallback } from './ScreenshotGallery';

export default function FeaturedProjects({ onOpenProject, onOpenLightbox }) {
  return (
    <section id="projects" className="py-16 sm:py-24 md:py-28 relative overflow-hidden w-full max-w-full">
      {/* Ambient glow strictly confined */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="glow-spotlight w-[400px] h-[400px] top-1/2 left-0 bg-indigo-600/10"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-indigo-950/50 border border-indigo-800/60 text-indigo-400">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Production-Grade Full-Stack Platforms
          </h2>
          <p className="text-slate-400 text-xs sm:text-base leading-relaxed">
            Engineered with the MERN stack featuring granular relational schema design, hardened REST APIs, payment gateways, and sub-second query performance.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-24">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div 
                key={project.id}
                className="rounded-2xl sm:rounded-3xl glass-panel border border-slate-800/90 overflow-hidden shadow-2xl hover:border-slate-700/80 transition-all duration-300 bg-dark-900/80 w-full max-w-full"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  
                  {/* Visual Preview (7 cols on desktop) */}
                  <div className={`lg:col-span-7 p-4 sm:p-6 md:p-8 flex flex-col justify-between bg-slate-950/60 border-b lg:border-b-0 ${
                    isEven ? 'lg:border-r border-slate-800/80' : 'lg:order-2 lg:border-l border-slate-800/80'
                  }`}>
                    
                    {/* Top image window wrapper */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                        <span className="text-[11px] sm:text-xs font-mono px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-300">
                          {project.category}
                        </span>
                        <button
                          onClick={() => onOpenLightbox(project.gallery, 0)}
                          className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-slate-400 hover:text-white px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Gallery ({project.gallery.length})</span>
                        </button>
                      </div>

                      {/* Main Featured Screenshot */}
                      <div 
                        onClick={() => onOpenProject(project)}
                        className="group relative rounded-xl sm:rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 cursor-pointer shadow-xl hover:border-indigo-500/50 transition-all"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <ImageWithFallback
                            src={project.heroImage}
                            alt={`${project.title} Interface Preview`}
                            projectName={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 sm:p-5">
                          <span className="inline-flex items-center gap-2 text-xs font-mono font-medium text-cyan-300 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-700">
                            <span>Open Architecture Deep-Dive</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Screenshot thumbnail bar */}
                    <div className="grid grid-cols-4 gap-2 sm:gap-2.5 mt-3 sm:mt-4">
                      {project.gallery.slice(0, 4).map((shot, sIdx) => (
                        <div 
                          key={sIdx}
                          onClick={() => onOpenLightbox(project.gallery, sIdx)}
                          className="aspect-[16/10] rounded-lg overflow-hidden border border-slate-800/90 hover:border-indigo-500 cursor-pointer transition-all bg-slate-900"
                          title={shot.caption}
                        >
                          <ImageWithFallback
                            src={shot.url}
                            alt={shot.alt || shot.caption}
                            projectName={project.title}
                            className="w-full h-full object-cover hover:scale-110 transition-transform"
                          />
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Details & Metrics (5 cols on desktop) */}
                  <div className={`lg:col-span-5 p-4 sm:p-6 md:p-8 flex flex-col justify-between ${
                    isEven ? '' : 'lg:order-1'
                  }`}>
                    
                    <div className="space-y-4 sm:space-y-6">
                      
                      {/* Title & Tagline */}
                      <div>
                        <div className="text-[11px] sm:text-xs font-mono text-indigo-400 mb-1">
                          Featured Case Study 0{index + 1}
                        </div>
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Live Metric Badges */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                        {project.metrics.map((metric) => (
                          <div 
                            key={metric.label}
                            className="p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800/90"
                          >
                            <div className="text-base sm:text-lg lg:text-xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">
                              {metric.value}
                            </div>
                            <div className="text-[10px] sm:text-[11px] font-semibold text-slate-300 mt-0.5">
                              {metric.label}
                            </div>
                            <div className="text-[9px] sm:text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                              {metric.detail}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Engineering Highlights */}
                      <div className="space-y-2">
                        <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          Architecture Highlights
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {project.keyHighlights.slice(0, 3).map((hl, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2">
                              <CheckCircle className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" />
                              <span className="leading-snug">
                                <strong className="text-slate-100">{hl.title}:</strong> {hl.description.split('.')[0]}.
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Chips */}
                      <div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span 
                              key={tech}
                              className="px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-mono rounded bg-slate-800/80 border border-slate-700/80 text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Card Action Buttons */}
                    <div className="pt-5 sm:pt-6 border-t border-slate-800 flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <button
                        onClick={() => onOpenProject(project)}
                        className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 transition-all shadow-md shadow-indigo-600/20"
                      >
                        <Code2 className="w-4 h-4" />
                        <span>Deep-Dive Architecture</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
