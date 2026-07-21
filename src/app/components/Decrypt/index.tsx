"use client"

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@/\\<>[]{}';

function randomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

function scrambled(text: string) {
  return text.split('').map((c) => (c === ' ' ? ' ' : randomChar())).join('');
}

interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  as?: 'span' | 'p' | 'h2' | 'h3';
}

/** Text decodes left-to-right from scrambled characters when scrolled into view. */
export function ScrambleText({
  text,
  className,
  duration = 900,
  delay = 0,
  as: Tag = 'span',
}: ScrambleTextProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 });
  const [display, setDisplay] = useState(() => scrambled(text));
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    let frame: number;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now + delay;
      const elapsed = now - start;

      if (elapsed < 0) {
        setDisplay(scrambled(text));
        frame = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      const revealed = Math.floor(progress * text.length);
      const next = text
        .split('')
        .map((c, i) => {
          if (i < revealed || c === ' ') return c;
          return randomChar();
        })
        .join('');
      setDisplay(next);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, text, duration, delay]);

  return (
    <Tag ref={ref} className={className} aria-label={text} suppressHydrationWarning>
      {display}
    </Tag>
  );
}

interface CountUpValueProps {
  value: string;
  className?: string;
  duration?: number;
  delay?: number;
}

/**
 * Stat value animation: numeric values count up from zero ("4M+" counts 0→4),
 * non-numeric values ("RUST", "E2E") decode with the scramble effect.
 */
export function CountUpValue({
  value,
  className,
  duration = 1400,
  delay = 0,
}: CountUpValueProps) {
  const match = value.match(/^([<>~]?)(\d+)(.*)$/);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 });
  const started = useRef(false);

  const prefix = match?.[1] ?? '';
  const target = match ? parseInt(match[2], 10) : 0;
  const suffix = match?.[3] ?? '';

  const [display, setDisplay] = useState(() => (match ? `${prefix}0${suffix}` : value));

  useEffect(() => {
    if (!match || !inView || started.current) return;
    started.current = true;

    let frame: number;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now + delay;
      const elapsed = now - start;

      if (elapsed < 0) {
        setDisplay(`${prefix}0${suffix}`);
        frame = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      // M/K magnitudes get a decimal while counting (0M → 1.7M → 4M) so short
      // targets still read as motion; plain integers just count up.
      const useDecimal = /^[MK]/.test(suffix) && target < 20;
      const current = progress === 1
        ? String(target)
        : useDecimal
          ? (eased * target).toFixed(1)
          : String(Math.round(eased * target));
      setDisplay(`${prefix}${current}${suffix}`);

      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (!match) {
    return <ScrambleText text={value} className={className} duration={duration} delay={delay} />;
  }

  return (
    <span ref={ref} className={className} aria-label={value} suppressHydrationWarning>
      {display}
    </span>
  );
}
