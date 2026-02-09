'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, Play, Briefcase, DollarSign, TrendingUp, MousePointerClick, Zap } from 'lucide-react';
import SectionHeader from './SectionHeader';

const budgetData = [
  { label: 'Google Ads', amount: 'AED 24,750', percent: 55, color: 'bg-blue-500', barColor: 'from-blue-600 to-blue-400' },
  { label: 'Meta (FB/IG)', amount: 'AED 15,750', percent: 35, color: 'bg-purple-500', barColor: 'from-purple-600 to-purple-400' },
  { label: 'YouTube', amount: 'AED 2,700', percent: 6, color: 'bg-red-500', barColor: 'from-red-600 to-red-400' },
  { label: 'LinkedIn', amount: 'AED 1,800', percent: 4, color: 'bg-sky-500', barColor: 'from-sky-600 to-sky-400' },
];

const channelCards = [
  {
    icon: <Search className="w-5 h-5 text-blue-400" />,
    title: 'Google Ads',
    budget: 'AED 24,750/month (55%)',
    gradient: 'card-gradient-google',
    borderColor: 'border-blue-500/20 hover:border-blue-500/40',
    whyTitle: 'Why 55% to Google?',
    bullets: [
      'Search users typing property keywords show immediate purchase intent',
      'CPCs of AED 8-25 with 6-10% CVR yields 15-25 qualified leads/day',
      'Higher lead quality justifies higher CPL for high-ticket real estate',
      '~35-100 clicks/day driving bottom-funnel conversions',
    ],
    stats: [
      { icon: <MousePointerClick className="w-4 h-4" />, value: '35-100', label: 'Clicks/Day' },
      { icon: <TrendingUp className="w-4 h-4" />, value: '15-25', label: 'Leads/Day' },
      { icon: <Zap className="w-4 h-4" />, value: '6-10%', label: 'Est. CVR' },
    ],
  },
  {
    icon: <div className="text-purple-400 font-bold text-lg">M</div>,
    title: 'Meta (FB/IG)',
    budget: 'AED 15,750/month (35%)',
    gradient: 'card-gradient-meta',
    borderColor: 'border-purple-500/20 hover:border-purple-500/40',
    whyTitle: 'Why 35% to Meta?',
    bullets: [
      'CPL benchmarks of AED 60-100 after optimization in Dubai real estate',
      'Lead Ads reduce friction with native forms — no landing page needed initially',
      "Broader audience building among international investors who don't know what to search",
      'Visual storytelling for property showcases and lifestyle marketing',
      '~8-15 leads/day targeting investors and expats',
    ],
    stats: [
      { icon: <TrendingUp className="w-4 h-4" />, value: '8-15', label: 'Leads/Day' },
      { icon: <DollarSign className="w-4 h-4" />, value: 'AED 60-100', label: 'Target CPL' },
      { icon: <Zap className="w-4 h-4" />, value: 'Low', label: 'Friction' },
    ],
  },
  {
    icon: <Play className="w-5 h-5 text-red-400" />,
    title: 'YouTube',
    budget: 'AED 2,700/month (6%)',
    gradient: 'card-gradient-youtube',
    borderColor: 'border-red-500/20 hover:border-red-500/40',
    whyTitle: 'Why YouTube?',
    bullets: [
      'Pre-roll ads on Dubai real estate and lifestyle content',
      'Remarketing to website visitors with property tour videos',
      'Build trust through client testimonials and virtual tours',
      'Cost-effective brand building at AED 0.10-0.30 per view',
      'Drive assisted conversions',
    ],
    stats: [
      { icon: <Play className="w-4 h-4" />, value: '300-900', label: 'Views/Day' },
      { icon: <TrendingUp className="w-4 h-4" />, value: '40-60%', label: 'Completion' },
      { icon: <Zap className="w-4 h-4" />, value: 'Brand', label: 'Building' },
    ],
  },
  {
    icon: <Briefcase className="w-5 h-5 text-sky-400" />,
    title: 'LinkedIn',
    budget: 'AED 1,800/month (4%)',
    gradient: 'card-gradient-linkedin',
    borderColor: 'border-sky-500/20 hover:border-sky-500/40',
    whyTitle: 'Why LinkedIn?',
    bullets: [
      'Target high-net-worth business owners and C-suite executives',
      'Premium lead quality justifies higher CPL (AED 100-200)',
      'Document ads: "Dubai Real Estate Investment Guide 2026"',
      'Geographic targeting: India, UK, Pakistan, Saudi Arabia',
    ],
    stats: [
      { icon: <TrendingUp className="w-4 h-4" />, value: '1-2', label: 'Leads/Day' },
      { icon: <DollarSign className="w-4 h-4" />, value: 'AED 100-200', label: 'CPL' },
      { icon: <Zap className="w-4 h-4" />, value: 'Premium', label: 'Quality' },
    ],
  },
];

export default function BudgetSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="budget" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="03"
          title="AED 45,000/Month Budget Split"
          subtitle="Strategic allocation balancing immediate conversions with brand building and audience development"
        />

        {/* Large center stat */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-8 py-6 rounded-2xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border border-white/10">
            <p className="text-gray-400 text-sm mb-1">Total Monthly Investment</p>
            <p className="text-4xl sm:text-5xl font-bold text-gradient">AED 45,000</p>
            <p className="text-gray-500 text-sm mt-1">Monthly Budget</p>
          </div>
        </motion.div>

        {/* Budget bars */}
        <div className="max-w-3xl mx-auto mb-16 space-y-4">
          {budgetData.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-300">{item.label}</span>
                <span className="text-sm text-gray-400">{item.amount}/month ({item.percent}%)</span>
              </div>
              <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.barColor}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Channel detail cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {channelCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${card.gradient} rounded-2xl border ${card.borderColor} p-6 sm:p-8 transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">{card.icon}</div>
                <div>
                  <h3 className="text-lg font-bold text-white">{card.title}</h3>
                  <p className="text-xs text-gray-400">{card.budget}</p>
                </div>
              </div>

              <div className="mt-4 mb-4 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5">
                <h4 className="text-sm font-semibold text-blue-400 mb-2">{card.whyTitle}</h4>
                <ul className="space-y-1.5">
                  {card.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-blue-400 mt-1 shrink-0">&#8226;</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {card.stats.map((stat, i) => (
                  <div key={i} className="text-center px-2 py-3 rounded-xl bg-white/[0.03]">
                    <div className="flex justify-center mb-1 text-gray-500">{stat.icon}</div>
                    <p className="text-sm font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
