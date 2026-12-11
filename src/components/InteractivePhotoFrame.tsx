import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

interface InteractivePhotoFrameProps {
  children: React.ReactNode;
  className?: string;
  frameClassName?: string;
  floatAnimation?: boolean;
  floatDistance?: number;
  floatDuration?: number;
  tiltStrength?: number;
  parallaxStrength?: number;
  showParticles?: boolean;
  glowIntensity?: 'high' | 'medium';
  revealDelay?: number;
}

const PHOTO_PARTICLES = [
  { id: 1, top: '8%', left: '10%', size: 6, duration: 4.2, delay: 0 },
  { id: 2, top: '18%', right: '8%', size: 5, duration: 5.1, delay: 0.6 },
  { id: 3, top: '52%', left: '-3%', size: 7, duration: 4.8, delay: 1.1 },
  { id: 4, bottom: '20%', right: '-2%', size: 6, duration: 5.4, delay: 0.4 },
  { id: 5, bottom: '8%', left: '18%', size: 4, duration: 4.5, delay: 1.4 },
  { id: 6, top: '72%', right: '14%', size: 5, duration: 5.8, delay: 0.9 },
];

export const InteractivePhotoFrame: React.FC<InteractivePhotoFrameProps> = ({
  children,
  className = '',
  frameClassName = '',
  floatAnimation = true,
  floatDistance = 8,
  floatDuration = 5,
  tiltStrength = 10,
  parallaxStrength = 14,
  showParticles = false,
  glowIntensity = 'high',
  revealDelay = 0.1,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setIsFinePointer(media.matches);
    const listener = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 160, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [tiltStrength, -tiltStrength]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-tiltStrength, tiltStrength]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-parallaxStrength, parallaxStrength]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-parallaxStrength, parallaxStrength]);
  const auraX = useTransform(parallaxX, (v) => -v * 0.65);
  const auraY = useTransform(parallaxY, (v) => -v * 0.65);
  const glowX = useTransform(smoothX, [-0.5, 0.5], ['25%', '75%']);
  const glowY = useTransform(smoothY, [-0.5, 0.5], ['25%', '75%']);
  const sheenBackground = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(248, 113, 113, 0.22) 0%, rgba(220, 38, 38, 0.08) 40%, transparent 75%)`
  );

  const enableInteractive3D = !prefersReducedMotion && isFinePointer;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableInteractive3D || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: revealDelay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className={`relative ${className}`}
    >
      {/* Floating Animation Wrapper */}
      <motion.div
        animate={
          floatAnimation && !prefersReducedMotion
            ? { y: [-floatDistance / 2, floatDistance / 2, -floatDistance / 2] }
            : { y: 0 }
        }
        transition={
          floatAnimation && !prefersReducedMotion
            ? { repeat: Infinity, duration: floatDuration, ease: 'easeInOut' }
            : undefined
        }
        className="relative w-full h-full"
      >
        {/* Subtle Floating Red Particles around the Photo */}
        {showParticles && !prefersReducedMotion && (
          <div aria-hidden="true" className="absolute -inset-3 sm:-inset-6 pointer-events-none z-20">
            {PHOTO_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                style={{
                  top: p.top,
                  bottom: p.bottom,
                  left: p.left,
                  right: p.right,
                  width: p.size,
                  height: p.size,
                }}
                animate={{
                  y: [-8, 8, -8],
                  x: [-4, 4, -4],
                  opacity: [0.35, 0.95, 0.35],
                  scale: [0.9, 1.25, 0.9],
                }}
                transition={{
                  repeat: Infinity,
                  duration: p.duration,
                  delay: p.delay,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-red-500 shadow-[0_0_14px_rgba(239,68,68,0.95)]"
              />
            ))}
          </div>
        )}

        {/* Outer Red Neon Aura Layer (Parallax Depth Back) */}
        <motion.div
          aria-hidden="true"
          style={enableInteractive3D ? { x: auraX, y: auraY } : undefined}
          className={`absolute -inset-2 rounded-[32px] bg-gradient-to-r from-red-700 via-red-500 to-rose-500 transition-opacity duration-500 pointer-events-none ${
            glowIntensity === 'high'
              ? isHovered
                ? 'opacity-85 blur-2xl'
                : 'opacity-50 blur-2xl'
              : isHovered
              ? 'opacity-65 blur-xl'
              : 'opacity-30 blur-xl'
          }`}
        />

        {/* 3D Tilt & Depth Card Container */}
        <motion.div
          style={
            enableInteractive3D
              ? {
                  rotateX,
                  rotateY,
                  x: parallaxX,
                  y: parallaxY,
                  transformStyle: 'preserve-3d',
                }
              : undefined
          }
          className={`relative w-full h-full rounded-[26px] border border-red-500/45 bg-[#07070A] shadow-[0_18px_50px_-12px_rgba(220,38,38,0.45),0_0_25px_rgba(239,68,68,0.22)] transition-shadow duration-300 ${
            isHovered ? 'border-red-400/80 shadow-[0_24px_65px_-10px_rgba(239,68,68,0.6),0_0_38px_rgba(239,68,68,0.35)]' : ''
          } ${frameClassName}`}
        >
          {/* Dynamic Red Neon Light Sheen following cursor */}
          {enableInteractive3D && (
            <motion.div
              aria-hidden="true"
              style={{
                background: sheenBackground,
                opacity: isHovered ? 1 : 0.35,
              }}
              className="absolute inset-0 rounded-[26px] pointer-events-none z-20 transition-opacity duration-300"
            />
          )}

          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
