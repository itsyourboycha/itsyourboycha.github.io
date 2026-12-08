import { useLayoutEffect, useRef } from 'react';
import { manifesto } from '../content';
import { gsap, reduced } from '../lib/smooth';
import { Words } from '../lib/text';
import Media from './Media';

const LAND = [
  { x: -17, y: -6, r: -9, w: 1, ar: '4 / 5' },
  { x: 14, y: 4, r: 7, w: 0.9, ar: '3 / 4' },
  { x: -4, y: 9, r: -3, w: 1.1, ar: '1 / 1' },
  { x: 22, y: -10, r: 12, w: 0.8, ar: '4 / 5' },
  { x: -24, y: 12, r: 5, w: 0.85, ar: '3 / 4' },
  { x: 3, y: -4, r: -13, w: 1, ar: '5 / 4' },
];

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.mf__text .w', { color: 'var(--ghost)' }, {
        color: (_i: number, el: Element) => (el.classList.contains('is-accent') ? 'var(--accent)' : 'var(--ink)'),
        stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.mf__text', start: 'top 80%', end: 'bottom 45%', scrub: reduced ? false : 0.6 },
      });

      const cards = gsap.utils.toArray<HTMLElement>('.mf__card');
      root.current!.querySelectorAll<HTMLImageElement>('.mf__card img').forEach((img) => img.decode?.().catch(() => {}));
      const vw = () => (window.innerWidth / 100) * (window.innerWidth < 700 ? 0.55 : 1);
      const vh = () => window.innerHeight / 100;
      cards.forEach((c, i) => {
        const l = LAND[i % LAND.length];
        gsap.set(c, { xPercent: -50, yPercent: -50, x: () => l.x * vw(), y: () => window.innerHeight, rotate: l.r * 3, force3D: true });
      });
      if (reduced) {
        cards.forEach((c, i) => gsap.set(c, { y: LAND[i % LAND.length].y * vh(), rotate: LAND[i % LAND.length].r }));
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
        scrollTrigger: {
          trigger: '.mf__stage', start: 'top top', end: () => `+=${cards.length * 0.6 * window.innerHeight}`,
          pin: true, scrub: 0.8, invalidateOnRefresh: true,
        },
      });
      cards.forEach((c, i) => {
        const l = LAND[i % LAND.length];
        tl.fromTo(c, { y: () => window.innerHeight * 0.75, x: () => (l.x * 0.4) * vw(), rotate: l.r * 3 - (i % 2 ? 20 : -20) },
          { y: () => l.y * vh(), x: () => l.x * vw(), rotate: l.r, duration: 1 }, i * 0.75);
        if (i > 0) tl.to(cards.slice(0, i).map((x) => x.querySelector('.mf__shade')), { opacity: (k: number) => Math.min(i - k, 4) * 0.06, duration: 1, ease: 'none' }, i * 0.75);
      });
      tl.to('.mf__big', { scale: 0.88, opacity: 0.5, duration: cards.length * 0.75, ease: 'none' }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="mf" ref={root} id="about">
      <div className="band mf__intro">
        <p className="mf__text"><Words text={manifesto.text} /></p>
      </div>
      <div className="mf__stage">
        <p className="mf__big" aria-hidden="true">
          {manifesto.pileTitle.map((l) => <span key={l}>{l}</span>)}
        </p>
        {manifesto.photos.map((p, i) => (
          <figure className="mf__card" key={i} style={{ width: `calc(clamp(150px, 22vw, 360px) * ${LAND[i % LAND.length].w})`, aspectRatio: LAND[i % LAND.length].ar, zIndex: i + 1 }}>
            <Media media={p} eager />
            <span className="mf__shade" aria-hidden="true" />
          </figure>
        ))}
      </div>
    </section>
  );
}
