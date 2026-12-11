import React from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_URL = '/resume.pdf';
const RESUME_FILENAME = 'Data_Analyst -Vikas kasolkar(final).pdf';

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const handleDownload = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#EF4444', '#DC2626', '#F87171', '#FFFFFF']
    });

    const link = document.createElement('a');
    link.href = RESUME_URL;
    link.download = RESUME_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-4xl glass-card border border-red-500/35 shadow-[0_0_50px_rgba(220,38,38,0.28)] rounded-2xl sm:rounded-3xl overflow-hidden my-2 sm:my-4 h-[90dvh] sm:h-[88vh] flex flex-col bg-[#07070A]"
          >
            
            {/* Top Header */}
            <div className="p-4 sm:p-6 border-b border-red-500/20 flex items-center justify-between gap-3 bg-[#09090D]/95 sticky top-0 z-20">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/35 flex items-center justify-center text-red-400 flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Poppins'] truncate">
                    Vikas Kasolkar - Resume
                  </h3>
                  <p className="text-xs text-red-400 font-medium truncate">
                    {RESUME_FILENAME}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-red-500/25 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-red-400" />
                  <span>Open PDF</span>
                </a>

                <button
                  onClick={handleDownload}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white btn-gradient"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>

                <button
                  onClick={onClose}
                  aria-label="Close Resume Modal"
                  className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 border border-red-500/25 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="flex-1 bg-zinc-950 relative overflow-hidden">
              <iframe
                src={`${RESUME_URL}#view=FitH`}
                title="Vikas Kasolkar Resume"
                className="w-full h-full border-0"
              />
            </div>

            {/* Modal Bottom CTA */}
            <div className="p-4 sm:px-6 sm:py-4 border-t border-red-500/20 bg-[#09090D]/95 flex flex-wrap gap-3 justify-between items-center">
              <span className="text-xs text-zinc-400">
                Official Resume of Vikas Kasolkar
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:hidden flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900 border border-red-500/25"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-red-400" />
                  <span>Open</span>
                </a>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white btn-gradient"
                >
                  <Download className="w-4 h-4" />
                  <span>Save Resume</span>
                </button>
              </div>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
