import React, { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Sparkles,
  ShoppingBag,
  Tv
} from 'lucide-react';
import { projectsData } from '../data/projectsData';

// Reusable Image component with glassmorphic fallback
export function ImageWithFallback({ src, alt, className = '', projectName = 'Project' }) {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  if (error || !src) {
    return (
      <div className={`relative flex flex-col items-center justify-center p-4 sm:p-6 text-center rounded-xl bg-gradient-to-br from-slate-900/90 via-indigo-950/40 to-slate-900/90 border border-slate-700/60 backdrop-blur-md overflow-hidden ${className}`}>
        <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 mb-2 relative z-10">
          <ImageIcon className="w-6 h-6 sm:w-8 sm:h-8" />
        </div>
        <div className="text-[11px] sm:text-xs font-semibold text-slate-200 relative z-10 line-clamp-1">
          {alt || `${projectName} Preview`}
        </div>
        <div className="text-[10px] font-mono text-cyan-400/80 mt-0.5 relative z-10 flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>Interactive Preview Placeholder</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 bg-slate-900/80 animate-pulse flex items-center justify-center">
          <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
        loading="lazy"
      />
    </div>
  );
}

export default function ScreenshotGallery({ lightboxState, setLightboxState }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'nexus' | 'ott'
  const [zoomLevel, setZoomLevel] = useState(1);

  // Flatten all project screenshots with tags
  const allScreenshots = [
    ...projectsData[0].gallery.map(item => ({ ...item, projectId: 'ott-stream', projectTitle: 'OTT Stream' })),
    ...projectsData[1].gallery.map(item => ({ ...item, projectId: 'nexus-ecommerce', projectTitle: 'Nexus E-Commerce' }))
  ];

  const filteredScreenshots = allScreenshots.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'nexus') return item.projectId === 'nexus-ecommerce';
    if (filter === 'ott') return item.projectId === 'ott-stream';
    return true;
  });

  // Lightbox keyboard handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxState.isOpen) return;
      if (e.key === 'Escape') {
        setLightboxState({ isOpen: false, items: [], index: 0 });
        setZoomLevel(1);
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState]);

  const handleOpenLightbox = (index) => {
    setLightboxState({
      isOpen: true,
      items: filteredScreenshots,
      index
    });
    setZoomLevel(1);
  };

  const handleNext = () => {
    setLightboxState(prev => ({
      ...prev,
      index: (prev.index + 1) % prev.items.length
    }));
    setZoomLevel(1);
  };

  const handlePrev = () => {
    setLightboxState(prev => ({
      ...prev,
      index: (prev.index - 1 + prev.items.length) % prev.items.length
    }));
    setZoomLevel(1);
  };

  const currentItem = lightboxState.items[lightboxState.index] || {};

  return (
    <section id="gallery" className="py-16 sm:py-24 md:py-28 relative overflow-hidden w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-purple-950/40 border border-purple-800/60 text-purple-400">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Visual Gallery & Lightbox</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Production Screenshots & UI Breakdown
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl">
              High-resolution snapshots from real deployed environments showcasing responsive catalogs, video streaming engines, real-time analytics, and Stripe/Razorpay terminals.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-xl bg-slate-900/80 border border-slate-800 self-start md:self-auto backdrop-blur-md overflow-x-auto max-w-full">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                filter === 'all'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({allScreenshots.length})
            </button>
            <button
              onClick={() => setFilter('ott')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                filter === 'ott'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              <span>OTT Stream</span>
            </button>
            <button
              onClick={() => setFilter('nexus')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                filter === 'nexus'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Nexus E-Commerce</span>
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredScreenshots.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleOpenLightbox(idx)}
              className="group relative rounded-xl overflow-hidden glass-panel border border-slate-800/90 hover:border-indigo-500/50 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <ImageWithFallback
                  src={item.url}
                  alt={item.alt || item.caption}
                  projectName={item.projectTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="p-2.5 sm:p-3 rounded-full bg-slate-900/90 border border-slate-700 text-cyan-400 shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
                    <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>

                {/* Project Badge */}
                <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-cyan-300">
                    {item.projectTitle}
                  </span>
                </div>
              </div>

              {/* Caption */}
              <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between bg-slate-900/60 border-t border-slate-800/80">
                <p className="text-xs text-slate-300 leading-snug line-clamp-2">
                  {item.caption}
                </p>
                <div className="mt-2 pt-2 border-t border-slate-800/50 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-slate-500">
                  <span>Click to view</span>
                  <span className="text-indigo-400 group-hover:translate-x-0.5 transition-transform">Preview &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 overflow-hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/95 backdrop-blur-xl transition-opacity"
            onClick={() => {
              setLightboxState({ isOpen: false, items: [], index: 0 });
              setZoomLevel(1);
            }}
          />

          {/* Lightbox Container */}
          <div className="relative w-full max-w-6xl max-h-[96vh] flex flex-col z-10 rounded-2xl glass-panel bg-dark-900/98 border border-slate-700/80 shadow-2xl overflow-hidden">
            
            {/* Top Bar */}
            <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-[11px] sm:text-xs font-mono font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-indigo-950/70 border border-indigo-800 text-indigo-300">
                  {currentItem.projectTitle}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-slate-400">
                  {lightboxState.index + 1} of {lightboxState.items.length}
                </span>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => setZoomLevel(prev => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))}
                  className="p-1.5 sm:p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                  title="Toggle Zoom (1x, 1.5x, 2x)"
                >
                  {zoomLevel > 1 ? <ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" /> : <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                </button>
                <button
                  onClick={() => {
                    setLightboxState({ isOpen: false, items: [], index: 0 });
                    setZoomLevel(1);
                  }}
                  className="p-1.5 sm:p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                  aria-label="Close Lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Image Stage */}
            <div className="relative flex-1 flex items-center justify-center p-2 sm:p-4 min-h-[260px] max-h-[68vh] bg-slate-950/80 overflow-auto">
              <div 
                className="transition-transform duration-200 max-w-full max-h-full flex items-center justify-center"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={currentItem.url}
                  alt={currentItem.alt || currentItem.caption}
                  className="max-h-[64vh] max-w-full object-contain rounded-lg shadow-2xl border border-slate-800"
                />
              </div>

              {/* Prev / Next Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-xl backdrop-blur-md transition-transform hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-xl backdrop-blur-md transition-transform hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Bottom Caption Bar */}
            <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <p className="text-xs sm:text-sm text-slate-200 font-medium">
                {currentItem.caption}
              </p>
              <div className="text-[10px] sm:text-xs font-mono text-slate-400 hidden sm:block">
                Press <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">Esc</kbd> to close &bull; Use <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">&larr;</kbd> <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">&rarr;</kbd>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
