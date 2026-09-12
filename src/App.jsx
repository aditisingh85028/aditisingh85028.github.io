import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import SkillsMatrix from './components/SkillsMatrix';
import ScreenshotGallery from './components/ScreenshotGallery';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import TerminalDrawer from './components/TerminalDrawer';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    items: [],
    index: 0
  });

  const handleOpenLightbox = (items, index) => {
    setLightboxState({
      isOpen: true,
      items: items || [],
      index: index || 0
    });
  };

  return (
    <div className="relative min-h-screen bg-[#090d16] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-300">
      
      {/* Background Subtle Grid Pattern */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />

      {/* Ambient Gradient Orbs */}
      <div className="glow-spotlight w-[600px] h-[600px] -top-40 left-1/4 bg-indigo-700/10 pointer-events-none" />
      <div className="glow-spotlight w-[500px] h-[500px] top-1/3 -right-40 bg-cyan-600/10 pointer-events-none" />
      <div className="glow-spotlight w-[550px] h-[550px] bottom-1/4 -left-40 bg-purple-700/10 pointer-events-none" />

      {/* Main Content Layout */}
      <div className="relative z-10 flex flex-col">
        {/* Sticky Glassmorphic Navbar */}
        <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

        {/* Hero Section */}
        <main>
          <Hero onOpenTerminal={() => setTerminalOpen(true)} />

          {/* Featured Projects Deep Dive */}
          <FeaturedProjects 
            onOpenProject={(proj) => setSelectedProject(proj)}
            onOpenLightbox={handleOpenLightbox}
          />

          {/* Technical Skills Matrix */}
          <SkillsMatrix />

          {/* Responsive Screenshot Gallery & Lightbox */}
          <ScreenshotGallery 
            lightboxState={lightboxState}
            setLightboxState={setLightboxState}
          />

          {/* Experience, Education & Contests */}
          <ExperienceTimeline />

          {/* Contact Section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Interactive Project Deep-Dive Architecture Drawer/Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        onOpenLightbox={handleOpenLightbox}
      />

      {/* Interactive Developer CLI Terminal */}
      <TerminalDrawer
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

    </div>
  );
}
