import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Sparkles, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      label: "Email",
      value: "vikaskasolkar@gmail.com",
      href: "mailto:vikaskasolkar@gmail.com",
      icon: <Mail className="w-5 h-5 text-red-400" />,
      actionText: "Send Mail"
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/vikas-kasolkar-ab8a002b6",
      href: "https://www.linkedin.com/in/vikas-kasolkar-ab8a002b6",
      icon: <LinkedinIcon className="w-5 h-5 text-rose-400" />,
      actionText: "Connect"
    },
    {
      label: "GitHub",
      value: "github.com/vikaskasolkar",
      href: "https://github.com/vikaskasolkar",
      icon: <GithubIcon className="w-5 h-5 text-red-400" />,
      actionText: "View Code"
    },
    {
      label: "Phone",
      value: "+91 9284148650",
      href: "tel:+919284148650",
      icon: <Phone className="w-5 h-5 text-rose-400" />,
      actionText: "Call Now"
    },
    {
      label: "Location",
      value: "Pune, Maharashtra, India",
      href: "#",
      icon: <MapPin className="w-5 h-5 text-red-400" />,
      actionText: "Location"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#EF4444', '#DC2626', '#F87171', '#FFFFFF']
      });
    }, 800);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-14 sm:py-16 md:py-20 relative">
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
            <MessageSquare className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Poppins']">
            Let&apos;s Discuss <span className="text-gradient">Data Opportunities</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base">
            Looking for a Data Analyst or Power BI Developer for your team? Feel free to reach out via form or direct contact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 space-y-4"
          >
            <h3 className="text-xl font-bold text-white mb-4 font-['Poppins']">Direct Contact Details</h3>
            
            {contactInfo.map((info, idx) => (
              <a
                key={idx}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="glass-card glass-card-hover p-3.5 sm:p-4 rounded-2xl flex items-center justify-between gap-2 sm:gap-3 group"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-zinc-950 border border-red-500/25 flex items-center justify-center group-hover:border-red-500/55 transition-colors flex-shrink-0">
                    {info.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] sm:text-xs font-medium text-zinc-400 block">{info.label}</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-red-300 transition-colors break-words block">
                      {info.value}
                    </span>
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-red-400 bg-red-500/10 px-2.5 py-1.5 sm:px-3 rounded-xl border border-red-500/25 flex-shrink-0 whitespace-nowrap">
                  {info.actionText}
                </span>
              </a>
            ))}

            {/* Recruiter hiring pitch card */}
            <div className="glass-card p-6 border border-red-500/30 rounded-3xl bg-red-950/15">
              <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Open for Hiring</span>
              </div>
              <h4 className="text-base font-bold text-white mb-2 font-['Poppins']">Ready to Join Immediately</h4>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Available for full-time Data Analyst, Power BI Developer, and Business Intelligence roles with zero notice period.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Modern Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ delay: 0.06, duration: 0.35 }}
            className="lg:col-span-7 glass-card p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-2xl relative"
          >
            <h3 className="text-xl font-bold text-white mb-6 font-['Poppins']">Send Me a Message</h3>

            {submitted ? (
              <div className="p-8 text-center bg-zinc-950/90 rounded-2xl border border-red-500/35 space-y-4 my-8">
                <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/45 flex items-center justify-center mx-auto text-red-400 shadow-[0_0_25px_rgba(220,38,38,0.35)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-zinc-300 text-sm max-w-md mx-auto">
                  Thank you for reaching out, <strong className="text-red-400">{formData.name}</strong>. I have received your message and will respond to you promptly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white btn-gradient"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950/90 border border-red-500/20 text-white placeholder:text-zinc-500 text-base sm:text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950/90 border border-red-500/20 text-white placeholder:text-zinc-500 text-base sm:text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Subject / Opportunity
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Data Analyst Role Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950/90 border border-red-500/20 text-white placeholder:text-zinc-500 text-base sm:text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Briefly describe your requirements or job details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950/90 border border-red-500/20 text-white placeholder:text-zinc-500 text-base sm:text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 rounded-2xl text-sm font-bold text-white btn-gradient flex items-center justify-center gap-2 active:scale-98 transition-all"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Sending Message...</span>
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message to Vikas</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
