# Arvind Editing Hub — Website

Multi-page static website (HTML + CSS + JS). Build step nahi chahiye, Vercel pe seedha deploy hota hai.

## Pages
- `index.html` — Home (hero, services, **packages & pricing tabs**, why me, process, portfolio preview, FAQ, enquiry form)
- `services.html` — saari services ka overview
- `youtube-video-editing.html`, `reels-shorts-editing.html`, `motion-graphics.html`, `thumbnails-graphic-design.html`, `ai-video-generation.html`, `travel-destination-content.html` — har service ka alag page + uske packages
- `pricing.html` — saare packages ek jagah + custom package + FAQ
- `portfolio.html`, `about.html`, `contact.html`, `404.html`

## Kahan kya badalna hai
1. **`assets/config.js`** — WhatsApp number (`919876543210` format), email, YouTube/Instagram link, portfolio videos.
2. **`assets/packages.js`** — saare packages ke naam, price, features. Yahan badlo, Home + Packages + Service pages sab me automatically update ho jayega. (`featured: true` = "MOST POPULAR" badge.)
3. **Logo** — `assets/logo.png` (transparent PNG, white text wala). Nahi mila to `assets/logo.svg` dikhta hai.
4. **Domain** — sab files me `https://arvind-editing-hub.vercel.app` hai. Apna URL aane par Find & Replace in all files (robots.txt aur sitemap.xml me bhi).

## Vercel pe deploy
GitHub repo import karo, Framework Preset: **Other**, Build/Output khali. Ya CLI: `npm i -g vercel && vercel --prod`.

## Deploy ke baad
- Google Search Console me `sitemap.xml` submit karo.
- Social preview: `assets/og-image.png`.

## Local preview
`npx serve .`
