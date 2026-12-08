import { useLayoutEffect, useRef } from 'react';
import { hero } from '../content';
import { gsap, ScrollTrigger, reduced } from '../lib/smooth';
import { Chars } from '../lib/text';
import Media from './Media';

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
      tl.fromTo('.hero__frame', { clipPath: 'inset(14% 10% 14% 10% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: reduced ? 0 : 1.4, ease: 'expo.inOut' }, 0)
        .fromTo('.hero__media', { scale: 1.3 }, { scale: 1.06, duration: reduced ? 0 : 2, ease: 'expo.out' }, 0)
        .fromTo('.hero__title .ch__in', { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.03 }, 0.55)
        .fromTo('.hero__scribble', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power2.inOut' }, 1.1)
        .fromTo('.hero__swash path', { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, 1.6)
        .fromTo('.hero__bar > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 0.9);

      if (!reduced) {
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom top', pin: true, pinSpacing: false });
        gsap.to('.hero__frame', { scale: 0.9, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__title', { yPercent: -18, scale: 0.92, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__bar', { opacity: 0, y: -40, ease: 'none', scrollTrigger: { ...st, end: '40% top' } });
        gsap.fromTo('.hero__dim', { opacity: 0 }, { opacity: 0.7, ease: 'none', scrollTrigger: st });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__frame">
        <Media media={hero.media} className="hero__media" eager />
        <div className="hero__tint" />
        <div className="hero__shade" />
      </div>
      <div className="hero__dim" aria-hidden="true" />

      <h1 className="hero__title" aria-label={`${hero.lines.join(' ')} ${hero.scribble}`}>
        {hero.lines.map((l) => (
          <span className="hero__line" key={l}><Chars text={l} /></span>
        ))}
        <span className="hero__scribble" aria-hidden="true">
          {hero.scribble}
          <svg className="hero__swash" viewBox="0 0 300 30" preserveAspectRatio="none">
            <path d="M4 20 C 60 6, 120 28, 180 14 S 270 8, 296 16" pathLength="400" strokeDasharray="400" />
          </svg>
        </span>
      </h1>

      <div className="hero__bar">
        <div className="hero__next">
          <span className="hero__k">{hero.next.label}</span>
          <span className="hero__when">{hero.next.when}</span>
        </div>
        <div className="hero__temp">
          <span className="hero__deg">{hero.stat.value}</span>
          <span className="hero__k">{hero.stat.label}</span>
        </div>
      </div>
    </section>
  );
}
