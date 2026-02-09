'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Eye, Percent, BarChart3 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import AnimatedCounter from './AnimatedCounter';

const bigStats = [
  { value: '100', prefix: 'AED ', suffix: '', label: 'Blended CPL (Early Weeks)', subtext: 'Target: Push below AED 100 with optimization', color: 'text-blue-400' },
  { value: '350', prefix: '', suffix: '+', label: 'Leads Per Month (Steady State)', subtext: 'Mix of international investors, expats, active searchers', color: 'text-purple-400' },
  { value: '60', prefix: '', suffix: '+', label: 'Viewings Booked Monthly', subtext: '15-20% conversion from qualified leads', color: 'text-cyan-400' },
  { value: '10', prefix: '', suffix: '+', label: 'Transactions Per Month (Goal)', subtext: '2-3% overall lead-to-sale conversion', color: 'text-green-400' },
  { value: '6', prefix: '', suffix: 'x+', label: 'Expected ROI', subtext: 'Based on AED 15,000-30,000 avg commission per deal', color: 'text-amber-400' },
];

const metrics = [
  {
    icon: <Percent className="w-5 h-5 text-blue-400" />,
    title: 'Lead to Qualified Lead Rate',
    description: '30-40% of leads should meet budget, timeline, and intent criteria',
  },
  {
    icon: <Eye className="w-5 h-5 text-purple-400" />,
    title: 'Cost per Viewing Booked',
    description: 'Target AED 600-900 per viewing — critical efficiency metric',
  },
  {
    icon: <BarChart3 className="w-5 h-5 text-cyan-400" />,
    title: 'Pipeline Value per Channel',
    description: 'Track revenue potential by source to optimize spend allocation',
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-green-400" />,
    title: 'Blended CPL Trend',
    description: 'Monitor week-over-week improvement, target 20-30% reduction by Month 3',
  },
];

export default function OutcomesSection() {
  return (
    <section id="outcomes" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="07"
          title="Projected Results"
          subtitle="Realistic projections based on Dubai real estate benchmarks, subject to creative quality and market conditions"
        />

        {/* Big animated stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {bigStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center hover:bg-white/[0.04] transition-all ${index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <AnimatedCounter value={stat.value} label="" prefix={stat.prefix} suffix={stat.suffix} delay={index * 150} />
              <p className="text-sm font-medium text-gray-300 mt-2">{stat.label}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">Key Metrics to Track</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  {metric.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{metric.title}</h4>
                  <p className="text-sm text-gray-400">{metric.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
