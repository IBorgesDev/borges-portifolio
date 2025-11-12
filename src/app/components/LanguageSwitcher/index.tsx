"use client"

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);

  const switchLocale = (newLocale: string) => {
    startTransition(() => {
      const currentPath = pathname.replace(`/${locale}`, '');
      router.push(`/${newLocale}${currentPath}`);
      setIsOpen(false);
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-zinc-800/50 to-zinc-900/50 border border-zinc-700/50 hover:border-zinc-600/50 transition-all duration-300"
        disabled={isPending}
      >
        <span className="text-white font-medium uppercase">{locale}</span>
        <svg
          className={`w-4 h-4 text-white transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 w-32 rounded-lg bg-zinc-900/95 border border-zinc-700/50 overflow-hidden z-50">
          <button
            onClick={() => switchLocale('pt')}
            className={`w-full px-4 py-2 text-left hover:bg-zinc-800/50 transition-colors ${
              locale === 'pt' ? 'bg-zinc-800/50 text-white' : 'text-zinc-400'
            }`}
          >
            🇧🇷 Português
          </button>
          <button
            onClick={() => switchLocale('en')}
            className={`w-full px-4 py-2 text-left hover:bg-zinc-800/50 transition-colors ${
              locale === 'en' ? 'bg-zinc-800/50 text-white' : 'text-zinc-400'
            }`}
          >
            🇺🇸 English
          </button>
        </div>
      )}
    </div>
  );
}
