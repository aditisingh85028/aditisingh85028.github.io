import React, { useState, useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  Layers, 
  Database, 
  Cpu, 
  Image as ImageIcon, 
  CheckCircle2, 
  Search,
  Code2,
  Maximize2
} from 'lucide-react';
import { ImageWithFallback } from './ScreenshotGallery';

export default function ProjectModal({ project, isOpen, onClose, onOpenLightbox }) {
  const [activeTab, setActiveTab] = useState('architecture');
  const [apiSearch, setApiSearch] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const filteredEndpoints = project.endpoints?.filter(ep => 
    ep.path.toLowerCase().includes(apiSearch.toLowerCase()) ||
    ep.desc.toLowerCase().includes(apiSearch.toLowerCase()) ||
    ep.method.toLowerCase().includes(apiSearch.toLowerCase())
  ) || [];

  const getMethodBadgeClass = (method) => {
    switch (method) {
      case 'GET': return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/80';
      case 'POST': return 'bg-indigo-950/80 text-indigo-300 border-indigo-800/80';
      case 'PUT': return 'bg-amber-950/80 text-amber-300 border-amber-800/80';
      case 'DELETE': return 'bg-rose-950/80 text-rose-300 border-rose-800/80';
      default: return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Window */}
      <div className="relative w-full max-w-5xl my-auto rounded-2xl glass-panel bg-dark-900/98 border border-slate-700/80 shadow-2xl flex flex-col max-h-[92vh] z-10 overflow-hidden">
        
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex-shrink-0">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h3 className="text-lg sm:text-2xl font-bold text-white truncate">{project.title}</h3>
                <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-cyan-300 font-mono whitespace-nowrap">
                  {project.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5 line-clamp-1">{project.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 ml-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title="GitHub Repository"
            >
              <Github className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700/80 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center overflow-x-auto no-scrollbar px-4 sm:px-6 border-b border-slate-800 bg-slate-950/60 gap-2 sm:gap-4 text-xs sm:text-sm font-medium">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`py-3 px-1.5 sm:px-2 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 sm:gap-2 ${
              activeTab === 'architecture'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Architecture & Highlights</span>
          </button>

          <button
            onClick={() => setActiveTab('api')}
            className={`py-3 px-1.5 sm:px-2 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 sm:gap-2 ${
              activeTab === 'api'
                ? 'border-cyan-500 text-cyan-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>REST APIs ({project.endpoints?.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('schemas')}
            className={`py-3 px-1.5 sm:px-2 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 sm:gap-2 ${
              activeTab === 'schemas'
                ? 'border-emerald-500 text-emerald-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Schemas ({project.schemas?.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`py-3 px-1.5 sm:px-2 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 sm:gap-2 ${
              activeTab === 'gallery'
                ? 'border-purple-500 text-purple-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Screenshots ({project.gallery?.length})</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1 text-slate-300">
          
          {/* TAB 1: ARCHITECTURE & HIGHLIGHTS */}
          {activeTab === 'architecture' && (
            <div className="space-y-5 sm:space-y-6">
              
              {/* Architecture Overview */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <h4 className="text-xs sm:text-sm font-semibold text-indigo-300 uppercase tracking-wider font-mono mb-2">
                  System Architecture Overview
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.architectureOverview}
                </p>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                {project.metrics.map(m => (
                  <div key={m.label} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/90">
                    <div className="text-lg sm:text-2xl font-bold font-mono text-cyan-400">{m.value}</div>
                    <div className="text-[11px] sm:text-xs font-semibold text-slate-300 mt-0.5">{m.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{m.detail}</div>
                  </div>
                ))}
              </div>

              {/* Tech Stack Badges */}
              <div>
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Integrated Technologies & Libraries
                </h4>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.techStack.map(tech => (
                    <span 
                      key={tech}
                      className="px-2.5 py-1 text-[11px] sm:text-xs font-mono rounded-md bg-slate-800/80 border border-slate-700/80 text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Engineering Highlights List */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                  Core Engineering & Implementation Highlights
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {project.keyHighlights.map((hl, i) => (
                    <div 
                      key={i} 
                      className="p-3.5 sm:p-4 rounded-xl bg-slate-900/40 border border-slate-800/90 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                        <span className="font-semibold text-slate-100 text-xs sm:text-sm">{hl.title}</span>
                        <span className="px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-mono bg-indigo-950/70 border border-indigo-800 text-indigo-300">
                          {hl.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {hl.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: REST API ENDPOINTS */}
          {activeTab === 'api' && (
            <div className="space-y-4">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 font-mono">
                  Showing {filteredEndpoints.length} of {project.endpoints?.length} documented endpoints
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={apiSearch}
                    onChange={(e) => setApiSearch(e.target.value)}
                    placeholder="Filter routes..."
                    className="w-full sm:w-48 pl-8 pr-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                {filteredEndpoints.map((ep, idx) => (
                  <div 
                    key={idx}
                    className="p-2.5 sm:p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 hover:border-slate-700/80 transition-colors"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs min-w-0">
                      <span className={`px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-bold border shrink-0 ${getMethodBadgeClass(ep.method)}`}>
                        {ep.method}
                      </span>
                      <span className="text-cyan-300 font-semibold break-all text-xs">{ep.path}</span>
                    </div>
                    <span className="text-xs text-slate-400 sm:text-right">
                      {ep.desc}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 3: DATABASE SCHEMAS */}
          {activeTab === 'schemas' && (
            <div className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                {project.schemas?.map((schema, idx) => (
                  <div 
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <h4 className="font-mono font-bold text-slate-100 text-xs sm:text-base">
                          {schema.name} Model
                        </h4>
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                        Mongoose Collection
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/80 font-mono text-xs text-emerald-300 break-words whitespace-pre-wrap">
                      {schema.fields}
                    </div>

                    {schema.notes && (
                      <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                        <span>{schema.notes}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SCREENSHOT GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400 font-mono">
                Click any screenshot preview to expand in full-screen Lightbox.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {project.gallery?.map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => onOpenLightbox(project.gallery, idx)}
                    className="group relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 cursor-pointer hover:border-indigo-500/50 transition-all shadow-md"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-slate-900">
                      <ImageWithFallback 
                        src={item.url} 
                        alt={item.alt || item.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        projectName={project.title}
                      />
                    </div>
                    <div className="p-2.5 sm:p-3 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-xs text-slate-300 line-clamp-1">{item.caption}</span>
                      <Maximize2 className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors ml-2 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-800/80 bg-slate-900/90 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>Project: <strong className="text-slate-300">{project.id}</strong></span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <button
              onClick={onClose}
              className="px-3 sm:px-4 py-2 rounded-lg text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
