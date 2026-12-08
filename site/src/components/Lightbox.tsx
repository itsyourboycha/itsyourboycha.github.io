import { useEffect, useRef, useState } from 'react';
import { setLightboxHandler, type LbItem } from '../lib/lightbox';
import { scrollState } from '../lib/smooth';

export default function Lightbox() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<LbItem[]>([]);
  const [i, setI] = useState(0);

  useEffect(() => {
    setLightboxHandler((list, at) => { setItems(list); setI(at); dlg.current?.showModal(); scrollState.lenis?.stop(); });
    const d = dlg.current!;
    const onClose = () => scrollState.lenis?.start();
    d.addEventListener('close', onClose);
    return () => { setLightboxHandler(null); d.removeEventListener('close', onClose); };
  }, []);

  const n = items.length;
  const go = (k: number) => setI((v) => (v + k + n) % n);
  const it = items[i];

  return (
    <dialog className="lb" ref={dlg} aria-label="Image viewer" onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
      {it && (
        <div className="lb__box">
          <img src={it.src} alt={it.alt} />
          <div className="lb__bar">
            <p>{it.caption}</p>
            {n > 1 && <span className="lb__n">{i + 1} / {n}</span>}
            {n > 1 && <button className="pill" type="button" onClick={() => go(-1)}>Previous</button>}
            {n > 1 && <button className="pill" type="button" onClick={() => go(1)}>Next</button>}
            <button className="pill pill--accent" type="button" onClick={() => dlg.current?.close()} autoFocus>Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}
