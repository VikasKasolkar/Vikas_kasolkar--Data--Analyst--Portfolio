import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Mail, CheckCircle2, Sparkles, Database, TrendingUp, BarChart, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { InteractivePhotoFrame } from './InteractivePhotoFrame';

interface HeroProps {
  onOpenResume: () => void;
}

const typingRoles = [
  "Power BI Developer",
  "Data Analyst",
  "Business Intelligence Enthusiast",
  "Data Visualization Specialist"
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = typingRoles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === fullText) {
      typingSpeed = 2000;
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % typingRoles.length);
      typingSpeed = 400;
    }

    const timer = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  const stats = [
    { label: 'Data Analytics Projects', value: '3+', icon: <Layers className="w-5 h-5 text-red-400" /> },
    { label: 'Interactive Dashboards', value: '10+', icon: <BarChart className="w-5 h-5 text-rose-400" /> },
    { label: 'Core Tools Stack', value: 'Excel • SQL • Power BI • Python', isText: true, icon: <Database className="w-5 h-5 text-red-400" /> },
    { label: 'Job Availability', value: 'Open to Opportunities', isText: true, icon: <TrendingUp className="w-5 h-5 text-rose-400" /> }
  ];

  return (
    <section id="hero" className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden flex items-center">
      {/* Background ambient crimson lighting accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] lg:w-[560px] lg:h-[560px] bg-red-600/15 rounded-full blur-[120px] sm:blur-[150px] pointer-events-none animate-glow" />
      <div className="absolute top-1/3 right-4 sm:right-10 w-[220px] h-[220px] sm:w-[360px] sm:h-[360px] bg-red-900/20 rounded-full blur-[110px] sm:blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          
          {/* Left Column Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-semibold mb-5 shadow-[0_0_20px_rgba(220,38,38,0.18)]"
            >
              <Sparkles className="w-4 h-4 text-red-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Available for Data Analyst & BI Roles</span>
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#EF4444] animate-ping"></span>
            </motion.div>

            {/* Animated Name & Introduction */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.18, duration: 0.5 }}
              className="mb-2"
            >
              <span className="text-sm sm:text-base text-zinc-400 font-medium tracking-wide">
                Hi, I&apos;m{' '}
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-gradient font-['Poppins'] tracking-tight">
                Vikas Kasolkar
              </span>
            </motion.div>

            {/* Dynamic Typing Title */}
            <div className="text-zinc-400 text-sm sm:text-base md:text-lg font-mono font-medium mb-4 min-h-[2rem] sm:min-h-[2.25rem] flex flex-wrap items-center">
              <span>I am a&nbsp;</span>
              <span className="text-red-400 font-semibold border-b-2 border-red-500 pb-0.5 typing-cursor font-sans drop-shadow-[0_0_10px_rgba(239,68,68,0.45)]">
                {currentText}
              </span>
            </div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-4 sm:mb-5 font-['Poppins']"
            >
              Turning Raw Data into{' '}
              <span className="text-gradient-primary drop-shadow-[0_0_24px_rgba(220,38,38,0.35)]">
                Actionable Business Insights
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.55 }}
              className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-normal"
            >
              Aspiring Data Analyst specializing in <strong className="text-red-400 font-semibold">Power BI, SQL, Excel, Python, Data Visualization, Business Intelligence</strong>, and <strong className="text-red-400 font-semibold">Dashboard Development</strong>. Passionate about solving real-world business problems using data-driven insights.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-8 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-semibold text-white btn-gradient group transition-all"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-zinc-100 bg-zinc-900/90 hover:bg-zinc-800 border border-red-500/30 hover:border-red-500/60 hover:shadow-[0_0_22px_rgba(220,38,38,0.28)] transition-all hover:scale-105 active:scale-95"
              >
                <Download className="w-4 h-4 text-red-400" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-400/60 transition-all hover:shadow-[0_0_20px_rgba(220,38,38,0.25)]"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Animated Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 w-full">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.08, duration: 0.45 }}
                  whileHover={{ y: -3 }}
                  className="glass-card glass-card-hover p-3.5 sm:p-4 flex items-center gap-3 sm:gap-3.5 min-w-0"
                >
                  <div className="p-2.5 rounded-xl bg-zinc-950/90 border border-red-500/25 flex-shrink-0 shadow-[0_0_12px_rgba(220,38,38,0.15)]">
                    {stat.icon}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                      <span className="text-white font-bold text-sm sm:text-base font-['Poppins'] leading-snug">
                        {stat.value}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-400 font-medium">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Profile Image Showcase with 3D Parallax, Floating & Red Neon Glow */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative mt-2 lg:mt-0">
            <InteractivePhotoFrame
              showParticles={true}
              floatAnimation={true}
              floatDistance={10}
              floatDuration={5.2}
              tiltStrength={11}
              parallaxStrength={14}
              glowIntensity="high"
              revealDelay={0.2}
              className="w-64 h-64 sm:w-88 sm:h-88 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px] group"
              frameClassName="p-2.5 sm:p-3"
            >
              <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-zinc-950 flex items-center justify-center">
                <img
                  src="/images/profile.png"
                  alt="Vikas Kasolkar - Data Analyst"
                  className="w-full h-full object-cover object-top rounded-[20px] filter brightness-105 contrast-105 transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      parent.innerHTML += `
                        <div class="w-full h-full flex flex-col items-center justify-center bg-zinc-950 rounded-[20px] text-center p-6 border border-red-500/25">
                          <div class="w-24 h-24 rounded-full bg-gradient-to-tr from-red-700 to-red-500 flex items-center justify-center text-3xl font-extrabold text-white mb-4 shadow-[0_0_25px_rgba(220,38,38,0.6)]">VK</div>
                          <h3 class="text-xl font-bold text-white">Vikas Kasolkar</h3>
                          <p class="text-xs text-red-400 mt-1">Data Analyst & Power BI Specialist</p>
                        </div>
                      `;
                    }
                  }}
                />
                {/* Subtle red rim vignette */}
                <div className="absolute inset-0 rounded-[20px] bg-gradient-to-t from-red-950/35 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Layered 3D Depth Floating Metric Badge 1 */}
              <motion.div
                style={{ transform: 'translateZ(36px)' }}
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute top-3 left-3 sm:top-6 sm:left-6 z-30 glass-card p-2 sm:p-3 rounded-xl sm:rounded-2xl border border-red-500/45 shadow-[0_0_24px_rgba(220,38,38,0.35)] flex items-center gap-2 sm:gap-3 backdrop-blur-md"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-red-600/25 border border-red-500/30 flex items-center justify-center text-red-300 text-sm sm:text-base">
                  📊
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-zinc-400 font-medium leading-tight">Power BI</div>
                  <div className="text-[11px] sm:text-xs font-bold text-white leading-tight">DAX & Modeling</div>
                </div>
              </motion.div>

              {/* Layered 3D Depth Floating Metric Badge 2 */}
              <motion.div
                style={{ transform: 'translateZ(36px)' }}
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
                className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 z-30 glass-card p-2 sm:p-3 rounded-xl sm:rounded-2xl border border-red-500/45 shadow-[0_0_24px_rgba(220,38,38,0.35)] flex items-center gap-2 sm:gap-3 backdrop-blur-md"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-red-600/25 border border-red-500/30 flex items-center justify-center text-red-300 text-sm sm:text-base">
                  ⚡
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-zinc-400 font-medium leading-tight">SQL & Python</div>
                  <div className="text-[11px] sm:text-xs font-bold text-white leading-tight">Data Insights</div>
                </div>
              </motion.div>
            </InteractivePhotoFrame>
          </div>

        </div>
      </div>
    </section>
  );
};
