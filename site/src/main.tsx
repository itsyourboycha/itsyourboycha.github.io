import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';

import '@fontsource/big-shoulders-display/700';
import '@fontsource/big-shoulders-display/800';
import '@fontsource/big-shoulders-display/900';
import '@fontsource/schibsted-grotesk/400';
import '@fontsource/schibsted-grotesk/500';
import '@fontsource/schibsted-grotesk/700';
import '@fontsource/schibsted-grotesk/800';
import '@fontsource/space-mono/400';
import '@fontsource/space-mono/700';
import '@fontsource/permanent-marker/400';
import './styles/fonts.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/hero.css';
import './styles/manifesto.css';
import './styles/sessions.css';
import './styles/regulars.css';
import './styles/club.css';
import './styles/contact.css';

import App from './App';

// No StrictMode: the scroll motion attaches to the rendered page once.
createRoot(document.getElementById('root')!).render(<App />);
