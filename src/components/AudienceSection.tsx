'use client';

import { motion } from 'framer-motion';
import { Globe, Home, Building2, Users, MapPin, DollarSign, Languages, Briefcase, Tag } from 'lucide-react';
import SectionHeader from './SectionHeader';

const segments = [
  {
    funnelStage: 'Top / Mid Funnel',
    number: '01',
    title: 'International Property Investors',
    description: 'High-net-worth individuals from India, Pakistan, UK, and GCC seeking Dubai real estate for ROI (8-12% yields) and Golden Visa opportunities.',
    demographics: [
      { icon: <Users className="w-4 h-4" />, label: 'Age', value: '30-55' },
      { icon: <MapPin className="w-4 h-4" />, label: 'Location', value: 'India, Pakistan, UK, Saudi Arabia, Kuwait' },
      { icon: <Briefcase className="w-4 h-4" />, label: 'Profile', value: 'Business owners, entrepreneurs, NRIs' },
      { icon: <DollarSign className="w-4 h-4" />, label: 'Income', value: '$80,000+ annually' },
      { icon: <Languages className="w-4 h-4" />, label: 'Language', value: 'English Primary' },
    ],
    interests: [
      'Real estate investing', 'Dubai lifestyle and relocation', 'Golden Visa programs',
      'Rental yield optimization', 'Luxury properties', 'Traveled to UAE recently',
      'Property investment forums', 'Engaged with Dubai content',
    ],
    channels: 'Meta (FB/IG) + LinkedIn',
    channelColor: 'text-blue-400',
    accentColor: 'from-blue-500/20 to-purple-500/20',
    borderColor: 'border-blue-500/20',
  },
  {
    funnelStage: 'Mid Funnel',
    number: '02',
    title: 'Dubai Expat Homebuyers',
    description: 'Professionals and families currently renting in Dubai, ready to transition from renting to owning. Target: Make monthly rent = monthly mortgage payment argument.',
    demographics: [
      { icon: <Users className="w-4 h-4" />, label: 'Age', value: '28-45' },
      { icon: <MapPin className="w-4 h-4" />, label: 'Location', value: 'Currently in Dubai, Abu Dhabi, Sharjah' },
      { icon: <Briefcase className="w-4 h-4" />, label: 'Profile', value: 'Corporate professionals, young families' },
      { icon: <DollarSign className="w-4 h-4" />, label: 'Income', value: 'AED 20,000+ monthly' },
      { icon: <Building2 className="w-4 h-4" />, label: 'Employers', value: 'Emirates, banks, tech companies' },
    ],
    interests: [
      'Dubai schools and communities', 'Home ownership', 'Family activities Dubai',
      'Dubai Marina, JVC, Downtown', 'Apartment hunting', 'New job, recently moved',
    ],
    keywords: [
      '"buy apartment dubai"', '"properties for sale dubai marina"',
      '"mortgage dubai"', '"cost of buying property dubai"',
    ],
    channels: 'Meta (FB/IG) + Google Ads',
    channelColor: 'text-green-400',
    accentColor: 'from-green-500/20 to-blue-500/20',
    borderColor: 'border-green-500/20',
  },
  {
    funnelStage: 'Bottom Funnel',
    number: '03',
    title: 'Active Property Seekers',
    description: 'High-intent users actively searching for specific properties right now. Ready to book viewings within 7-14 days. Highest conversion priority.',
    demographics: [
      { icon: <Users className="w-4 h-4" />, label: 'Age', value: '25-60' },
      { icon: <MapPin className="w-4 h-4" />, label: 'Location', value: 'In Dubai or relocating within 90 days' },
      { icon: <Globe className="w-4 h-4" />, label: 'Nationality', value: 'All nationalities' },
      { icon: <Tag className="w-4 h-4" />, label: 'Type', value: 'Urgent buyers and investors' },
    ],
    keywords: [
      '"off plan properties dubai"', '"buy property dubai"',
      '"apartments for sale business bay"', '"villas for sale jvc"',
      '"new launch properties dubai"', '"ready properties dubai"',
      '"property for sale dubai marina"', '"investment properties dubai"',
    ],
    interests: [
      'Visited Bayut, Property Finder', 'Searched multiple property terms',
      'Downloaded property brochures', 'Attended virtual tours',
    ],
    channels: 'Google Ads (Priority)',
    channelColor: 'text-amber-400',
    accentColor: 'from-amber-500/20 to-red-500/20',
    borderColor: 'border-amber-500/20',
  },
  {
    funnelStage: 'Service Segment',
    number: '04',
    title: 'Property Owners & Landlords',
    description: 'Existing property owners seeking professional property management services for rental optimization and tenant management.',
    demographics: [
      { icon: <Users className="w-4 h-4" />, label: 'Age', value: '35-65' },
      { icon: <Briefcase className="w-4 h-4" />, label: 'Profile', value: 'Landlords, portfolio owners' },
      { icon: <Home className="w-4 h-4" />, label: 'Own', value: '1-5+ properties in Dubai' },
    ],
    keywords: [
      '"property management dubai"', '"rental management dubai"',
      '"tenant management services dubai"',
    ],
    interests: [],
    channels: 'Google Ads + LinkedIn',
    channelColor: 'text-purple-400',
    accentColor: 'from-purple-500/20 to-sky-500/20',
    borderColor: 'border-purple-500/20',
  },
];

export default function AudienceSection() {
  return (
    <section id="audience" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="02"
          title="Target Audiences in Dubai Real Estate Market"
          subtitle="Four precisely defined segments capturing international investors to local property seekers"
        />

        <div className="space-y-8">
          {segments.map((segment, index) => (
            <motion.div
              key={segment.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={`rounded-2xl border ${segment.borderColor} bg-white/[0.02] overflow-hidden`}
            >
              {/* Header */}
              <div className={`px-6 sm:px-8 py-4 bg-gradient-to-r ${segment.accentColor} border-b border-white/5 flex flex-wrap items-center justify-between gap-3`}>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-white/10">{segment.number}</span>
                  <div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-gray-300">{segment.funnelStage}</span>
                    <h3 className="text-xl font-bold text-white mt-1">{segment.title}</h3>
                  </div>
                </div>
                <div className={`text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 ${segment.channelColor}`}>
                  Primary: {segment.channels}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8">
                <p className="text-gray-400 mb-6 leading-relaxed">{segment.description}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Demographics */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Demographics</h4>
                    <div className="space-y-2">
                      {segment.demographics.map((demo) => (
                        <div key={demo.label} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.03]">
                          <span className="text-gray-500">{demo.icon}</span>
                          <span className="text-gray-500 text-sm min-w-[80px]">{demo.label}:</span>
                          <span className="text-gray-300 text-sm">{demo.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interests / Keywords */}
                  <div>
                    {segment.keywords && segment.keywords.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
                          {segment.number === '03' || segment.number === '04' ? 'High-Intent Keywords' : 'High-Intent Keywords'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {segment.keywords.map((kw) => (
                            <span key={kw} className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 font-mono">
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {segment.interests.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
                          {segment.keywords && segment.keywords.length > 0 ? 'Behaviours' : 'Interests & Behaviours'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {segment.interests.map((interest) => (
                            <span key={interest} className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-gray-400">
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
