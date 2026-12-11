import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { BackToTop } from './components/BackToTop';
import { Preloader } from './components/Preloader';
import { ParticlesBackground } from './components/ParticlesBackground';
import { MouseGlow } from './components/MouseGlow';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-zinc-100 font-['Inter',sans-serif] relative overflow-x-clip">
        {/* Cinematic Loading Screen */}
        <Preloader />

        {/* Subtle Dark Cyber Grid + Ambient Crimson Lighting */}
        <div className="fixed inset-0 cyber-grid-bg pointer-events-none z-0 opacity-60" />
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute -top-32 -left-32 w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] lg:-top-40 lg:-left-40 lg:w-[560px] lg:h-[560px] bg-red-600/12 rounded-full blur-[120px] sm:blur-[160px] animate-glow" />
          <div className="absolute top-1/2 -right-32 w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] lg:-right-40 lg:w-[560px] lg:h-[560px] bg-red-900/15 rounded-full blur-[120px] sm:blur-[160px] animate-glow" style={{ animationDelay: '4s' }} />
        </div>

        {/* Floating Red Particles & Mouse-Follow Glow */}
        <ParticlesBackground />
        <MouseGlow />

        <div className="relative z-10">
          {/* Navigation Bar */}
          <Navbar onOpenResume={handleOpenResume} />

          {/* Hero Section */}
          <Hero onOpenResume={handleOpenResume} />

          {/* About & Education Timeline Section */}
          <About />

          {/* Skills Section */}
          <Skills />

          {/* Projects Section */}
          <Projects />

          {/* Certificates Section */}
          <Certificates />

          {/* Contact Section */}
          <Contact />

          {/* Footer Section */}
          <Footer onOpenResume={handleOpenResume} />

          {/* Interactive Resume Modal */}
          <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />

          {/* Back To Top Floating Button */}
          <BackToTop />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
