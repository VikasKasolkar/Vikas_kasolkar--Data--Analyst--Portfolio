import React, { useState } from 'react';
import { Code2, BarChart, Database, Wrench, Users, CheckCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface SkillItem {
  name: string;
  level: number;
  highlight?: boolean;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories: SkillCategory[] = [
    {
      id: 'programming',
      title: 'Programming & Querying',
      icon: <Code2 className="w-5 h-5 text-red-400" />,
      skills: [
        { name: 'Python', level: 90, highlight: true },
        { name: 'SQL (PostgreSQL / MySQL)', level: 92, highlight: true },
        { name: 'DAX (Data Analysis Expressions)', level: 88, highlight: true }
      ]
    },
    {
      id: 'visualization',
      title: 'Data Visualization & BI',
      icon: <BarChart className="w-5 h-5 text-rose-400" />,
      skills: [
        { name: 'Power BI', level: 95, highlight: true },
        { name: 'Microsoft Excel (Advanced / Pivot)', level: 92, highlight: true },
        { name: 'Looker Studio', level: 82 }
      ]
    },
    {
      id: 'libraries',
      title: 'Data Libraries & Analytics',
      icon: <Database className="w-5 h-5 text-red-400" />,
      skills: [
        { name: 'Pandas', level: 90, highlight: true },
        { name: 'NumPy', level: 88 },
        { name: 'Matplotlib & Seaborn', level: 85 }
      ]
    },
    {
      id: 'tools',
      title: 'Development Tools & Platforms',
      icon: <Wrench className="w-5 h-5 text-rose-400" />,
      skills: [
        { name: 'Git', level: 85 },
        { name: 'GitHub', level: 88 },
        { name: 'Jupyter Notebook', level: 90 },
        { name: 'VS Code', level: 92 }
      ]
    },
    {
      id: 'softskills',
      title: 'Professional & Soft Skills',
      icon: <Users className="w-5 h-5 text-red-400" />,
      skills: [
        { name: 'Communication', level: 92 },
        { name: 'Critical Thinking', level: 94, highlight: true },
        { name: 'Teamwork', level: 90 },
        { name: 'Presentation & Demoing', level: 88 },
        { name: 'Problem Solving', level: 95, highlight: true }
      ]
    }
  ];

  const filteredCategories = activeTab === 'all'
    ? categories
    : categories.filter(c => c.id === activeTab);

  return (
    <section id="skills" className="scroll-mt-20 py-14 sm:py-16 md:py-20 relative bg-[#07070A]/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Poppins']">
            Skills &amp; <span className="text-gradient">Tools Ecosystem</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base">
            Comprehensive toolkit for end-to-end data transformation, DAX modeling, SQL queries, and interactive reporting.
          </p>
        </motion.div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-2 sm:px-4 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'all'
                ? 'btn-gradient text-white shadow-[0_0_20px_rgba(220,38,38,0.45)]'
                : 'glass-card text-zinc-300 hover:text-white hover:border-red-500/40'
            }`}
          >
            All Skills
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3.5 py-2 sm:px-4 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 sm:gap-2 ${
                activeTab === cat.id
                  ? 'btn-gradient text-white shadow-[0_0_20px_rgba(220,38,38,0.45)]'
                  : 'glass-card text-zinc-300 hover:text-white hover:border-red-500/40'
              }`}
            >
              {cat.icon}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ delay: idx * 0.04, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card glass-card-hover p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-red-500/15">
                  <div className="p-2.5 rounded-xl bg-zinc-950 border border-red-500/25">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white font-['Poppins']">
                    {cat.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-medium">
                        <span className="flex items-center gap-1.5 text-zinc-200 min-w-0">
                          <CheckCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                          <span className="truncate">{skill.name}</span>
                        </span>
                        <span className="text-red-400 font-mono text-xs flex-shrink-0">{skill.level}%</span>
                      </div>
                      
                      {/* Animated Skill Meter Bar */}
                      <div className="w-full h-2 rounded-full bg-zinc-950 p-0.5 border border-red-500/20 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.75, delay: idx * 0.04 + sIdx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${
                            skill.highlight
                              ? 'bg-gradient-to-r from-red-700 via-red-500 to-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.75)]'
                              : 'bg-gradient-to-r from-zinc-600 via-red-600/80 to-red-400/80'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom tag pill */}
              <div className="mt-6 pt-4 border-t border-red-500/15 flex items-center justify-between text-xs text-zinc-400 font-medium">
                <span>Verified Competency</span>
                <span className="text-red-400 font-semibold">{cat.skills.length} Tools</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
