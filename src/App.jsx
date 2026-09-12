import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import SkillsMatrix from './components/SkillsMatrix';
import ScreenshotGallery, { LightboxModal } from './components/ScreenshotGallery';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    items: [],
    index: 0
  });

  const isModalActive = Boolean(selectedProject) || lightboxState.isOpen;

  // Prevent background website scrolling whenever ANY modal window is open
  useEffect(() => {
    if (isModalActive) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isModalActive]);

  const handleOpenLightbox = (items, index) => {
    setLightboxState({
      isOpen: true,
      items: items || [],
      index: index || 0
    });
  };

  return (
    <div className="relative min-h-screen bg-[#090d16] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-300 overflow-x-hidden w-full max-w-full">
      
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />

      {/* Ambient Gradient Orbs - Strictly Confined to Overflow Hidden */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="glow-spotlight w-[500px] h-[500px] -top-24 left-1/4 bg-indigo-700/10" />
        <div className="glow-spotlight w-[450px] h-[450px] top-1/3 right-0 bg-cyan-600/10" />
        <div className="glow-spotlight w-[450px] h-[450px] bottom-1/4 left-0 bg-purple-700/10" />
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex flex-col w-full max-w-full overflow-x-hidden">
        {/* Sticky Glassmorphic Navbar */}
        <Navbar />

        {/* Hero Section */}
        <main className="w-full max-w-full overflow-x-hidden">
          <Hero />

          {/* Featured Projects Deep Dive */}
          <FeaturedProjects 
            onOpenProject={(proj) => setSelectedProject(proj)}
            onOpenLightbox={handleOpenLightbox}
          />

          {/* Technical Skills Matrix */}
          <SkillsMatrix />

          {/* Responsive Screenshot Gallery Grid */}
          <ScreenshotGallery 
            onOpenLightbox={handleOpenLightbox}
          />

          {/* Experience, Education & Contests */}
          <ExperienceTimeline />

          {/* Contact Section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Interactive Project Deep-Dive Architecture Drawer/Modal (z-50) */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        onOpenLightbox={handleOpenLightbox}
      />

      {/* Fullscreen Screenshot Lightbox Modal (z-[100]) - Rendered at Root Level above ProjectModal */}
      <LightboxModal
        lightboxState={lightboxState}
        setLightboxState={setLightboxState}
      />

    </div>
  );
}
