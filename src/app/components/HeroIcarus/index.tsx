"use client"

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { ScrambleText } from '../Decrypt';

const HeroScene = dynamic(() => import('../HeroScene'), { ssr: false });

export default function HeroIcarus() {
  const t = useTranslations('home.hero');

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-lines">
      <div className="absolute inset-0 halftone halftone-drift halftone-fade opacity-70" />
      <HeroScene />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(43,59,242,0.28) 0%, transparent 65%)' }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="chrome-mono text-[11px] md:text-xs text-icarus-bright mb-6"
        >
          <ScrambleText text={t('kicker')} duration={1400} delay={300} />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="clash-display glitch text-[18vw] md:text-[11rem] leading-[0.85] text-white select-none"
        >
          ICARUS<span className="text-icarus-bright">™</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 max-w-xl text-base md:text-xl text-icarus-muted leading-relaxed"
        >
          {t('tagline')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex items-center gap-4"
        >
          <button
            onClick={() => document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="chrome-mono text-xs px-6 py-3 bg-icarus-blue hover:bg-icarus-bright text-white transition-colors blue-glow"
          >
            {t('cta')}
          </button>
          <button
            onClick={() => document.getElementById('work-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="chrome-mono text-xs px-6 py-3 border border-white/20 hover:border-white/60 text-white/80 hover:text-white transition-colors"
          >
            {t('ctaSecondary')}
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-16 md:bottom-20 left-0 right-0 z-10 flex justify-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="chrome-mono text-[10px] text-white/40"
        >
          {t('scroll')} ↓
        </motion.span>
      </div>
    </section>
  );
}
