"use client"

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useTransition } from 'react';

const NAV_ITEMS = [
  { key: 'work', target: 'work-section' },
  { key: 'imaginus', target: 'imaginus-section' },
  { key: 'contact', target: 'contact-section' },
] as const;

export default function SiteHeader() {
  const locale = useLocale();
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (newLocale: string) => {
    if (newLocale === locale) return;
    startTransition(() => {
      const currentPath = pathname.replace(`/${locale}`, '');
      router.push(`/${newLocale}${currentPath}`);
    });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-10 py-5 mix-blend-difference">
      <a
        href="#"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className="chrome-mono text-sm md:text-base font-bold text-white tracking-[0.2em]"
      >
        ICARUS<span className="text-icarus-bright">.DEV</span>
      </a>
      <nav className="flex items-center gap-4 md:gap-8">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            onClick={() => scrollTo(item.target)}
            className="chrome-mono hidden sm:block text-[11px] md:text-xs text-white/80 hover:text-white transition-colors"
          >
            {t(item.key)}
          </button>
        ))}
        <button
          onClick={() => switchLocale(locale === 'pt' ? 'en' : 'pt')}
          disabled={isPending}
          className="chrome-mono text-[11px] md:text-xs text-white/80 hover:text-white transition-colors"
        >
          LANG[{locale}]
        </button>
      </nav>
    </header>
  );
}
