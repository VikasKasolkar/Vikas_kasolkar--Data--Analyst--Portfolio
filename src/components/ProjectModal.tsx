import React from 'react';
import { X, ExternalLink, CheckCircle, BarChart2, TrendingUp, Layers, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GithubIcon } from './Icons';
import { InteractivePhotoFrame } from './InteractivePhotoFrame';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

export interface ProjectData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  tools: string[];
  kpis: { label: string; value: string; trend: string }[];
  liveDemoUrl: string;
  githubUrl: string;
  chartType: 'ola' | 'sales' | 'customer';
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

const olaTrendData = [
  { time: '06 AM', bookings: 1200, cancellations: 40, revenue: 14500 },
  { time: '09 AM', bookings: 3800, cancellations: 210, revenue: 42000 },
  { time: '12 PM', bookings: 2900, cancellations: 110, revenue: 31000 },
  { time: '03 PM', bookings: 3100, cancellations: 150, revenue: 34000 },
  { time: '06 PM', bookings: 4900, cancellations: 320, revenue: 58000 },
  { time: '09 PM', bookings: 4100, cancellations: 180, revenue: 49000 },
  { time: '12 AM', bookings: 1800, cancellations: 90, revenue: 21000 },
];

const olaCategoryData = [
  { name: 'Prime Sedan', value: 45, color: '#EF4444' },
  { name: 'Mini SUV', value: 30, color: '#F87171' },
  { name: 'Bike/Micro', value: 15, color: '#B91C1C' },
  { name: 'Auto', value: 10, color: '#FCA5A5' },
];

const salesRegionData = [
  { region: 'North', sales: 1450000, profit: 320000 },
  { region: 'South', sales: 1120000, profit: 210000 },
  { region: 'East', sales: 980000, profit: 180000 },
  { region: 'West', sales: 1250000, profit: 260000 },
];

