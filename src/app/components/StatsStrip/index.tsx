"use client"

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { CountUpValue, ScrambleText } from '../Decrypt';

const STAT_KEYS = ['users', 'orgs', 'projects', 'teams'] as const;

export default function StatsStrip() {
  const t = useTranslations('home.stats');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="w-full border-y border-icarus-line">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
        {STAT_KEYS.map((key, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="flex flex-col items-center gap-2 py-10 px-4 border-icarus-line [&:nth-child(odd)]:border-r md:[&:not(:last-child)]:border-r"
          >
            <CountUpValue
              value={t(`${key}.value`)}
              delay={i * 150}
              className="clash-display text-4xl md:text-5xl text-white"
            />
            <ScrambleText
              text={t(`${key}.label`)}
              delay={i * 150 + 300}
              className="chrome-mono text-[10px] md:text-[11px] text-icarus-muted text-center"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
