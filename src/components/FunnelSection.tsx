'use client';

import { motion } from 'framer-motion';
import { Megaphone, HelpCircle, Target, Home, ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader';

const stages = [
  {
    icon: <Megaphone className="w-6 h-6" />,
    emoji: '📣',
    title: 'Awareness',
    description: 'Meta educates international investors about Dubai opportunities, ROI potential (8-12% yields), and Golden Visa benefits through video and carousel ads',
    channel: 'Meta FB/IG + YouTube',
    color: 'from-blue-500 to-purple-500',
    bgColor: 'from-blue-500/10 to-purple-500/10',
    borderColor: 'border-blue-500/30',
  },
  {
    icon: <HelpCircle className="w-6 h-6" />,
    emoji: '🤔',
    title: 'Consideration',
    description: "Lead magnets and retargeting nurture interest — 'Investment Guide', 'Golden Visa Checklist', payment calculators capture warm leads for follow-up",
    channel: 'Meta + Google + LinkedIn',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-500/10 to-pink-500/10',
    borderColor: 'border-purple-500/30',
  },
  {
    icon: <Target className="w-6 h-6" />,
    emoji: '🎯',
    title: 'Evaluation',
    description: 'Google captures high-intent searches; prospects browse properties, use calculators, and request viewings. WhatsApp conversations begin.',
    channel: 'Google Ads Primary',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'from-amber-500/10 to-orange-500/10',
    borderColor: 'border-amber-500/30',
  },
  {
    icon: <Home className="w-6 h-6" />,
    emoji: '🏠',
    title: 'Conversion',
    description: 'Property viewings (virtual or in-person), offer negotiations, documentation support, transaction closing, and property management upsell',
    channel: 'Direct Sales + WhatsApp',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'from-green-500/10 to-emerald-500/10',
    borderColor: 'border-green-500/30',
  },
];

export default function FunnelSection() {
  return (
    <section id="funnel" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="05"
          title="Full-Funnel Approach"
          subtitle="How all channels work together to move prospects from awareness to property purchase"
        />

        {/* Funnel stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className={`h-full rounded-2xl border ${stage.borderColor} bg-gradient-to-b ${stage.bgColor} p-6 hover:scale-[1.02] transition-all duration-300`}>
                {/* Stage number */}
                <div className="text-5xl mb-4">{stage.emoji}</div>

                <h3 className="text-lg font-bold text-white mb-3">{stage.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{stage.description}</p>

                <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10`}>
                  <span className="text-xs font-medium text-gray-300">{stage.channel}</span>
                </div>
              </div>

              {/* Arrow connector (hidden on last item and mobile) */}
              {index < stages.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-gray-600" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
