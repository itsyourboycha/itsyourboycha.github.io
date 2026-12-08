import { useEffect } from 'react';
import { initSmooth, ScrollTrigger } from './lib/smooth';
import Rail from './components/Rail';
import Header from './components/Header';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Mosaic from './components/Mosaic';
import Sessions from './components/Sessions';
import Regulars from './components/Regulars';
import Club from './components/Club';
import Fifty from './components/Fifty';
import Contact from './components/Contact';
import Seam from './components/Seam';
import Lightbox from './components/Lightbox';

export default function App() {
  useEffect(() => {
    const stop = initSmooth();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    // Images without fixed sizes change heights as they load; re-measure once everything is in.
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    return stop;
  }, []);

  return (
    <>
      <Rail />
      <Header />
      <main className="page">
        <Hero />
        <Manifesto />
        <Mosaic />
        <Sessions />
        <Seam color="#012d19" variant="boil" seed={3} />
        <Regulars />
        <Seam color="#f6f3ea" variant="boil" seed={11} />
        <Club />
        <Fifty />
        <Contact />
      </main>
      <Lightbox />
    </>
  );
}
