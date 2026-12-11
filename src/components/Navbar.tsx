import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { Menu, X, FileText, BarChart2, Mail, User, Cpu, FolderKanban, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenResume: () => void;
}

interface IndicatorRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

const SECTIONS = ['hero', 'about', 'skills', 'projects', 'certificates', 'contact'] as const;
const NAV_TRANSITION = { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

function measureIndicator(
  container: HTMLElement | null,
  target: HTMLElement | null
): IndicatorRect | null {
  if (!container || !target || container.clientWidth === 0 || target.offsetWidth === 0) {
    return null;
  }
  return {
    left: target.offsetLeft,
    top: target.offsetTop,
    width: target.offsetWidth,
    height: target.offsetHeight,
  };
}

function isSameRect(a: IndicatorRect | null, b: IndicatorRect | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [desktopIndicator, setDesktopIndicator] = useState<IndicatorRect | null>(null);
  const [mobileIndicator, setMobileIndicator] = useState<IndicatorRect | null>(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const desktopNavRef = useRef<HTMLElement | null>(null);
  const mobileNavRef = useRef<HTMLDivElement | null>(null);
  const desktopLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const mobileLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const isProgrammaticScrollRef = useRef(false);
  const scrollAnimFrameRef = useRef<number>(0);
  const scrollReleaseTimeoutRef = useRef<number>(0);

  const updateDesktopIndicator = useCallback(() => {
    const next =
      activeSection === 'hero'
        ? null
        : measureIndicator(desktopNavRef.current, desktopLinkRefs.current[activeSection] ?? null);
    setDesktopIndicator((prev) => (isSameRect(prev, next) ? prev : next));
  }, [activeSection]);

  const updateMobileIndicator = useCallback(() => {
    const next =
      !mobileMenuOpen || activeSection === 'hero'
        ? null
        : measureIndicator(mobileNavRef.current, mobileLinkRefs.current[activeSection] ?? null);
    setMobileIndicator((prev) => (isSameRect(prev, next) ? prev : next));
  }, [activeSection, mobileMenuOpen]);

  useLayoutEffect(() => {
    updateDesktopIndicator();
  }, [updateDesktopIndicator]);

  useLayoutEffect(() => {
    updateMobileIndicator();
  }, [updateMobileIndicator]);

  useEffect(() => {
    const navEl = desktopNavRef.current;
    if (!navEl) return;

    const observer = new ResizeObserver(() => {
      updateDesktopIndicator();
    });
    observer.observe(navEl);
    window.addEventListener('resize', updateDesktopIndicator);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateDesktopIndicator();
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('resize', updateDesktopIndicator);
    };
  }, [updateDesktopIndicator]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const navEl = mobileNavRef.current;
    if (!navEl) return;

    const observer = new ResizeObserver(() => {
      updateMobileIndicator();
    });
    observer.observe(navEl);
    window.addEventListener('resize', updateMobileIndicator);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateMobileIndicator);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [mobileMenuOpen, updateMobileIndicator]);

  useEffect(() => {
    let tickFrame = 0;

    const updateScrollState = () => {
      tickFrame = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - docEl.clientHeight;
      const scrolledPercent = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(scrolledPercent);

      if (isProgrammaticScrollRef.current) return;

      if (maxScroll > 0 && scrollY >= maxScroll - 4) {
        setActiveSection((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      const probeY = scrollY + 140;
      let current: string = 'hero';

      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + scrollY;
          if (probeY >= top) {
            current = id;
          }
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (!tickFrame) {
        tickFrame = window.requestAnimationFrame(updateScrollState);
      }
    };

    const cancelProgrammaticScroll = () => {
      if (isProgrammaticScrollRef.current) {
        isProgrammaticScrollRef.current = false;
        if (scrollAnimFrameRef.current) {
          window.cancelAnimationFrame(scrollAnimFrameRef.current);
          scrollAnimFrameRef.current = 0;
        }
        if (scrollReleaseTimeoutRef.current) {
          window.clearTimeout(scrollReleaseTimeoutRef.current);
          scrollReleaseTimeoutRef.current = 0;
        }
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', cancelProgrammaticScroll, { passive: true });
    window.addEventListener('touchstart', cancelProgrammaticScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', cancelProgrammaticScroll);
      window.removeEventListener('touchstart', cancelProgrammaticScroll);
      if (tickFrame) window.cancelAnimationFrame(tickFrame);
      if (scrollAnimFrameRef.current) window.cancelAnimationFrame(scrollAnimFrameRef.current);
      if (scrollReleaseTimeoutRef.current) window.clearTimeout(scrollReleaseTimeoutRef.current);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(targetId);

    if (scrollAnimFrameRef.current) {
      window.cancelAnimationFrame(scrollAnimFrameRef.current);
      scrollAnimFrameRef.current = 0;
    }
    if (scrollReleaseTimeoutRef.current) {
      window.clearTimeout(scrollReleaseTimeoutRef.current);
      scrollReleaseTimeoutRef.current = 0;
    }

    const startY = window.scrollY;
    const navbarOffset = targetId === 'hero' ? 0 : 76;
    const docEl = document.documentElement;
    const maxScroll = Math.max(0, docEl.scrollHeight - docEl.clientHeight);
    const rawTargetY = targetEl.getBoundingClientRect().top + startY - navbarOffset;
    const targetY = Math.min(maxScroll, Math.max(0, rawTargetY));
    const distance = targetY - startY;

    if (Math.abs(distance) < 4) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      isProgrammaticScrollRef.current = true;
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      scrollReleaseTimeoutRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 60);
      return;
    }

    isProgrammaticScrollRef.current = true;
    const duration = 420;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out for crisp, fast arrival
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo({ top: startY + distance * eased, behavior: 'instant' as ScrollBehavior });

      if (progress < 1) {
        scrollAnimFrameRef.current = window.requestAnimationFrame(step);
      } else {
        scrollAnimFrameRef.current = 0;
        scrollReleaseTimeoutRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 50);
      }
    };

    scrollAnimFrameRef.current = window.requestAnimationFrame(step);
  };

  const navLinks = [
    { name: 'About', href: '#about', icon: <User className="w-3.5 h-3.5" /> },
    { name: 'Skills', href: '#skills', icon: <Cpu className="w-3.5 h-3.5" /> },
    { name: 'Projects', href: '#projects', icon: <FolderKanban className="w-3.5 h-3.5" /> },
    { name: 'Certificates', href: '#certificates', icon: <Award className="w-3.5 h-3.5" /> },
    { name: 'Contact', href: '#contact', icon: <Mail className="w-3.5 h-3.5" /> },
  ];

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-zinc-900 z-[100]">
        <div
          className="h-full bg-gradient-to-r from-red-800 via-red-500 to-rose-400 shadow-[0_0_12px_rgba(239,68,68,0.8)] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <motion.header
        ref={headerRef}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-[3px] left-0 right-0 z-50 transition-[padding,background-color,box-shadow,border-color] duration-300 ${
          scrolled ? 'glass-nav py-3 sm:py-3.5' : 'bg-transparent py-3.5 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2 sm:gap-2.5 group min-w-0"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-900 p-[1px] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.6)]">
                <div className="w-full h-full bg-[#07070A] rounded-[11px] flex items-center justify-center">
                  <BarChart2 className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 group-hover:rotate-12 transition-transform duration-300" />
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base sm:text-lg font-bold tracking-tight text-white font-['Poppins'] leading-tight flex items-center gap-1.5 truncate">
                  Vikas Kasolkar
                  <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#EF4444] animate-pulse flex-shrink-0"></span>
                </span>
                <span className="text-[11px] sm:text-xs text-red-400/90 font-medium">Data Analyst</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav
              ref={desktopNavRef}
              className="relative hidden md:flex items-center gap-0.5 lg:gap-1.5 glass-card px-2 lg:px-3 py-1.5 rounded-full border border-red-500/20"
            >
              <AnimatePresence>
                {desktopIndicator && (
                  <motion.span
                    key="desktop-active-pill"
                    aria-hidden="true"
                    initial={{
                      opacity: 0,
                      x: desktopIndicator.left,
                      y: desktopIndicator.top,
                      width: desktopIndicator.width,
                      height: desktopIndicator.height,
                    }}
                    animate={{
                      opacity: 1,
                      x: desktopIndicator.left,
                      y: desktopIndicator.top,
                      width: desktopIndicator.width,
                      height: desktopIndicator.height,
                    }}
                    exit={{ opacity: 0 }}
                    transition={NAV_TRANSITION}
                    style={{ left: 0, top: 0 }}
                    className="pointer-events-none absolute rounded-full bg-red-600/25 border border-red-500/50 shadow-[0_0_16px_rgba(220,38,38,0.35)] z-0"
                  />
                )}
              </AnimatePresence>

              {navLinks.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.name}
                    ref={(el) => {
                      desktopLinkRefs.current[sectionId] = el;
                    }}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative z-10 px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium whitespace-nowrap transition-colors duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-1.5 ${
                      isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span
                      className={`transition-colors duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'text-red-400' : 'text-zinc-400'
                      }`}
                    >
                      {link.icon}
                    </span>
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right CTAs */}
            <div className="hidden md:flex items-center gap-2 lg:gap-3 flex-shrink-0">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-2 rounded-xl text-xs font-semibold text-red-300 bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 hover:border-red-400/50 hover:shadow-[0_0_16px_rgba(220,38,38,0.3)] transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden flex-shrink-0">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                className="p-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-900 border border-red-500/25 transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="md:hidden glass-card mx-4 mt-2.5 p-4 rounded-2xl border border-red-500/30 shadow-2xl flex flex-col gap-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
            >
              <div ref={mobileNavRef} className="relative flex flex-col gap-2">
                <AnimatePresence>
                  {mobileIndicator && (
                    <motion.span
                      key="mobile-active-pill"
                      aria-hidden="true"
                      initial={{
                        opacity: 0,
                        x: mobileIndicator.left,
                        y: mobileIndicator.top,
                        width: mobileIndicator.width,
                        height: mobileIndicator.height,
                      }}
                      animate={{
                        opacity: 1,
                        x: mobileIndicator.left,
                        y: mobileIndicator.top,
                        width: mobileIndicator.width,
                        height: mobileIndicator.height,
                      }}
                      exit={{ opacity: 0 }}
                      transition={NAV_TRANSITION}
                      style={{ left: 0, top: 0 }}
                      className="pointer-events-none absolute rounded-xl bg-red-600/20 border border-red-500/40 z-0"
                    />
                  )}
                </AnimatePresence>

                {navLinks.map((link) => {
                  const sectionId = link.href.substring(1);
                  const isActive = activeSection === sectionId;
                  return (
                    <a
                      key={link.name}
                      ref={(el) => {
                        mobileLinkRefs.current[sectionId] = el;
                      }}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`relative z-10 px-4 py-2.5 rounded-xl text-sm font-medium border border-transparent transition-colors duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-2.5 ${
                        isActive
                          ? 'text-white'
                          : 'text-zinc-200 hover:text-white hover:bg-red-600/15 hover:border-red-500/30'
                      }`}
                    >
                      <span
                        className={`transition-colors duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'text-red-400' : 'text-zinc-400'
                        }`}
                      >
                        {link.icon}
                      </span>
                      <span>{link.name}</span>
                    </a>
                  );
                })}
              </div>
              <div className="pt-3 mt-1 border-t border-zinc-800 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-300 bg-red-500/10 border border-red-500/25"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white btn-gradient text-center"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Me</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};
