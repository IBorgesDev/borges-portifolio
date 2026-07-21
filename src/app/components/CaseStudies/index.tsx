"use client"

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { CountUpValue, ScrambleText } from '../Decrypt';

interface CaseData {
  key: string;
  imageSrc: string;
  imageAlt: string;
  tech: string[];
  link?: string;
}

const CASES: CaseData[] = [
  {
    key: 'solvum',
    imageSrc: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
    imageAlt: 'ECG Medical AI',
    tech: ['Python', 'TypeScript', 'Next.JS', 'PostgreSQL', 'AWS', 'Docker'],
    link: 'https://www.solvum.io/',
  },
  {
    key: 'articula',
    imageSrc: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=80',
    imageAlt: 'Articula — Elite Communication Training',
    tech: ['Next.JS', 'TypeScript', 'Python', 'PostgreSQL', 'Docker'],
  },
  {
    key: 'credentech',
    imageSrc: 'https://res.cloudinary.com/dmp8jxp7c/image/upload/v1729954268/mrqbxcb6rer7ktloenig.png',
    imageAlt: 'Credentech',
    tech: ['Next.JS', 'Java', 'Rust', 'Kotlin', 'Flutter', 'Angular', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    key: 'credentotem',
    imageSrc: 'https://res.cloudinary.com/dlxxto4v8/image/upload/v1737472266/WhatsApp_Image_2025-01-21_at_12.07.54_owr2pd.jpg',
    imageAlt: 'CredenTotem',
    tech: ['Java', 'Rust', 'Kotlin', 'Flutter', 'Jetpack Compose', 'PostgreSQL', 'AWS'],
  },
  {
    key: 'axet',
    imageSrc: 'https://forgedcomponents.com/wp-content/uploads/2021/10/oil-refinery-purpose-crude-oil-products.jpg',
    imageAlt: 'Axet Cal Control',
    tech: ['Java', 'Rust', 'Kotlin', 'Jetpack Compose', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    key: 'rythm',
    imageSrc: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&q=80',
    imageAlt: 'Rythm — personal productivity',
    tech: ['Rust', 'Tauri', 'React', 'React Native', 'TypeScript', 'Docker'],
  },
  {
    key: 'airport',
    imageSrc: 'https://res.cloudinary.com/dlxxto4v8/image/upload/c_pad,b_gen_fill,w_670,h_377,ar_16:9/v1737472067/WhatsApp_Image_2025-01-21_at_12.03.46_inxtbb.jpg',
    imageAlt: 'Salvador Bahia Airport Quiz',
    tech: ['Flutter', 'Dart', 'PostgreSQL', 'AWS'],
  },
  {
    key: 'abe',
    imageSrc: 'https://res.cloudinary.com/dmp8jxp7c/image/upload/v1729953387/wauf4i8hrdvbkexcyvh3.png',
    imageAlt: 'ABE Events',
    tech: ['React', 'Node.js', 'TypeScript', 'Tailwind', 'Vercel'],
    link: 'https://abeventos.com/',
  },
];

const STAT_KEYS = ['stat1', 'stat2', 'stat3'] as const;

function CaseRow({ data, index }: { data: CaseData; index: number }) {
  const t = useTranslations(`home.cases.${data.key}`);
  const tCommon = useTranslations('home.cases');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const reversed = index % 2 === 1;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="border-t border-icarus-line py-16 md:py-20"
    >
      <div className="flex items-baseline justify-between mb-8">
        <ScrambleText
          text={`${String(index + 1).padStart(2, '0')} — ${t('meta')}`}
          className="chrome-mono text-[11px] text-icarus-bright"
        />
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="relative group border border-icarus-line overflow-hidden">
          <img
            src={data.imageSrc}
            alt={data.imageAlt}
            className="w-full h-[280px] md:h-[380px] object-cover grayscale-[35%] group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 0 120px rgba(10,10,19,0.75)' }} />
          <span className="absolute top-4 left-4 chrome-mono text-[9px] px-2 py-1 bg-icarus-bg/80 border border-icarus-bright/40 text-icarus-bright">
            {t('badge')}
          </span>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="clash-display text-3xl md:text-5xl text-white leading-tight">
            {t('title')}
          </h3>
          <p className="chrome-mono text-[10px] text-white/50">{t('client')}</p>
          <p className="text-icarus-muted text-base md:text-lg leading-relaxed">
            {t('description')}
          </p>

          <div className="grid grid-cols-3 border border-icarus-line">
            {STAT_KEYS.map((key, i) => (
              <div key={key} className={`flex flex-col gap-1 p-4 ${i < 2 ? 'border-r border-icarus-line' : ''}`}>
                <CountUpValue
                  value={t(`${key}.value`)}
                  delay={i * 150}
                  className="clash-display text-xl md:text-3xl text-white"
                />
                <span className="chrome-mono text-[8px] md:text-[9px] text-icarus-muted leading-tight">{t(`${key}.label`)}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {data.tech.map((tech) => (
              <span key={tech} className="text-[10px] px-2 py-0.5 border border-white/15 text-white/70">
                {tech}
              </span>
            ))}
          </div>

          {data.link && (
            <a
              href={data.link}
              target="_blank"
              rel="noopener noreferrer"
              className="chrome-mono w-fit text-xs px-6 py-3 bg-icarus-blue hover:bg-icarus-bright text-white transition-colors"
            >
              {tCommon('visit')} ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function CaseStudies() {
  return (
    <div className="max-w-6xl mx-auto">
      {CASES.map((data, index) => (
        <CaseRow key={data.key} data={data} index={index} />
      ))}
    </div>
  );
}
