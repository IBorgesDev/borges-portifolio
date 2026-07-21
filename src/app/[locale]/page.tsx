"use client"

import { useTranslations } from 'next-intl';

import SiteHeader from "../components/SiteHeader";
import EngineerChrome from "../components/EngineerChrome";
import HeroIcarus from "../components/HeroIcarus";
import StatsStrip from "../components/StatsStrip";
import ImpactSection from "../components/ImpactSection";
import ImaginusSection from "../components/ImaginusSection";
import OrgsCarousel from "../components/OrgsCarousel";
import CaseStudies from "../components/CaseStudies";
import ContactForm from "../components/ContactForm";
import { ScrambleText } from "../components/Decrypt";
import MarqueeStrip from "../components/MarqueeStrip";

const MARQUEE_ITEMS = [
  "ICARUS™",
  "SOFTWARE ENGINEERING",
  "4M+ MONTHLY USERS",
  "IMAGINUS™",
  "ROBLOX EXPERIENCES",
  "MEDICAL AI",
  "CRITICAL SYSTEMS",
  "BRAZIL → GLOBAL",
];

export default function Home() {
  const t = useTranslations('home');

  return (
    <div className="w-full bg-icarus-bg">
      <SiteHeader />
      <EngineerChrome />

      <HeroIcarus />

      <MarqueeStrip items={MARQUEE_ITEMS} />

      <StatsStrip />

      <ImpactSection />

      <section id="orgs-section" className="py-24 px-6 md:px-10 border-t border-icarus-line">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <p className="chrome-mono text-[11px] text-icarus-bright text-center">
            <ScrambleText text={t('orgsTitle')} />
          </p>
          <OrgsCarousel />
        </div>
      </section>

      <section id="work-section" className="py-32 px-6 md:px-10 border-t border-icarus-line">
        <div className="max-w-6xl mx-auto flex flex-col gap-4 mb-8">
          <p className="chrome-mono text-[11px] text-icarus-bright">
            <ScrambleText text={t('work.kicker')} />
          </p>
          <h2 className="clash-display text-4xl md:text-6xl text-white leading-tight">
            {t('work.title').split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </h2>
        </div>
        <CaseStudies />
      </section>

      <ImaginusSection />

      <MarqueeStrip items={MARQUEE_ITEMS} />

      <section id="contact-section" className="py-32 px-6 md:px-10 border-t border-icarus-line">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 mb-12">
          <p className="chrome-mono text-[11px] text-icarus-bright">
            <ScrambleText text={t('contact.kicker')} />
          </p>
          <h2 className="clash-display text-4xl md:text-6xl text-white text-center">
            {t('contact.title')}
          </h2>
        </div>
        <div className="flex justify-center">
          <ContactForm />
        </div>
      </section>

      <footer className="border-t border-icarus-line py-8 px-6 md:px-10 mb-0 md:mb-12">
        <p className="chrome-mono text-[10px] text-white/40 text-center">
          {t('footer.rights')} — {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
