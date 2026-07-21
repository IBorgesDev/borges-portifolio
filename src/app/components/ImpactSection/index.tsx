"use client"

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { CountUpValue, ScrambleText } from '../Decrypt';

export default function ImpactSection() {
  const t = useTranslations('home.impact');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="relative py-32 px-6 md:px-10 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] top-[-100px] right-[-150px]" />
      <div className="glow-orb w-[350px] h-[350px] bottom-[-80px] left-[10%]" style={{ animationDelay: '-7s' }} />
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="chrome-mono text-[11px] text-icarus-bright"
        >
          <ScrambleText text={t('kicker')} />
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="clash-display text-[16vw] md:text-[9rem] leading-[0.9] text-white select-none"
        >
          <CountUpValue value="4M" duration={1800} /><span className="text-icarus-bright">+</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="chrome-mono text-xs md:text-sm text-white/60"
        >
          <ScrambleText text={t('metricLabel')} duration={1200} delay={300} />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl text-base md:text-xl text-icarus-muted leading-relaxed"
        >
          {t('description')}
        </motion.p>
      </div>
    </section>
  );
}
