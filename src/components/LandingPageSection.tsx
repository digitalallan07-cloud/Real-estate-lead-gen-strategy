'use client';

import { motion } from 'framer-motion';
import { Layout, MousePointerClick, FileText, Shield, Smartphone, ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';

const elements = [
  {
    number: '01',
    icon: <Layout className="w-5 h-5 text-blue-400" />,
    title: 'Clear, Above-the-Fold Value Proposition',
    description: "Visitors must instantly understand the offer — 'Invest in Dubai Off-Plan from 20% Down' or 'Golden Visa Through Property Investment'. No scrolling required to get the message.",
  },
  {
    number: '02',
    icon: <MousePointerClick className="w-5 h-5 text-purple-400" />,
    title: 'Single Primary Call-to-Action with Simple Form',
    description: 'One clear CTA eliminates decision paralysis. Form fields: Name, WhatsApp, Email, Budget, Timeline. WhatsApp preferred for 95% of Dubai users.',
  },
  {
    number: '03',
    icon: <FileText className="w-5 h-5 text-cyan-400" />,
    title: 'Benefit-Focused Copy & Visual Hierarchy',
    description: 'Lead with benefits (8-12% ROI, Golden Visa, Payment Plans), not features. Guide eye through visual hierarchy toward conversion with property renders and trust badges.',
  },
  {
    number: '04',
    icon: <Shield className="w-5 h-5 text-green-400" />,
    title: 'Trust & Credibility Proof (Critical for Real Estate)',
    description: "3 Gold Awards from Dubai Land Department, 'Trusted Since 2006', RERA license, developer partner logos (Emaar, Damac), client video testimonials from multiple nationalities.",
  },
  {
    number: '05',
    icon: <Smartphone className="w-5 h-5 text-amber-400" />,
    title: 'Mobile-First, Fast-Loading Experience',
    description: '80%+ of Dubai traffic is mobile. Sub-3-second load times non-negotiable. WhatsApp floating button, click-to-call, and responsive property galleries essential.',
  },
];

export default function LandingPageSection() {
  return (
    <section id="landing-pages" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="09"
          title="Landing Page Architecture"
          subtitle="5 conversion-optimized landing pages, each tailored to specific audience intent and campaign"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-gray-400 mb-12 max-w-3xl mx-auto"
        >
          Each campaign directs to a dedicated landing page — never send paid traffic to the homepage. Every page optimized for mobile-first Dubai market.
        </motion.p>

        <div className="space-y-4">
          {elements.map((element, index) => (
            <motion.div
              key={element.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-4 sm:gap-6 p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all group"
            >
              <div className="shrink-0">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <span className="text-lg font-bold text-gradient">{element.number}</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {element.icon}
                  <h3 className="font-semibold text-white">{element.title}</h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{element.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">I have developed sample landing pages to demonstrate.</p>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
            <ExternalLink className="w-4 h-4" />
            View Sample Landing Page
          </button>
        </motion.div>
      </div>
    </section>
  );
}
