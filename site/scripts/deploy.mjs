// Put the built page at the repo root (../), which GitHub Pages serves.
import { cpSync, rmSync, existsSync } from 'node:fs';
if (existsSync('../assets')) rmSync('../assets', { recursive: true });
cpSync('dist/assets', '../assets', { recursive: true });
cpSync('dist/index.html', '../index.html');
console.log('Copied dist/index.html and dist/assets to the site root.');
