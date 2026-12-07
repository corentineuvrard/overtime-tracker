// Copies the web app into www/, the folder Capacitor packages into the Android app.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
const files = ['index.html', 'chart.umd.min.js', 'manifest.webmanifest', 'sw.js', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of files) cpSync(f, `www/${f}`);
console.log(`www/ ready (${files.length} files)`);
