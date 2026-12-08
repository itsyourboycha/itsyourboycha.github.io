// The site's images live in ../img (served by GitHub Pages); copy them in for dev and build.
import { cpSync } from 'node:fs';
cpSync('../img', 'public/img', { recursive: true });
