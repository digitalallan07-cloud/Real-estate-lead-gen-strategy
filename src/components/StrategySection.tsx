'use client';

import { motion } from 'framer-motion';
import { Search, Target, MapPin, Award, BarChart3, Users, Megaphone, RefreshCw, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';

const googleCampaigns = [
  {
    title: 'Off-Plan Properties (Priority)',
    description: 'Exact and phrase match around off-plan keywords targeting investors seeking flexible payment plans and pre-launch pricing.',
    badges: ['Exact + Phrase Match', 'Tight Negatives'],
    icon: <Target className="w-5 h-5 text-blue-400" />,
  },
  {
    title: 'Ready Properties & Locations',
    description: 'Target ready-to-move properties and location-specific searches across Business Bay, JVC, Dubai Marina, Downtown Dubai.',
    badges: ['Location-Based Ad Groups', 'Community Targeting'],
    icon: <MapPin className="w-5 h-5 text-green-400" />,
  },
  {
    title: 'Golden Visa Investment',
    description: 'Capture high-value investors searching for Golden Visa qualifying properties (AED 2M+). Premium positioning and messaging.',
    badges: ['Premium Segment', 'AED 2M+ Properties'],
    icon: <Award className="w-5 h-5 text-amber-400" />,
  },
];

const metaCampaigns = [
  {
    title: 'Prospecting — International Investors',
    description: "Target Segment 1 (India, Pakistan, UK, GCC) with educational creatives and lead magnet: 'Dubai Investment Guide 2026' or 'Golden Visa Checklist'.",
    badges: ['Lead Ads (Native Forms)', 'Educational Content'],
    icon: <Users className="w-5 h-5 text-purple-400" />,
  },
  {
    title: 'Prospecting — Dubai Expats',
    description: "Target current Dubai residents with 'Rent vs Own' messaging. Show monthly rent = mortgage payment comparison to drive homeownership interest.",
    badges: ['Local Targeting', 'Conversion Message'],
    icon: <Megaphone className="w-5 h-5 text-blue-400" />,
  },
  {
    title: 'Off-Plan Project Launches',
    description: 'Event-based campaigns for new project launches. Carousel ads with renders, payment plans, ROI projections, and countdown timers.',
    badges: ['Carousel Format', 'Launch Events'],
    icon: <Layers className="w-5 h-5 text-cyan-400" />,
  },
];

export default function StrategySection() {
  return (
    <section id="strategy" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="04"
          title="Campaign Structure"
          subtitle="Detailed campaign setup for each channel, covering full funnel from awareness to transaction"
        />

        {/* Google Ads Strategy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 rounded-2xl border border-blue-500/20 bg-white/[0.02] overflow-hidden"
        >
          <div className="px-6 sm:px-8 py-5 bg-gradient-to-r from-blue-500/10 to-green-500/5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Search className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Google Ads Strategy</h3>
                <p className="text-sm text-gray-400">AED 24,750/month — Bottom-of-Funnel Intent Capture</p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {googleCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="shrink-0 mt-1">{campaign.icon}</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{campaign.title}</h4>
                  <p className="text-sm text-gray-400 mb-3">{campaign.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {campaign.badges.map((badge) => (
                      <span key={badge} className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Bidding Strategy */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-500/5 to-green-500/5 border border-blue-500/10">
              <div className="flex items-start gap-3">
                <BarChart3 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Smart Bidding Strategy</h4>
                  <p className="text-sm text-gray-400 mb-3">Start with Manual CPC or Maximize Clicks to gather conversion data. Once 30+ conversions achieved, switch to Maximize Conversions with target CPA of AED 120.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">Manual CPC → Target CPA</span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">Data-Driven</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Meta Strategy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-purple-500/20 bg-white/[0.02] overflow-hidden"
        >
          <div className="px-6 sm:px-8 py-5 bg-gradient-to-r from-purple-500/10 to-blue-500/5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 font-bold text-lg">M</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Meta (FB/IG) Strategy</h3>
                <p className="text-sm text-gray-400">AED 15,750/month — Top/Mid Funnel Demand Creation</p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {metaCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="shrink-0 mt-1">{campaign.icon}</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{campaign.title}</h4>
                  <p className="text-sm text-gray-400 mb-3">{campaign.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {campaign.badges.map((badge) => (
                      <span key={badge} className="text-xs px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Retargeting */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-purple-500/5 to-blue-500/5 border border-purple-500/10">
              <div className="flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Retargeting Layer</h4>
                  <p className="text-sm text-gray-400 mb-3">Retarget website visitors, form openers, and video viewers with direct &apos;Book Viewing&apos; or &apos;Apply for Property&apos; messaging — moving warm prospects to conversion.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">Form Openers + Visitors</span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">Direct CTA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
