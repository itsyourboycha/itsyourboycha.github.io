import { useEffect, useLayoutEffect, useRef } from 'react';
import { contact, site } from '../content';
import { gsap, scrollState, reduced } from '../lib/smooth';
import { Buoy } from './Rail';
import ContactForm from './ContactForm';

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ct__q .ct__in', { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.3, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.ct__q', start: 'top 80%' } });
      if (!reduced) {
        const st = { trigger: '.ct__quote', start: 'top bottom', end: 'top top', scrub: true };
        gsap.fromTo(document.querySelector('.ff'), { '--lift': 0 }, { '--lift': 1, ease: 'none', scrollTrigger: st });
        gsap.fromTo('.ct__lift', { yPercent: -45 }, { yPercent: 0, ease: 'none', scrollTrigger: st });
      }
      gsap.fromTo('.ct__wave path', { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.ct__mail', start: 'top 90%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = strip.current!;
    let x = 0, raf = 0, on = false;
    const loop = () => {
      if (!on) return;
      const half = el.scrollWidth / 2;
      const boost = Math.min(Math.abs(scrollState.velocity) * 0.25, 14);
      x -= (0.6 + boost) * (scrollState.direction || 1);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([en]) => {
      on = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(loop);
    });
    io.observe(el.parentElement!);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const words = Array.from({ length: 6 }, () => contact.marquee);

  return (
    <footer className="ct" id="contact" ref={root}>
      <div className="ct__quote band">
        <div className="ct__lift">
          <blockquote className="ct__q">
            {contact.quote.map((l) => <span className="ct__mask" key={l}><span className="ct__in">{l}</span></span>)}
          </blockquote>
          <span className="ct__by">{contact.quoteBy}</span>
        </div>
      </div>

      <div className="ct__main band">
        <p className="ct__say">
          Say hi at{' '}
          <a className="ct__mail" href={`mailto:${contact.email}`}>
            {contact.email}
            <svg className="ct__wave" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1000" strokeDasharray="1000" d="M2 12 Q 27 2 52 12 T 102 12 T 152 12 T 202 12 T 252 12 T 302 12 T 352 12 T 402 12 T 452 12 T 502 12 T 552 12 T 598 12" />
            </svg>
          </a>
        </p>

        <div className="ct__split">
          <div className="ct__formwrap">
            <span className="ct__label">Send a message</span>
            <ContactForm />
          </div>
          <div className="ct__side">
            {contact.blocks.map((b) => (
              <div className="ct__block" key={b.label}>
                <span className="ct__label">{b.label}</span>
                {b.lines.map((l) => (l.href ? <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener">{l.label}</a> : <span key={l.label}>{l.label}</span>))}
              </div>
            ))}
            <ul className="ct__social">
              {contact.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="ct__strip" aria-hidden="true">
        <div className="ct__track" ref={strip}>
          {[...words, ...words].map((w, i) => (
            <span key={i}>{w}<Buoy /></span>
          ))}
        </div>
      </div>

      <div className="ct__legal band">
        <span>{contact.legal}</span>
        <span>{site.place}</span>
      </div>
    </footer>
  );
}
