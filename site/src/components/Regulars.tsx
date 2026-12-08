import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { regulars } from '../content';
import { gsap, reduced } from '../lib/smooth';
import { openLightbox } from '../lib/lightbox';
import Media from './Media';

// Work carousel: native scroll-snap, mouse drag, arrows and keys; the centred card leads, a click on it enlarges.
export default function Regulars() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);
  const people = regulars.people;
  const dragged = useRef(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.rg__big', { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } });
      gsap.fromTo('.rg__card', { x: 200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '.rg__track', start: 'top 85%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = track.current!;
    let raf = 0;
    const update = () => {
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0, bestD = Infinity;
      [...el.children].forEach((child, i) => {
        const card = child as HTMLElement;
        const r = card.getBoundingClientRect();
        const d = (r.left + r.width / 2 - mid) / r.width;
        const a = Math.min(Math.abs(d), 1.6);
        card.style.setProperty('--k', a.toFixed(3));
        card.style.setProperty('--d', Math.max(-1.6, Math.min(1.6, d)).toFixed(3));
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
      });
      setIdx(best);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const goTo = (i: number) => {
    const el = track.current!;
    const n = Math.max(0, Math.min(people.length - 1, i));
    const card = el.children[n] as HTMLElement;
    // Scroll only the track (scrollIntoView would also move the page).
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = track.current!;
    const startX = e.clientX, start = el.scrollLeft;
    dragged.current = false;
    el.classList.add('is-drag');
    const move = (ev: globalThis.PointerEvent) => { const dx = ev.clientX - startX; if (Math.abs(dx) > 3) dragged.current = true; el.scrollLeft = start - dx; };
    const up = (ev: globalThis.PointerEvent) => {
      el.classList.remove('is-drag');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      const dx = ev.clientX - startX;
      if (dragged.current) goTo(idx + (dx < -40 ? 1 : dx > 40 ? -1 : 0));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(idx + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(idx - 1); }
    if (e.key === 'Enter') { e.preventDefault(); enlarge(idx); }
  };

  const enlarge = (i: number) =>
    openLightbox(people.map((m) => ({ src: m.media.src || '', alt: m.media.alt, caption: `${m.name}: ${m.quote}` })), i);

  const follow = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!follow.current) {
      follow.current = {
        x: gsap.quickTo(cursor.current, 'x', { duration: 0.5, ease: 'expo.out' }),
        y: gsap.quickTo(cursor.current, 'y', { duration: 0.5, ease: 'expo.out' }),
      };
    }
    const r = root.current!.getBoundingClientRect();
    follow.current.x(e.clientX - r.left);
    follow.current.y(e.clientY - r.top);
  };

  const p = people[idx];

  return (
    <section className="rg band" id="regulars" ref={root}>
      <div className="rg__head">
        <h2 className="rg__title">
          <span className="rg__mask"><span className="rg__big">{regulars.title}</span></span>
          <span className="scribble">{regulars.scribble}</span>
        </h2>
        <p className="rg__intro">{regulars.intro}</p>
      </div>

      <div className="rg__stage" onPointerMove={onMove}>
        <div className="rg__track" ref={track} tabIndex={0} onKeyDown={onKey} onPointerDown={onDown} aria-label="Portfolio work, use arrow keys to browse and Enter to enlarge">
          {people.map((m, i) => (
            <figure className="rg__card" key={i} onClick={() => { if (dragged.current) return; if (i === idx) enlarge(i); else goTo(i); }} aria-current={i === idx}>
              <Media media={m.media} className={m.media.src?.includes('/gd') ? '' : 'media--fit'} />
            </figure>
          ))}
        </div>
        <span className="rg__cursor" ref={cursor} aria-hidden="true">{p ? 'Drag' : ''}</span>
      </div>

      <div className="rg__foot">
        <div className="rg__who" key={idx}>
          <span className="rg__name">{p.name}</span>
          <span className="rg__quote">{p.quote}</span>
        </div>
        <div className="rg__ctrl">
          <span className="rg__count">{String(idx + 1).padStart(2, '0')} / {String(people.length).padStart(2, '0')}</span>
          <button className="rg__arrow" onClick={() => goTo(idx - 1)} aria-label="Previous piece" disabled={idx === 0}>
            <svg viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19" /></svg>
          </button>
          <button className="rg__arrow" onClick={() => goTo(idx + 1)} aria-label="Next piece" disabled={idx === people.length - 1}>
            <svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
