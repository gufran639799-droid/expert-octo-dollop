// Copies the web app into ./www (the folder Capacitor packages into the APK)
import fs from 'node:fs';
fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www', { recursive: true });
for (const f of ['index.html', 'manifest.json', 'sw.js']) fs.copyFileSync(f, 'www/' + f);
fs.cpSync('icons', 'www/icons', { recursive: true });
console.log('www/ ready');
