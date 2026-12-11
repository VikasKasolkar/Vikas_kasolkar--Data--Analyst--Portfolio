import React from 'react';
import { Brain, LineChart, Cpu, Award, Target, CheckCircle2, ShieldCheck, Zap, Database, BarChart3, Sparkles, GraduationCap, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const strengths = [
    { title: 'Analytical Thinking', icon: <Brain className="w-5 h-5 text-red-400" />, desc: 'Deconstructing complex datasets to discover key trends and opportunities.' },
    { title: 'Problem Solving', icon: <Target className="w-5 h-5 text-rose-400" />, desc: 'Translating vague business questions into structured quantitative analyses.' },
    { title: 'Dashboard Design', icon: <BarChart3 className="w-5 h-5 text-red-400" />, desc: 'Designing recruiter-grade executive views with intuitive user experience.' },
    { title: 'Business Intelligence', icon: <Zap className="w-5 h-5 text-amber-400" />, desc: 'Bridging engineering logic with high-impact strategic business goals.' },
    { title: 'Data Cleaning', icon: <Database className="w-5 h-5 text-rose-400" />, desc: 'Wrangling, ETL, and handling missing data using SQL & Pandas.' },
    { title: 'KPI Development', icon: <LineChart className="w-5 h-5 text-red-400" />, desc: 'Defining meaningful metrics that drive measurable performance metrics.' },
    { title: 'Report Automation', icon: <Cpu className="w-5 h-5 text-rose-400" />, desc: 'Automating repetitive data tasks to save time and prevent manual error.' },
    { title: 'Data Storytelling', icon: <Sparkles className="w-5 h-5 text-red-400" />, desc: 'Presenting data compellingly to non-technical stakeholders and executives.' },
  ];

  const educationTimeline = [
    {
      period: '2022 – 2026',
      title: 'B.Tech in Computer Engineering',
      institution: 'Government College of Engineering, Yavatmal',
      detail: 'CGPA: 7.18 / 10 — Strong academic foundation in Database Systems (MySQL/SQLite3), Algorithms, and Data Structures.',
      badge: 'Education',
    },
    {
      period: '2024 – 2026',
      title: 'Data Analytics & BI Specialization',
      institution: 'Self-Directed Projects & Certified Training',
      detail: 'Built 3 end-to-end dashboard projects (OLA Ride Analytics, Product Sales Region, Customer Shopping Behavior) with 10+ DAX measures and KPIs.',
      badge: 'Hands-on Analytics',
    },
    {
      period: '2026 – Present',
      title: 'Entry-Level Data Analyst / Power BI Developer',
      institution: 'Pune, Maharashtra, India',
      detail: 'Ready to contribute immediately to Business Intelligence and Analytics teams with SQL, Python, Advanced Excel, and Power BI.',
      badge: 'Career Objective',
    },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-14 sm:py-16 md:py-20 relative">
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
            <span>About Vikas Kasolkar</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Poppins']">
            Engineering Precision Meets{' '}
            <span className="text-gradient">Data Analytics</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Empowering organizations with data-backed decision-making and executive dashboards.
          </p>
        </motion.div>

        {/* Top Summary Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-stretch">
          
          {/* Engineering Background Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 glass-card p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl group-hover:bg-red-600/20 transition-all pointer-events-none" />
            
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-red-600/20 border border-red-500/35 flex items-center justify-center text-red-400 shadow-[0_0_15px_rgba(220,38,38,0.2)] flex-shrink-0">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-['Poppins']">Computer Engineering Graduate</h3>
                  <span className="text-xs text-red-400 font-medium">Analytical Thinking | Data-Driven Problem Solving</span>
                </div>
              </div>

              <p className="text-zinc-300 text-base leading-relaxed mb-4">
                I am a <strong className="text-white">Computer Engineering graduate</strong> with a strong foundation in programming, database management, and analytical problem-solving. I am passionate about <strong className="text-red-400">Data Analytics and Business Intelligence</strong>, with a keen interest in transforming raw data into meaningful insights.
              </p>

              <p className="text-zinc-300 text-base leading-relaxed mb-6">
                I have hands-on knowledge of <strong className="text-white">Python, SQL, Microsoft Excel, and Power BI</strong>. I enjoy working on data cleaning, exploratory data analysis, writing SQL queries, creating interactive dashboards, and identifying patterns that support better decision-making.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-red-500/15">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="text-xs font-semibold text-zinc-200">ETL &amp; Data Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="text-xs font-semibold text-zinc-200">DAX &amp; Data Models</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="text-xs font-semibold text-zinc-200">SQL Queries</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats Highlights Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35 }}
              className="flex-1 glass-card glass-card-hover p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-red-700 to-red-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] flex-shrink-0">
                🎓
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-semibold text-zinc-400 uppercase tracking-wider">Education</h4>
                <p className="text-sm sm:text-base font-bold text-white mt-0.5">B.Tech Computer Engineering (2026)</p>
                <p className="text-xs text-red-400">GCOEY • CGPA: 7.18 / 10</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ delay: 0.06, duration: 0.35 }}
              className="flex-1 glass-card glass-card-hover p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-rose-600 to-red-700 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] flex-shrink-0">
                💡
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-semibold text-zinc-400 uppercase tracking-wider">Specialization</h4>
                <p className="text-sm sm:text-base font-bold text-white mt-0.5">Power BI &amp; Business Intelligence</p>
                <p className="text-xs text-red-400">Interactive Dashboards &amp; KPI Tracking</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ delay: 0.12, duration: 0.35 }}
              className="flex-1 glass-card glass-card-hover p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-red-800 to-rose-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] flex-shrink-0">
                🚀
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-semibold text-zinc-400 uppercase tracking-wider">Career Objective</h4>
                <p className="text-sm sm:text-base font-bold text-white mt-0.5">Data Analyst / BI Developer</p>
                <p className="text-xs text-rose-300 font-semibold">Ready to contribute immediately</p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Modern Animated Education & Analytics Timeline */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Poppins']">
              Education &amp; <span className="text-red-400">Analytics Journey</span>
            </h3>
            <p className="text-zinc-400 text-sm mt-1">
              Academic foundation and data analytics progression.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 space-y-5 sm:space-y-6 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-red-500 before:via-red-700/60 before:to-transparent">
            {educationTimeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
                className="relative glass-card glass-card-hover p-4 sm:p-6"
              >
                {/* Glowing Timeline Node */}
                <span className="absolute -left-[21px] sm:-left-[27px] top-6 sm:top-7 w-4 h-4 rounded-full bg-[#050507] border-2 border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.85)]" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/25">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-300 bg-zinc-900 px-3 py-1 rounded-full border border-red-500/20">
                    <GraduationCap className="w-3.5 h-3.5 text-red-400" />
                    {item.badge}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white font-['Poppins']">{item.title}</h4>
                <p className="text-xs font-semibold text-red-400 mt-0.5 mb-2">{item.institution}</p>
                <p className="text-sm text-zinc-300 leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Strengths Section Header */}
        <div className="text-center mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-['Poppins']">
            Core Analytical <span className="text-red-400">Strengths &amp; Skills</span>
          </h3>
          <p className="text-zinc-400 text-sm mt-1">
            Proven competencies that enable fast, accurate data-driven business impact.
          </p>
        </div>

        {/* 8 Highlight Strengths Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {strengths.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ delay: index * 0.03, duration: 0.35 }}
              className="glass-card glass-card-hover p-5 flex flex-col gap-3 group"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-zinc-950/90 border border-red-500/20 group-hover:border-red-500/50 transition-colors">
                  {item.icon}
                </div>
                <CheckCircle2 className="w-4 h-4 text-red-500/40 group-hover:text-red-400 transition-colors" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white font-['Poppins'] group-hover:text-red-300 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
