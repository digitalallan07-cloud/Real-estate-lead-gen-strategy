'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Search, Play, Briefcase } from 'lucide-react';
import SectionHeader from './SectionHeader';

const platforms = [
  {
    icon: <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center"><span className="text-blue-400 font-bold text-lg">M</span></div>,
    title: 'Meta (FB/IG)',
    subtitle: 'Demand Creation & Brand Authority',
    description: 'Build awareness among international investors and Dubai expats. Showcase lifestyle, ROI potential (8-12% yields), and Golden Visa opportunities through visual storytelling.',
    metric1: 'CPL Dubai Real Estate: AED 60-120',
    metric2: 'Strong Performance: <AED 80',
    gradient: 'card-gradient-meta',
    borderColor: 'border-blue-500/20 hover:border-blue-500/40',
  },
  {
    icon: <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center"><Search className="w-5 h-5 text-green-400" /></div>,
    title: 'Google Ads',
    subtitle: 'High-Intent Lead Capture',
    description: "Capture active property searchers through targeted keywords: 'off plan properties Dubai', 'buy property Dubai', 'golden visa investment', 'Dubai real estate'.",
    metric1: 'CPC Range Dubai: AED 8-25',
    metric2: 'Avg Lead Cost: AED 80-150',
    gradient: 'card-gradient-google',
    borderColor: 'border-green-500/20 hover:border-green-500/40',
  },
  {
    icon: <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center"><Play className="w-5 h-5 text-red-400" /></div>,
    title: 'YouTube',
    subtitle: 'Video Remarketing & Education',
    description: 'Pre-roll ads targeting Dubai real estate content viewers. Build trust through property tours, testimonials, and market insights.',
    metric1: 'CPV: AED 0.10-0.30',
    metric2: 'Completion Rate: 40-60%',
    gradient: 'card-gradient-youtube',
    borderColor: 'border-red-500/20 hover:border-red-500/40',
  },
  {
    icon: <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center"><Briefcase className="w-5 h-5 text-sky-400" /></div>,
    title: 'LinkedIn',
    subtitle: 'High-Net-Worth Targeting',
    description: 'Reach business owners, CEOs, and entrepreneurs from India, UK, Pakistan with investment-focused messaging and lead magnets.',
    metric1: 'CPL: AED 100-200',
    metric2: 'Lead Quality: Premium',
    gradient: 'card-gradient-linkedin',
    borderColor: 'border-sky-500/20 hover:border-sky-500/40',
  },
];

export default function ObjectiveSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="objective" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="01"
          title="Campaign Objective"
          subtitle="Generate high-intent property leads for New Way Properties — a 3x Gold Award-winning real estate company in Dubai (established 2006). Serving international investors, Dubai expats, and active property seekers with AED 45,000 monthly budget."
        />

        {/* Campaign objective highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="flex items-center justify-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10">
            <Target className="w-5 h-5 text-blue-400" />
            <span className="text-gray-300 font-medium">4-Channel Strategy for Maximum Market Coverage</span>
          </div>
        </motion.div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`${platform.gradient} rounded-2xl border ${platform.borderColor} p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-black/20`}
            >
              <div className="flex items-start gap-4 mb-4">
                {platform.icon}
                <div>
                  <h3 className="text-lg font-bold text-white">{platform.title}</h3>
                  <p className="text-sm text-blue-400 font-medium">{platform.subtitle}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{platform.description}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-xs text-gray-500 mb-0.5">Benchmark</p>
                  <p className="text-sm text-gray-200 font-medium">{platform.metric1}</p>
                </div>
                <div className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-xs text-gray-500 mb-0.5">Target</p>
                  <p className="text-sm text-gray-200 font-medium">{platform.metric2}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
