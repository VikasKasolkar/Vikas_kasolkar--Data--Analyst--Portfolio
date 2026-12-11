import React, { useState } from 'react';
import { ExternalLink, BarChart3, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon } from './Icons';
import { InteractivePhotoFrame } from './InteractivePhotoFrame';
import { ProjectModal } from './ProjectModal';
import type { ProjectData } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const projectsData: ProjectData[] = [
    {
      id: 1,
      title: "OLA Data Analysis Dashboard",
      subtitle: "Power BI • DAX • Excel • SQL Analytics",
      description: "Interactive executive dashboard analyzing ride bookings, cancellations, revenue streams, customer ratings, and peak trip trends using advanced DAX modeling and structured Excel/SQL datasets.",
      image: "/images/project1.png",
      features: [
        "Revenue Analysis",
        "Cancellation Analysis",
        "Ride Trends",
        "Customer Ratings",
        "KPIs & DAX Metrics"
      ],
      tools: ["Power BI", "Excel", "DAX", "SQL"],
      kpis: [
        { label: "Total Bookings", value: "100K+", trend: "+12.4% MoM" },
        { label: "Total Revenue", value: "$1.28M", trend: "+8.5%" },
        { label: "Cancellation Rate", value: "6.2%", trend: "-2.1% Improved" },
        { label: "Avg Customer Rating", value: "4.8 / 5", trend: "High CSAT" }
      ],
      liveDemoUrl: "#projects",
      githubUrl: "https://github.com/VikasKasolkar/OLA-Bookings-Data-Analysis-Dashboard-Business-Dashboard-",
      chartType: "ola"
    },
    {
      id: 2,
      title: "Product Sales Region Dashboard",
      subtitle: "Business Intelligence • Executive Sales Report",
      description: "Regional sales performance dashboard providing deep exploratory visibility into profit margins, customer segment behavior, product categories, and territory-level financial growth.",
      image: "/images/project2.png",
      features: [
        "Sales Analysis",
        "Profit Analysis",
        "Regional Performance",
        "Category Analysis",
        "Executive Dashboard"
      ],
      tools: ["Power BI", "Python", "SQL", "Pandas"],
      kpis: [
        { label: "Total Sales", value: "$4.80M", trend: "+15.2% YoY" },
        { label: "Net Profit", value: "$840K", trend: "+11.8%" },
        { label: "Active Customers", value: "24.5K", trend: "+3.4K New" },
        { label: "Profit Margin", value: "17.5%", trend: "Optimal" }
      ],
      liveDemoUrl: "#projects",
      githubUrl: "https://github.com/VikasKasolkar/Sales-Dashboard",
      chartType: "sales"
    },
    {
      id: 3,
      title: "Customer Shopping Behavior Dashboard",
      subtitle: "Customer Segmentation & Behavioral BI",
      description: "Comprehensive business intelligence suite evaluating consumer purchasing habits, basket analysis, repeat buying frequency, product segment affinity, and RFM customer lifetime values.",
      image: "/images/project3.png",
      features: [
        "Customer Insights",
        "Sales Trends",
        "Buying Patterns",
        "Product Analysis",
        "Customer Segmentation"
      ],
      tools: ["Power BI", "Excel", "DAX", "Looker"],
      kpis: [
        { label: "Avg Order Value", value: "$142", trend: "+9.2%" },
        { label: "Retention Rate", value: "68%", trend: "+5.1%" },
        { label: "Repeat Purchase Rate", value: "44%", trend: "Solid Engagement" },
        { label: "CSAT Score", value: "94%", trend: "Top Tier" }
      ],
      liveDemoUrl: "#projects",
      githubUrl: "https://github.com/VikasKasolkar/Customer-Behaviour-Analysis-",
      chartType: "customer"
    }
  ];

  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-16 md:py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-red-600/10 rounded-full blur-[120px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-red-800/15 rounded-full blur-[120px] sm:blur-[150px] pointer-events-none" />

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
            <BarChart3 className="w-4 h-4" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Poppins']">
            Data Analytics &amp; <span className="text-gradient">BI Dashboards</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base">
            Explore interactive, recruiter-grade dashboards built to answer critical business metrics and drive operational growth.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ delay: idx * 0.04, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card glass-card-hover rounded-3xl flex flex-col justify-between group"
            >
              <div>
                {/* 3D Parallax & Neon Thumbnail Frame */}
                <div className="p-3 pb-0">
                  <InteractivePhotoFrame
                    floatAnimation={true}
                    floatDistance={5}
                    floatDuration={5 + idx * 0.6}
                    tiltStrength={8}
                    parallaxStrength={10}
                    glowIntensity="medium"
                    revealDelay={0}
                    className="w-full"
                    frameClassName="rounded-2xl p-1.5"
                  >
                    <div className="relative overflow-hidden aspect-[16/10] rounded-[14px] bg-zinc-950">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-transparent opacity-85 pointer-events-none" />
                      
                      {/* Layered 3D Tool Pill Badges */}
                      <div
                        style={{ transform: 'translateZ(24px)' }}
                        className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-20"
                      >
                        {project.tools.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-lg bg-zinc-950/85 backdrop-blur-md text-[11px] font-mono font-semibold text-red-300 border border-red-500/30 shadow-[0_0_10px_rgba(220,38,38,0.2)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Quick Preview Hover CTA */}
                      <div className="absolute inset-0 bg-red-950/45 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-30">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="px-5 py-2.5 rounded-2xl bg-white text-zinc-950 font-bold text-xs shadow-[0_0_25px_rgba(239,68,68,0.65)] flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:scale-105"
                        >
                          <Sparkles className="w-4 h-4 text-red-600" />
                          <span>Interactive Dashboard View</span>
                        </button>
                      </div>
                    </div>
                  </InteractivePhotoFrame>
                </div>

                {/* Card Content Body */}
                <div className="p-5 sm:p-6">
                  <span className="text-xs font-semibold text-red-400 font-mono tracking-wide">
                    PROJECT 0{project.id}
                  </span>
                  
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1 mb-2 font-['Poppins'] group-hover:text-red-300 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key Features List */}
                  <div className="space-y-2 pt-4 border-t border-red-500/15">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                      Core Dashboard Features
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-1.5 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                          <span className="truncate">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer CTAs */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white btn-gradient active:scale-95 transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-red-500/25 hover:border-red-500/50 transition-colors flex items-center justify-center flex-shrink-0"
                  title="View Source on GitHub"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Project Preview Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
