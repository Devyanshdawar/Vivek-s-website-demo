# Atelier Demo Studio — Wedding Portfolio & Booking Website Template

Editorial, mobile-first portfolio and conversion website demo for a cinematic wedding films and photography studio, built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis smooth scrolling, and Framer Motion.

> **Tagline:** *"Illuminating emotions, brightening memories."*

---

## Quick Start

```bash
npm install
npm run dev
```

Production build & run:

```bash
npm run build
npm run start
```

---

## Single-File Editing (`src/data/siteConfig.json`)

Every piece of text, pricing, package detail, phone/WhatsApp number, social link, film embed URL, testimonial, FAQ, SEO metadata, and image list lives in **`src/data/siteConfig.json`**. You do not need to touch React components to customize the site.

### 1. Swapping Your Logo
1. Place your studio logo file (`.png`, `.svg`, or `.webp`, black on white) in `public/assets/logo/`, for example `public/assets/logo/studio-logo.png`.
2. In `src/data/siteConfig.json`, update:
   ```json
   "logoImageSrc": "/assets/logo/studio-logo.png",
   "useCustomLogoImage": true
   ```
   *(The preloader uses an inline SVG stroke-draw camera crest + script wordmark so it draws cleanly on first visit.)*

### 2. Swapping Photos (Zero Stock Images)
1. Export your photos as **WebP** or **AVIF** (recommended max width `1600px` for hero/covers, `1200px` for gallery/collage).
2. Drop them inside `public/assets/photos/` (served automatically at `/assets/photos/...`).
3. Update the matching `"src"`, `"width"`, `"height"`, and `"alt"` entries in `src/data/siteConfig.json`:
   - Hero photo: `hero.photo` (or set `hero.videoSrc` to `/assets/photos/hero-loop.mp4` for a muted looping film hero)
   - Story Collage: `storyCollage.items`
   - Masonry Gallery: `gallery.items`
   - Film Posters: `films.items[].posterSrc`
   - Love Stories: `loveStories.items[].coverSrc` and `gallery`
   - Founder Portrait: `about.portrait`
   - Social 6-Tile Strip: `instagramStrip.tiles`
   - Open Graph Share Image: `seo.ogImage` (`1200x630`)

### 3. Updating Prices, City & Stats
Update placeholders in `src/data/siteConfig.json`:
- `brand.name`, `brand.city`, `brand.email`, `brand.whatsappNumberRaw`, `brand.whatsappDisplay`, `brand.instagramHandle`
- `stats` (`value`: enter a real integer or `null` for `[__]`)
- `packages.tiers[].startingPrice`, `hours`, `editedPhotos`, `filmOrReel`, `deliveryTime`
- `testimonials.items` (replace demo slots with verified client quotes and set `"isPlaceholder": false`)

### 4. Connecting Wedding Films (YouTube / Instagram)
In `films.items[]` and `loveStories.items[]`, replace `embedUrl` with a valid embed URL:
- **YouTube**: `https://www.youtube.com/embed/YOUR_VIDEO_ID`
- **Instagram Reel**: `https://www.instagram.com/reel/REEL_CODE/embed`

Films stay as lightweight poster images until a visitor clicks **Play**.

### 5. Enabling the Contact Form (Formspree or Web3Forms)
In `src/data/siteConfig.json` under `"contactForm"`:
- **Formspree**: Set `"provider": "formspree"` and `"endpoint": "https://formspree.io/f/your_id"`.
- **Web3Forms**: Set `"provider": "web3forms"` and `"web3formsAccessKey": "your-access-key"`.

### 6. Enabling Analytics (GA4 / Plausible)
In `src/data/siteConfig.json` under `"analytics"`:
- Set `"ga4MeasurementId": "G-XXXXXXXXXX"` and/or `"plausibleDomain": "yourdomain.com"`.

---

## Deploying to Vercel or Netlify

1. Push this repository to GitHub/GitLab.
2. Import into **Vercel** or **Netlify** (`npm run build`).
3. Once your domain is connected, update `seo.siteUrl` in `src/data/siteConfig.json` so `sitemap.xml`, `robots.txt`, Open Graph tags, and `LocalBusiness` JSON-LD point to your live URL.
