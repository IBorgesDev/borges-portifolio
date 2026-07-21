"use client"

import { useEffect, useState } from 'react';

export default function EngineerChrome() {
  const [time, setTime] = useState('');
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date().toLocaleTimeString('pt-BR', {
        timeZone: 'America/Bahia',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setTime(now);
    };
    tick();
    const interval = setInterval(tick, 1000);

    const onMove = (e: MouseEvent) => setCoords({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);

    return () => {
      clearInterval(interval);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-10 py-4 pointer-events-none mix-blend-difference">
      <span className="chrome-mono text-[11px] text-white/70">
        GMT-3 BR {time}
      </span>
      <span className="chrome-mono text-[11px] text-white/70">
        {String(coords.x).padStart(4, '0')} X {String(coords.y).padStart(4, '0')} Y
      </span>
    </div>
  );
}
