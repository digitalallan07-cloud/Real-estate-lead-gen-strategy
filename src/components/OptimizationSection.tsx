'use client';

import { motion } from 'framer-motion';
import { FlaskConical, BarChart3, RefreshCw, ArrowRightLeft } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function OptimizationSection() {
  return (
    <section id="optimization" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="06"
          title="Testing & Optimization Logic"
          subtitle="A data-driven approach to continuous improvement, with clear decision triggers and budget reallocation rules"
        />

        <div className="space-y-8">
          {/* Week 1-2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-blue-500/20 bg-white/[0.02] p-6 sm:p-8"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                <FlaskConical className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">Week 1-2</span>
                </div>
                <h3 className="text-xl font-bold text-white">Launch & Data Collection</h3>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed ml-14">
              Start with 55/35/6/4 split (Google/Meta/YouTube/LinkedIn). Collect conversion data, monitor CPL and lead quality across all channels. Run A/B tests on ad creatives and landing page variants. Set up WhatsApp Business integration.
            </p>
          </motion.div>

          {/* Week 3-4 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-amber-500/20 bg-white/[0.02] p-6 sm:p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Week 3-4</span>
                </div>
                <h3 className="text-xl font-bold text-white">Analyse & Adjust</h3>
              </div>
            </div>

            <div className="ml-14 space-y-4">
              {/* Decision 1 */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-start gap-3">
                  <ArrowRightLeft className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-300 mb-1">
                      <span className="text-amber-400 font-mono text-xs">IF</span> Google CPL &gt; AED 150 with similar quality to Meta
                    </p>
                    <p className="text-sm text-green-400">
                      <span className="font-mono text-xs">ACTION:</span> Shift to 45/45/10 split (more to Meta)
                    </p>
                  </div>
                </div>
              </div>

              {/* Decision 2 */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-start gap-3">
                  <ArrowRightLeft className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-300 mb-1">
                      <span className="text-amber-400 font-mono text-xs">IF</span> Meta quality weak but Google converts well
                    </p>
                    <p className="text-sm text-green-400">
                      <span className="font-mono text-xs">ACTION:</span> Increase Google up to 65% of budget
                    </p>
                  </div>
                </div>
              </div>

              {/* Decision 3 */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-start gap-3">
                  <ArrowRightLeft className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-300 mb-1">
                      <span className="text-amber-400 font-mono text-xs">IF</span> LinkedIn CPL &lt; AED 150 with excellent quality
                    </p>
                    <p className="text-sm text-green-400">
                      <span className="font-mono text-xs">ACTION:</span> Increase LinkedIn to 8-10% from YouTube
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Ongoing */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-green-500/20 bg-white/[0.02] p-6 sm:p-8"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">Ongoing</span>
                </div>
                <h3 className="text-xl font-bold text-white">Continuous Optimization</h3>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed ml-14">
              Track lead → qualified lead → viewing → transaction funnel. Optimize toward cost per viewing and cost per transaction, not just CPL. Quality over volume.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
