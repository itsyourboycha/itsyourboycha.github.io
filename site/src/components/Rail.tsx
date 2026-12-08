import { useEffect, useRef, useState } from 'react';
import { site } from '../content';
import { scrollState, scrollToHash, reduced } from '../lib/smooth';

// Fixed left rail: Manila clock, status, scroll readout and a wave meter driven by scroll speed.
export default function Rail() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const depth = useRef<HTMLSpanElement>(null);
  const [time, setTime] = useState(() => clock());

  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext('2d')!;
    let raf = 0, w = 0, h = 0, energy = 0, phase = 0;
    const history: number[] = new Array(64).fill(0);

    const size = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);

    let last = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!w) return;
      if (energy < 0.05 && Math.abs(scrollState.velocity) < 0.5 && now - last < 33) return;
      last = now;
      const v = Math.min(Math.abs(scrollState.velocity) / 40, 1);
      energy += (v - energy) * 0.12;
      phase += 0.05 + energy * 0.4;
      const idle = reduced ? 0.15 : 0.18 + Math.sin(phase * 0.7) * 0.06;
      history.unshift(Math.max(idle, energy) * (0.55 + Math.random() * 0.45));
      history.length = 64;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#012d19';
      const step = h / history.length;
      const mid = w / 2;
      history.forEach((a, i) => {
        const len = Math.max(1, a * (w * 0.42));
        ctx.globalAlpha = 1 - i / history.length;
        ctx.fillRect(mid - len, i * step, len * 2, Math.max(1, step * 0.5));
      });
      ctx.globalAlpha = 1;

      if (depth.current) depth.current.textContent = `${Math.round(scrollState.progress * 100)}% read`;
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <aside className="rail" aria-label="Status">
      <div className="rail__top">
        <span className="rail__v">Manila {time}</span>
        <span className="rail__v rail__v--strong">{site.status}</span>
      </div>
      <span className="rail__v rail__depth" ref={depth}>0% read</span>
      <canvas className="rail__wave" ref={canvas} aria-hidden="true" />
      <button className="rail__buoy" onClick={() => scrollToHash('#top')} aria-label="Back to top">
        <Buoy />
      </button>
    </aside>
  );
}

function clock(): string {
  return new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Manila', hour12: false });
}

export function Buoy({ className = '' }: { className?: string }) {
  return (
    <svg className={`buoy ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="9" />
      <circle cx="20" cy="20" r="15" fill="none" style={{ stroke: 'var(--accent)' }} strokeWidth="9" strokeDasharray="11.78 11.78" />
    </svg>
  );
}
