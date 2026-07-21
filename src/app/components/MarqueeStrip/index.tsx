"use client"

interface MarqueeStripProps {
  items: string[];
}

/**
 * Infinite horizontal scrolling strip of mono labels separated by blue markers.
 * Repeats the item list 4x: the marquee scrolls exactly one repetition's width
 * (25%) per loop, so extra copies keep the strip full on wide viewports where
 * a single duplicate would run out before the loop resets.
 */
export default function MarqueeStrip({ items }: MarqueeStripProps) {
  const sequence = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden border-y border-icarus-line py-4 select-none">
      <div className="animate-marquee flex w-max items-center gap-8">
        {sequence.map((item, i) => (
          <span key={i} className="chrome-mono text-[11px] text-white/50 flex items-center gap-8 whitespace-nowrap">
            {item}
            <span className="text-icarus-bright">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
