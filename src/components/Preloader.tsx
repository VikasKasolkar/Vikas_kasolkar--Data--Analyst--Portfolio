import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart2 } from 'lucide-react';

export const Preloader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 850);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[200] bg-[#050507] flex flex-col items-center justify-center px-4"
        >
          {/* Ambient Crimson Aura */}
          <div className="absolute w-72 h-72 rounded-full bg-red-600/20 blur-[110px] pointer-events-none" />

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-900 p-[1.5px] shadow-[0_0_35px_rgba(220,38,38,0.55)]">
              <div className="w-full h-full bg-[#07070A] rounded-[14px] flex items-center justify-center">
                <BarChart2 className="w-8 h-8 text-red-500 animate-pulse" />
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm font-bold tracking-[0.25em] text-white uppercase font-['Poppins']">
                Vikas Kasolkar
              </p>
              <p className="text-[11px] tracking-[0.2em] text-red-400/90 uppercase mt-1 font-mono">
                Data Analytics Portfolio
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-48 h-1 rounded-full bg-zinc-900 border border-red-500/20 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-gradient-to-r from-red-700 via-red-500 to-rose-400 shadow-[0_0_12px_rgba(239,68,68,0.8)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

