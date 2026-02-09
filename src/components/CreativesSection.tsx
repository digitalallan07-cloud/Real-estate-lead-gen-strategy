'use client';

import { motion } from 'framer-motion';
import { SplitSquareVertical, Video, MessageCircle, Building2 } from 'lucide-react';
import SectionHeader from './SectionHeader';

const creatives = [
  {
    icon: <Building2 className="w-8 h-8 text-blue-400" />,
    bgGradient: 'from-blue-500/20 via-purple-500/10 to-blue-500/5',
    label: 'Off-Plan Investment Ad',
    badge: 'Meta Carousel - International Investors',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    description: "8-slide carousel showcasing property renders, payment plans (20% down, 5 years), ROI projections (8-12% yield), and Golden Visa eligibility. CTA: 'Get Investment Guide'",
    mockupLabel: 'Modern property render with Dubai skyline',
  },
  {
    icon: <SplitSquareVertical className="w-8 h-8 text-green-400" />,
    bgGradient: 'from-green-500/20 via-emerald-500/10 to-green-500/5',
    label: 'Rent vs Own Ad',
    badge: 'Meta Single Image - Dubai Expats',
    badgeColor: 'bg-green-500/10 text-green-400 border-green-500/20',
    description: "Visual comparison: 'You Pay AED 8,000/month RENT' vs 'You Could Own for AED 7,500/month'. Headline: 'Stop Paying Rent - Own Your Dubai Home for Less'. CTA: 'Calculate My Mortgage'",
    mockupLabel: 'Split screen: Rent receipt vs Mortgage payment',
  },
  {
    icon: <Video className="w-8 h-8 text-red-400" />,
    bgGradient: 'from-red-500/20 via-red-500/10 to-red-500/5',
    label: 'Video Testimonial',
    badge: 'YouTube Pre-Roll - 30 seconds',
    badgeColor: 'bg-red-500/10 text-red-400 border-red-500/20',
    description: "Indian investor testimonial: '20% down payment 2 years ago, 18% property appreciation + 9% rental yield + Golden Visa for family'. End screen: WhatsApp CTA",
    mockupLabel: 'Client testimonial video thumbnail',
  },
  {
    icon: <MessageCircle className="w-8 h-8 text-emerald-400" />,
    bgGradient: 'from-emerald-500/20 via-green-500/10 to-emerald-500/5',
    label: 'WhatsApp Click-to-Chat',
    badge: 'Meta - All Segments',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    description: "Property showcase with WhatsApp overlay. Headline: 'Find Your Dream Dubai Property on WhatsApp'. Body: 'Browse properties, get instant answers, book viewings — all on WhatsApp'. CTA: Opens WhatsApp directly",
    mockupLabel: 'WhatsApp icon with property image',
  },
];

export default function CreativesSection() {
  return (
    <section id="creatives" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="08"
          title="Ad Creatives"
          subtitle="Sample creative concepts designed to drive conversions in Dubai real estate market"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {creatives.map((creative, index) => (
            <motion.div
              key={creative.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-white/20 transition-all duration-300 group"
            >
              {/* Mockup area */}
              <div className={`h-48 bg-gradient-to-br ${creative.bgGradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
                <div className="relative flex flex-col items-center gap-3">
                  {creative.icon}
                  <span className="text-xs text-gray-400 text-center px-4">[{creative.mockupLabel}]</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-white">{creative.label}</h3>
                </div>
                <span className={`inline-block text-xs px-2.5 py-1 rounded-full border mb-3 ${creative.badgeColor}`}>
                  {creative.badge}
                </span>
                <p className="text-sm text-gray-400 leading-relaxed">{creative.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
