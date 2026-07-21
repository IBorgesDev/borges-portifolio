"use client"

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { SiRoblox } from 'react-icons/si';
import { CountUpValue, ScrambleText } from '../Decrypt';

const STAT_KEYS = ['stat1', 'stat2', 'stat3'] as const;

const PARTNERS = [
  { key: 'santa', link: 'https://www.santagroup.com.br/', logo: '/partners/santa.png' },
  { key: 'level8', link: 'https://level8.gg/', logo: '/partners/level8.png' },
  { key: 'herobase', link: 'https://www.instagram.com/herobase/', logo: '/partners/herobase.jpg' },
] as const;

export default function ImaginusSection() {
  const t = useTranslations('home.imaginus');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="imaginus-section" ref={ref} className="relative py-32 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="glow-orb w-[450px] h-[450px] top-[10%] left-[-120px]" />
      <div className="glow-orb w-[400px] h-[400px] bottom-[5%] right-[-100px]" style={{ animationDelay: '-9s' }} />
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-14">
        <div className="flex flex-col gap-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="chrome-mono text-[11px] text-icarus-bright flex items-center gap-2"
          >
            <SiRoblox className="text-sm" /> <ScrambleText text={t('kicker')} />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="clash-display text-4xl md:text-6xl text-white leading-tight"
          >
            IMAGINUS<span className="text-icarus-bright">™</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl text-icarus-muted text-base md:text-lg leading-relaxed"
          >
            {t('description')}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative border border-icarus-line overflow-hidden group"
        >
          <img
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&q=80"
            alt="Gaming arena"
            className="w-full h-[220px] md:h-[320px] object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 halftone opacity-40 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to top, rgba(10,10,19,0.95) 0%, rgba(43,59,242,0.25) 60%, rgba(10,10,19,0.4) 100%)' }}
          />
          <span className="absolute bottom-4 left-4 chrome-mono text-[10px] text-white/80">
            {t('bannerCaption')}
          </span>
          <SiRoblox className="absolute top-4 right-4 text-2xl text-white/80" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 border border-icarus-line"
        >
          {STAT_KEYS.map((key, i) => (
            <div key={key} className={`flex flex-col gap-2 p-8 ${i < 2 ? 'md:border-r border-b md:border-b-0 border-icarus-line' : ''}`}>
              <CountUpValue
                value={t(`${key}.value`)}
                delay={i * 200}
                duration={1600}
                className="clash-display text-4xl md:text-6xl text-white"
              />
              <ScrambleText
                text={t(`${key}.label`)}
                delay={i * 200 + 400}
                className="chrome-mono text-[10px] text-icarus-muted leading-relaxed"
              />
            </div>
          ))}
        </motion.div>

        <div className="flex flex-col gap-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="chrome-mono text-[11px] text-white/50"
          >
            <ScrambleText text={t('partnersTitle')} />
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNERS.map((partner, i) => (
              <motion.a
                key={partner.key}
                href={partner.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
                className="group border border-icarus-line bg-icarus-surface hover:border-icarus-bright/50 transition-colors flex flex-col"
              >
                <div className="relative h-36 overflow-hidden border-b border-icarus-line flex items-center justify-center">
                  <div className="absolute inset-0 halftone opacity-50 group-hover:opacity-80 transition-opacity" />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'radial-gradient(circle at 50% 100%, rgba(43,59,242,0.4) 0%, transparent 65%)' }}
                  />
                  <img
                    src={partner.logo}
                    alt={t(`partners.${partner.key}.name`)}
                    className="relative z-10 h-20 w-20 object-contain rounded-xl border border-white/10 bg-icarus-bg/60 p-1 group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 right-3 chrome-mono text-[9px] px-2 py-1 border border-icarus-bright/40 text-icarus-bright bg-icarus-bg/70">
                    {t(`partners.${partner.key}.badge`)}
                  </span>
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <h3 className="clash-display text-2xl text-white group-hover:text-icarus-bright transition-colors">
                    {t(`partners.${partner.key}.name`)} <span className="text-icarus-bright opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </h3>
                  <p className="text-sm text-icarus-muted leading-relaxed">
                    {t(`partners.${partner.key}.description`)}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