const customerSegmentData = [
  { name: 'VIP Loyalists', value: 35, color: '#DC2626' },
  { name: 'High Spenders', value: 25, color: '#EF4444' },
  { name: 'Occasional Buyers', value: 25, color: '#F87171' },
  { name: 'New Customers', value: 15, color: '#FCA5A5' },
];

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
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
            className="relative w-full max-w-5xl glass-card border border-red-500/35 shadow-[0_0_50px_rgba(220,38,38,0.25)] rounded-2xl sm:rounded-3xl overflow-hidden my-2 sm:my-6 max-h-[92dvh] flex flex-col"
          >
            
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-red-500/20 flex items-center justify-between gap-3 bg-[#09090D]/95 sticky top-0 z-20">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-600/20 border border-red-500/35 flex items-center justify-center text-red-400 flex-shrink-0">
                  <BarChart2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-xl font-bold text-white font-['Poppins'] truncate">{project.title}</h3>
                  <p className="text-[11px] sm:text-xs text-red-400 font-medium truncate">{project.subtitle}</p>
                </div>
              </div>

              <button
                onClick={onClose}
                aria-label="Close Project Modal"
                className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 border border-red-500/25 transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-6 sm:space-y-8 flex-1">
              
              {/* Top Banner / Dashboard Image Showcase */}
              <InteractivePhotoFrame
                floatAnimation={false}
                tiltStrength={5}
                parallaxStrength={8}
                glowIntensity="medium"
                revealDelay={0.05}
                className="w-full group"
                frameClassName="rounded-2xl p-1.5"
              >
                <div className="relative rounded-[14px] overflow-hidden bg-zinc-950 aspect-video max-h-72">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-85 pointer-events-none" />
                  <div
                    style={{ transform: 'translateZ(20px)' }}
                    className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2 z-20"
                  >
                    <span className="hidden sm:inline-flex px-3 py-1 rounded-lg bg-red-600/85 backdrop-blur-md text-xs font-semibold text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                      Power BI Interactive Model
                    </span>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.tools.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-zinc-950/90 text-[10px] sm:text-[11px] font-mono text-red-300 border border-red-500/30">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </InteractivePhotoFrame>

              {/* Key Metric KPIs Grid */}
              <div>
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Key Dashboard Metrics & KPIs</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.kpis.map((kpi, idx) => (
                    <div key={idx} className="glass-card p-4 rounded-xl">
                      <span className="text-xs text-zinc-400">{kpi.label}</span>
                      <div className="text-lg sm:text-xl font-extrabold text-white font-['Poppins'] mt-1">{kpi.value}</div>
                      <span className="text-[11px] text-red-400 font-medium flex items-center gap-1 mt-0.5">
                        <TrendingUp className="w-3 h-3" /> {kpi.trend}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Dynamic Recharts Section */}
              <div className="glass-card p-4 sm:p-6 rounded-2xl bg-zinc-950/80">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-red-400" />
                    <h4 className="text-sm font-bold text-white font-['Poppins']">Live Interactive Analytics Preview</h4>
                  </div>
                  <span className="text-xs text-zinc-400">Rendered via Recharts</span>
                </div>

                {project.chartType === 'ola' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 h-56 sm:h-64 min-w-0">
                      <p className="text-xs text-zinc-400 mb-2">Ride Bookings & Revenue Trend</p>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={olaTrendData}>
                          <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.45}/>
                              <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                          <XAxis dataKey="time" stroke="#71717A" fontSize={11} />
                          <YAxis stroke="#71717A" fontSize={11} />
                          <Tooltip contentStyle={{ backgroundColor: '#09090D', borderColor: '#DC2626', borderRadius: '8px', color: '#fff' }} />
                          <Area type="monotone" dataKey="revenue" stroke="#EF4444" fillOpacity={1} fill="url(#colorRevenue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-56 sm:h-64 min-w-0 flex flex-col justify-center items-center">
                      <p className="text-xs text-zinc-400 mb-2">Category Share</p>
                      <ResponsiveContainer width="100%" height="80%">
                        <PieChart>
                          <Pie data={olaCategoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60}>
                            {olaCategoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: '#09090D', borderColor: '#DC2626', borderRadius: '8px', color: '#fff' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {project.chartType === 'sales' && (
                  <div className="h-56 sm:h-64 min-w-0">
                    <p className="text-xs text-zinc-400 mb-2">Regional Sales vs Profit ($)</p>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={salesRegionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                        <XAxis dataKey="region" stroke="#71717A" fontSize={11} />
                        <YAxis stroke="#71717A" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#09090D', borderColor: '#DC2626', borderRadius: '8px', color: '#fff' }} />
                        <Bar dataKey="sales" fill="#DC2626" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="profit" fill="#F87171" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {project.chartType === 'customer' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="h-56 sm:h-60 min-w-0 flex flex-col items-center justify-center">
                      <p className="text-xs text-zinc-400 mb-2">Customer Segment Distribution</p>
                      <ResponsiveContainer width="100%" height="90%">
                        <PieChart>
                          <Pie data={customerSegmentData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={70}>
                            {customerSegmentData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: '#09090D', borderColor: '#DC2626', borderRadius: '8px', color: '#fff' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                      <h5 className="text-xs font-semibold text-zinc-300">Customer Behavior Takeaways</h5>
                      <div className="text-xs text-zinc-400 space-y-2">
                        <p className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                          VIP Loyalists account for 62% of monthly total revenue.
                        </p>
                        <p className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                          High Spenders show 44% repeat purchase frequency within 30 days.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Description & Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-white font-['Poppins'] mb-2">Project Overview</h4>
                  <p className="text-zinc-300 text-sm leading-relaxed">{project.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-['Poppins'] mb-2">Dashboard Highlights</h4>
                  <ul className="space-y-2">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Modal Footer CTAs */}
            <div className="p-4 sm:p-6 border-t border-red-500/20 bg-[#09090D]/95 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 sticky bottom-0 z-20">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Layers className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>Power BI • SQL • DAX • Excel</span>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-xl text-xs font-semibold text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-red-500/25 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Repo</span>
                </a>

                <a
                  href={project.liveDemoUrl}
                  onClick={onClose}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-xl text-xs font-semibold text-white btn-gradient"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Full Interactive View</span>
                </a>
              </div>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
