import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { site } from '../content';
import { gsap, scrollState, scrollToHash, reduced, onScroll } from '../lib/smooth';
import { Buoy } from './Rail';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => onScroll((e) => setHidden(e.scroll > window.innerHeight * 0.6 && e.direction > 0)), []);

  useEffect(() => {
    const lenis = scrollState.lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    const el = overlay.current;
    if (!el) return;
    const links = el.querySelectorAll('.menu__link');
    if (open) {
      gsap.set(el, { visibility: 'visible' });
      gsap.fromTo(el, { clipPath: 'circle(0% at calc(100% - 60px) 40px)' }, { clipPath: 'circle(150% at calc(100% - 60px) 40px)', duration: reduced ? 0 : 0.9, ease: 'expo.inOut' });
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.35 });
    } else {
      gsap.to(el, { clipPath: 'circle(0% at calc(100% - 60px) 40px)', duration: reduced ? 0 : 0.7, ease: 'expo.inOut', onComplete: () => { gsap.set(el, { visibility: 'hidden' }); } });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToHash(href), 350);
  };

  return (
    <>
      <header className="hdr">
        <a href="#top" className={`hdr__mark${hidden ? ' is-hidden' : ''}`} onClick={(e) => go(e, '#top')} aria-label={`${site.name}, home`}>
          <Buoy />
          <span>{site.wordmark[0]}<br />{site.wordmark[1]}</span>
        </a>
        <div className="hdr__right">
          <a className="pill pill--accent" href={site.cta.href} onClick={(e) => go(e, site.cta.href)}>{site.cta.label}</a>
          <button className={`pill pill--menu${open ? ' is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu">
            <span className="pill__dots" aria-hidden="true"><i /><i /></span>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      <div className="menu" id="menu" ref={overlay} aria-hidden={!open} data-lenis-prevent>
        <nav className="menu__nav">
          {site.nav.map((n) => (
            <a key={n.href} href={n.href} className="menu__row" onClick={(e) => go(e, n.href)} tabIndex={open ? 0 : -1}>
              <span className="menu__link">{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <span>{site.place}</span>
          <span>{site.status} · GMT+8</span>
        </div>
      </div>
    </>
  );
}
