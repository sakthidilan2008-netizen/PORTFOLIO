# Your Name — Portfolio

A premium, animated personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

## 1. Run it locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
cd portfolio
npm install
npm run dev
```

Open **http://localhost:5173** — it will also open automatically.

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## 2. Folder structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── 404.html
│   ├── resume.pdf        ← add your resume here
│   └── og-image.png      ← add a 1200×630 social preview image here
├── src/
│   ├── components/       ← one file per section (Hero, About, Projects, ...)
│   ├── hooks/useTheme.js ← dark/light mode logic
│   ├── data.js           ← ALL your content lives here
│   ├── App.jsx           ← composes every section
│   ├── main.jsx
│   └── index.css
├── index.html             ← page <title>, meta tags, fonts
├── tailwind.config.js     ← color palette, fonts, animations
└── package.json
```

## 3. Customize your content (the important part)

Open **`src/data.js`**. Every piece of text on the site — your name, bio, education,
skills, projects, experience, achievements, research, testimonials, and contact info —
lives in that one file as plain JS objects/arrays. Replace every `[placeholder]` with
your real information. You should not need to touch any component file just to update text.

- **Resume**: drop a PDF at `public/resume.pdf` (already wired to the download buttons).
- **Avatar / project images**: drop image files into `public/` and reference them,
  e.g. `avatar: '/avatar.jpg'` or `image: '/projects/my-project.png'` in `data.js`.
- **Social preview image**: add `public/og-image.png` (1200×630px recommended).

## 4. Customize the design

- **Colors, fonts, animations** → `tailwind.config.js`. The current palette is an
  indigo/violet accent (`#5B5FEF`) with a teal signal color (`#2FD9C6`) on a near-black
  or off-white background, paired with Space Grotesk (display), Inter (body), and
  JetBrains Mono (labels/data).
- **Page title & meta description** → `index.html`.
- **Section order** → reorder the component list in `src/App.jsx`.
- **Nav links** → `nav` array in `src/data.js`.

## 5. Wire up the contact form

The form in `src/components/Contact.jsx` currently opens the visitor's email client
(`mailto:`) — no backend needed, but it's not seamless. For a proper inbox-delivered
form, swap the `handleSubmit` function for one of:

- **[Formspree](https://formspree.io)** — POST the form data to your Formspree endpoint, no backend required.
- **[EmailJS](https://www.emailjs.com)** — send email directly from the browser via their SDK.
- Your own serverless function (Vercel/Netlify functions) if you want full control.

## 6. Deployment

Any static host works since this builds to plain HTML/CSS/JS.

**Vercel**
```bash
npm i -g vercel
vercel
```

**Netlify**
```bash
npm run build
# drag the generated `dist/` folder into Netlify's dashboard, or:
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**GitHub Pages**
```bash
npm run build
# push the contents of dist/ to a `gh-pages` branch, or use the gh-pages package
```

Before deploying, update:
- `public/robots.txt` and `public/sitemap.xml` — replace `your-domain.com` with your real domain.
- `index.html` — Open Graph URL/image if you want rich link previews on LinkedIn/Twitter.

## 7. SEO checklist

- [x] Descriptive `<title>` and meta description (edit in `index.html`)
- [x] Open Graph tags for social sharing
- [x] `robots.txt` + `sitemap.xml`
- [ ] Add real Open Graph image (`public/og-image.png`)
- [ ] Update `sitemap.xml`/`robots.txt` with your live domain once deployed
- [ ] Add Google Search Console once live
- [ ] Consider server-rendering (Next.js) if SEO of individual project/blog pages matters — this is a single-page app, so all content is on one URL

## 8. Performance notes

- Fonts are loaded from Google Fonts via `<link>` — for best performance, consider
  self-hosting fonts with `@fontsource` once you finalize your type choices.
- Images: use `.webp` where possible and keep hero/project images under ~200KB.
- Framer Motion animations respect `prefers-reduced-motion` (see `src/index.css`).
- Run `npm run build` and check the output size; Vite will warn if any chunk is large.

## 9. Future improvements to consider

- **Multi-page routing** (React Router) if you want dedicated URLs per project or blog post — needed for real SEO on individual posts.
- **Markdown-powered blog**: load `.md` files from a `/content` folder with a library like `gray-matter` + `react-markdown`, instead of the current hardcoded `blogPosts` array.
- **CMS integration** (e.g. Contentful, Sanity) if you want to update content without touching code.
- **Analytics**: drop in a Plausible/Umami/GA snippet in `index.html` once you have a domain.
- **Testimonial/logo carousel** with autoplay if you collect more than a few quotes.
- **i18n** if you want the site in multiple languages.

## 10. Tech stack

- [React 18](https://react.dev)
- [Vite](https://vitejs.dev) — dev server & build tool
- [Tailwind CSS](https://tailwindcss.com) — styling
- [Framer Motion](https://www.framer.com/motion/) — animations
- [Lucide React](https://lucide.dev) — icons

---

Built with real placeholders, not fabricated achievements — replace every
`[bracketed]` value in `src/data.js` with your actual information before publishing.
