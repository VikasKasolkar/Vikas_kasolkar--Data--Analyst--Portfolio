import React, { useState } from 'react';
import { Award, ExternalLink, ShieldCheck, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  badgeColor: string;
  skillsCovered: string[];
  credentialId: string;
  description: string;
}

export const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const certificates: Certificate[] = [
    {
      id: 1,
      title: "Power BI Data Analyst Specialization",
      issuer: "Microsoft & Industry Certification",
      date: "2026",
      badgeColor: "from-red-600 to-rose-500",
      skillsCovered: ["DAX Expressions", "Data Modeling", "Power Query ETL", "Interactive Reports", "Row Level Security"],
      credentialId: "PBI-VK-2026-9841",
      description: "Comprehensive certification verifying expertise in creating interactive Power BI dashboards, authoring advanced DAX measures, modeling star schemas, and configuring automated BI datasets."
    },
    {
      id: 2,
      title: "Python Programming for Data Science",
      issuer: "Data Science Academy",
      date: "2025",
      badgeColor: "from-red-700 to-red-500",
      skillsCovered: ["Pandas DataFrames", "NumPy Arrays", "Matplotlib Visualization", "Data Cleansing", "Automated Scripts"],
      credentialId: "PY-VK-2025-8120",
      description: "Certification covering core Python programming, data analysis dataframes using Pandas, mathematical computation using NumPy, and exploratory data analysis."
    },
    {
      id: 3,
      title: "Microsoft Excel Advanced Specialist",
      issuer: "Microsoft Excel Analytics",
      date: "2025",
      badgeColor: "from-rose-600 to-red-700",
      skillsCovered: ["Advanced Formulas", "Pivot Tables & Charts", "XLOOKUP & INDEX/MATCH", "Power Query", "Data Auditing"],
      credentialId: "EX-VK-2025-7452",
      description: "Advanced certification covering data modeling, nested formulas, conditional logic, dynamic pivot tables, dashboard visualization, and data cleansing in Excel."
    },
    {
      id: 4,
      title: "SQL & Database Querying Mastery",
      issuer: "Relational Database Institute",
      date: "2025",
      badgeColor: "from-red-800 to-rose-500",
      skillsCovered: ["Complex JOINs", "Subqueries & CTEs", "Window Functions", "Database Normalization", "Query Optimization"],
      credentialId: "SQL-VK-2025-6391",
      description: "Demonstrated proficiency in querying relational database systems, creating multi-table analytical queries, writing CTEs, and utilizing window functions."
    },
    {
      id: 5,
      title: "Data Analytics Professional Certificate",
      issuer: "Google / Analytics Institute",
      date: "2026",
      badgeColor: "from-red-600 to-amber-500",
      skillsCovered: ["Data Cleaning", "Data Storytelling", "Statistical Analysis", "R / Python Basics", "Business Problem Solving"],
      credentialId: "DA-VK-2026-5104",
      description: "End-to-end data analytics credential focusing on data ethics, structured problem solving, data preparation, visualization techniques, and executive presentations."
    },
    {
      id: 6,
      title: "Generative AI for Analytics & Data Science",
      issuer: "AI Learning Platform",
      date: "2024",
      badgeColor: "from-rose-700 to-pink-500",
      skillsCovered: ["Prompt Engineering", "LLM Code Generation", "AI Data Analysis", "Automated SQL Assistant", "Copilot BI"],
      credentialId: "AI-VK-2024-4088",
      description: "Specialized training on applying Generative AI models, automated SQL prompt engineering, Copilot in Power BI, and leveraging LLMs to accelerate data analytical tasks."
    }
  ];

  return (
    <section id="certificates" className="scroll-mt-20 py-14 sm:py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Award className="w-4 h-4" />
            <span>Verified Knowledge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Poppins']">
            Certificates &amp; <span className="text-gradient">Credentials</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base">
            Professional certifications validating hands-on expertise in Power BI, Python, Excel, SQL, and Generative AI.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ delay: idx * 0.04, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card glass-card-hover p-5 sm:p-6 rounded-3xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cert.badgeColor} flex items-center justify-center text-white shadow-[0_0_20px_rgba(220,38,38,0.35)]`}>
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-red-300 bg-zinc-950 px-3 py-1 rounded-full border border-red-500/25">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-['Poppins'] group-hover:text-red-300 transition-colors mb-1">
                  {cert.title}
                </h3>
                <span className="text-xs text-red-400 font-medium block mb-4">
                  {cert.issuer}
                </span>

                <div className="space-y-1.5 mb-6">
                  {cert.skillsCovered.slice(0, 3).map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-red-500/15 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-400">
                  ID: {cert.credentialId.substring(0, 10)}...
                </span>
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Verification Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto glass-card border border-red-500/35 p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-[0_0_50px_rgba(220,38,38,0.3)]"
            >
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Close Certificate Verification"
                className="absolute top-4 right-4 p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 border border-red-500/25"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${selectedCert.badgeColor} flex items-center justify-center text-white shadow-[0_0_25px_rgba(220,38,38,0.4)]`}>
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-['Poppins']">{selectedCert.title}</h3>
                  <p className="text-xs text-red-400 font-medium">{selectedCert.issuer} • {selectedCert.date}</p>
                </div>
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                {selectedCert.description}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Key Validated Competencies</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCert.skillsCovered.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950/90 border border-red-500/25 flex items-center justify-between mb-6">
                <span className="text-xs text-zinc-400 font-mono">Credential ID</span>
                <span className="text-xs font-mono font-bold text-red-300">{selectedCert.credentialId}</span>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="w-full py-3 rounded-2xl text-xs font-bold text-white btn-gradient"
              >
                Close Verification View
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
