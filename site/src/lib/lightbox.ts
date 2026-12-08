// Tiny event bus so any component can open the image viewer.
export interface LbItem { src: string; alt: string; caption?: string }
type Fn = (items: LbItem[], index: number) => void;
let handler: Fn | null = null;
export const setLightboxHandler = (fn: Fn | null) => { handler = fn; };
export const openLightbox = (items: LbItem[], index = 0) => handler?.(items, index);
