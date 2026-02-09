'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="text-center mb-16"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
        <span className="text-blue-400 font-mono text-sm font-bold">{number}</span>
        <span className="w-1 h-1 rounded-full bg-blue-400" />
        <span className="text-gray-400 text-sm">Section</span>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gradient">{title}</h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
