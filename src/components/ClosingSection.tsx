'use client';

import { motion } from 'framer-motion';
import { Building2, Sparkles } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const stats = [
  { value: '45000', prefix: 'AED ', suffix: '', label: 'Total Monthly Budget' },
  { value: '55', prefix: '', suffix: '/35/6/4', label: 'Channel Split' },
  { value: '350', prefix: '', suffix: '+', label: 'Monthly Leads Target' },
  { value: '60', prefix: '', suffix: '+', label: 'Viewings Expected' },
  { value: '10', prefix: '', suffix: '+', label: 'Transactions Goal' },
  { value: '6', prefix: '', suffix: 'x+', label: 'Projected ROI' },
];

export default function ClosingSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-gray-300">Complete Strategy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-gradient">Strategy Designed for</span>
            <br />
            <span className="text-white">New Way Properties Dubai</span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-16">
            A data-driven, full-funnel lead generation system built to dominate the Dubai real estate market in 2026
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-4 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10"
            >
              <AnimatedCounter value={stat.value} label={stat.label} prefix={stat.prefix} suffix={stat.suffix} delay={index * 100} />
            </motion.div>
          ))}
        </div>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-white">Plan proposed by Allan Rufus</p>
              <p className="text-sm text-gray-400">Performance Marketing Specialist | Dubai Real Estate Growth Expert</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
