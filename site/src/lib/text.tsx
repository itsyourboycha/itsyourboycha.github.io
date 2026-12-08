import type { ReactNode } from 'react';

// Splits "plain *accent* words" into word spans; accent words get the `is-accent` class.
export function Words({ text, className = 'w' }: { text: string; className?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  const out: ReactNode[] = [];
  parts.forEach((part, i) => {
    const accent = part.startsWith('*');
    const clean = accent ? part.slice(1, -1) : part;
    clean.split(/(\s+)/).forEach((tok, j) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) out.push(' ');
      else
        out.push(
          <span key={`${i}-${j}`} className={`${className}${accent ? ' is-accent' : ''}`}>
            {tok}
          </span>
        );
    });
  });
  return out;
}

// Splits a line into masked characters for the hero rise.
export function Chars({ text }: { text: string }) {
  return [...text].map((ch, i) => (
    <span className="ch" key={i} aria-hidden="true">
      <span className="ch__in">{ch === ' ' ? ' ' : ch}</span>
    </span>
  ));
}
