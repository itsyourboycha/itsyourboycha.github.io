import { useEffect, useRef } from 'react';
import { createSeam, type SeamVariant } from '../lib/seam';

// Zero-height marker between two sections. `color` must match the next section's background.
export default function Seam({ color, variant = 'boil', seed = 1, parallax = 0.3 }: { color: string; variant?: SeamVariant; seed?: number; parallax?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = createSeam(ref.current!, { color, variant, seed, parallax });
    return () => s.destroy();
  }, [color, variant, seed, parallax]);
  return <div className="seam" ref={ref} aria-hidden="true" />;
}
