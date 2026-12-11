import React from 'react';
import { BarChart2, FileText, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-red-500/20 bg-[#040406] pt-10 sm:pt-12 pb-[calc(2rem+env(safe-area-inset-bottom))] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-red-500/15">
          
          {/* Left Brand Identity */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-red-900 p-[1px] flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                <div className="w-full h-full bg-[#07070A] rounded-[11px] flex items-center justify-center">
                  <BarChart2 className="w-4 h-4 text-red-500" />
                </div>
              </div>
              <span className="text-xl font-bold text-white font-['Poppins']">Vikas Kasolkar</span>
            </div>
            <p className="text-xs text-red-400 font-medium">
              Data Analyst & Power BI Developer
            </p>
            <p className="text-xs text-zinc-400 mt-1 max-w-sm">
              Transforming raw datasets into strategic business insights through SQL, Power BI, Excel, and Python.
            </p>
          </div>

          {/* Quick Links / Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/vikaskasolkar"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-zinc-950 border border-red-500/20 text-zinc-300 hover:text-white hover:border-red-500/60 hover:shadow-[0_0_16px_rgba(220,38,38,0.3)] transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>

            <a
              href="https://www.linkedin.com/in/vikas-kasolkar-ab8a002b6"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-zinc-950 border border-red-500/20 text-zinc-300 hover:text-white hover:border-red-500/60 hover:shadow-[0_0_16px_rgba(220,38,38,0.3)] transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>

            <button
              onClick={onOpenResume}
              className="p-3 rounded-xl bg-zinc-950 border border-red-500/20 text-zinc-300 hover:text-white hover:border-red-500/60 hover:shadow-[0_0_16px_rgba(220,38,38,0.3)] transition-all flex items-center gap-1.5 text-xs font-semibold"
              title="Download Resume"
            >
              <FileText className="w-4 h-4 text-red-400" />
              <span>Resume</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>Copyright © 2026 Vikas Kasolkar. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-zinc-400">Recruiter-Focused Portfolio</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 text-zinc-300 hover:text-white border border-red-500/20 hover:border-red-500/50 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-red-400" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
