# Kairo Omakase Cambodia Landing Page

Luxury one-page restaurant website built with Astro and Tailwind CSS.

## 1. Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## 2. Replace Restaurant Details

Most editable content lives in:

- `src/pages/index.astro`
- Restaurant name, phone, email, address, social links: the `restaurant` object
- Signature dishes: the `dishes` array
- Menu blocks: the `menus` array
- SEO and schema: the `<head>` section and `schema` object

Also update:

- `astro.config.mjs` site URL
- `public/robots.txt`
- `public/sitemap.xml`

## 3. Replace Images And Video

Images live in `public/images/`.

Recommended replacement filenames:

- `hero-poster.webp`
- `og-image.webp`
- `about-room.webp`
- `private-dining.webp`
- `chef.webp`
- `dish-01.webp` to `dish-06.webp`
- `gallery-01.webp` to `gallery-08.webp`

The hero video lives at:

- `public/videos/hero.mp4`

Keep the same filenames to avoid changing code.

## 4. Deploy To Cloudflare Pages

1. Push the project to GitHub.
2. In Cloudflare Pages, choose **Create a project**.
3. Connect the GitHub repository.
4. Set build command:

```bash
npm run build
```

5. Set output directory:

```bash
dist
```

6. Deploy.

The same build command and output directory work for Netlify and Vercel.
