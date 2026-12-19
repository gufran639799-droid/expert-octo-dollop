# INDIAN UPVC & GLASS — Billing App (Sale • Quotation • Purchase • Sizer)

Ye poora app ek hi `index.html` mein hai. **Internet ki zaroorat nahi** — CSS, icons, PDF/Image banane ka code sab andar hai.

## Is folder mein kya hai
| File / Folder | Kaam |
|---|---|
| `index.html` | Poora app (Sale, Quotation, Purchase, UPVC Calculator, Aluminium Sizer, Item Catalog, A4 PDF/Image share) |
| `manifest.json` | App ka naam, rang, icons (phone par "Install app" ke liye) |
| `sw.js` | Offline cache (service worker) |
| `icons/` | App icons (PNG), maskable icons, favicon, apple icon, logo |
| `assets/` | APK ke icon + splash banane ke liye 1024px images |
| `data/empty-backup.json` | Khaali backup ka namuna (Restore ka format dekhne ke liye) |
| `package.json`, `capacitor.config.json`, `scripts/` | Android APK banane ke liye (Capacitor) |
| `.github/workflows/build-apk.yml` | GitHub par bina PC ke APK banane ka workflow |

## 1) Sabse aasan: seedha chalayein
`index.html` ko phone/PC ke browser (Chrome) mein kholein. Bas.

## 2) Phone par app ki tarah install (PWA) — recommended
1. Folder ko kisi free HTTPS hosting par daalein: **Netlify Drop** (app.netlify.com/drop — folder drag karein) ya **GitHub Pages**.
2. Phone ke Chrome mein link kholein → menu → **"Install app" / "Add to Home screen"**.
3. Ab ye icon ke saath app ki tarah khulega, offline bhi chalega.

> HTTPS par chalne se PDF/Image **Share** (WhatsApp, Gmail...) phone ki share sheet se seedha hota hai.
> `file://` ya http par share sheet nahi aati — tab file download hoti hai aur modal mein link bhi dikhta hai.

## 3) APK banana
### Raasta A — PWABuilder (sabse aasan, PC ki zaroorat nahi)
1. Upar (2) ke hisaab se app HTTPS par host karein.
2. https://www.pwabuilder.com par link daalein → **Package for stores → Android** → APK/AAB download.
(Ye Chrome engine par chalta hai, isliye PDF/Image share aur download bilkul browser jaise kaam karte hain.)

### Raasta B — GitHub se APK (bina Android Studio)
1. Is poore folder ko ek naye GitHub repository mein upload karein.
2. Repository → **Actions → Build Android APK → Run workflow**.
3. 5-10 minute baad **Artifacts → IUG-Billing-debug-apk** download karein, phone mein install karein.
*(Ye workflow yahan test nahi ho saka — pehli baar error aaye to log bhej dein.)*

### Raasta C — Apne PC par (Node 18+ aur Android Studio chahiye)
```
npm install
npm run android:add      # android project + icons + plugins
npm run android:open     # Android Studio khulega → Build → Build APK
```
Baad mein `index.html` badalne par: `npm run android:sync`.

APK ke andar PDF/Image **Share** → Android share sheet; **Download** → Documents folder
(agar Android permission na de to apne aap share sheet khul jati hai — wahan se "Save to Drive/Files" chunein).

> Koi bhi "website to APK" converter jo sirf WebView banata hai, usme blob download kaam nahi karta — upar ke 3 raaste use karein.

## Data kahan save hota hai? (Backup zaroor lein)
* Saara data phone/browser ki **local storage** mein save hota hai (bills, party, rates, catalog, calculator settings).
* **Company Details → Data Backup** se `IUG_backup_YYYY-MM-DD.json` download karein. Naye phone/browser mein **Restore file** se wapas aa jata hai.
* Browser ka "Clear data / Clear cache" ya app uninstall karne par data mit jata hai — isliye hafte mein ek baar backup lein (app 7 din baad yaad bhi dilata hai).

## Aluminium Sizer — dhyan dein
Cutting deductions (frame/shutter/glass) common thumb-rule values hain. Aapki section ke hisaab se **"Cutting deductions"** mein badlein, aur pehle ek sample window kaat kar check karein. Weight/kg-m Jindal catalogue ke section codes se aata hai.
