# Adding a page or section: checklist

The site sends each page's text in the HTML itself (not only after JavaScript runs), so
Google, Bing and AI tools like ChatGPT and Perplexity can read it. This happens at build
time (`scripts/prerender.mjs`) and is automatic, as long as these rules are followed.

## New page

1. **Route** in `src/App.tsx`: copy an existing line. Pages use `lazyPage(() => import(...))`.
2. **Preload entry** in the `PRELOAD` list in `src/App.tsx` (same file, just below the imports).
   Without it the page still works, it just isn't prerendered (the build log says
   `prerender: skipped ... add to PRELOAD`).
3. **Title and description** in `src/seo/pages.js`: title about 50-60 characters,
   description about 140-160. This gives the page its Google title, its link preview on
   WhatsApp / LinkedIn, **and** turns on prerendering for it.
   Pages that must stay out of Google get `"noindex": true` (they're not prerendered).
4. **Sitemap**: add the address to `STATIC_PAGES` in the backend
   (`websitebackendapp/blogproject/blog/sitemap.py`), push, then on PythonAnywhere run
   `git pull` and click Reload.
5. **One `<h1>`** per page, with the page's main topic in it.

## Writing page / section code

6. **Browser-only code goes inside `useEffect` or event handlers**, never at the top of
   the file or directly in the component body. This covers `window`, `document`,
   `localStorage`, scroll position, screen width.

   ```tsx
   // ❌ breaks prerendering of this page
   const isMobile = window.innerWidth < 768;

   // ✅ fine
   const [isMobile, setIsMobile] = useState(false);
   useEffect(() => setIsMobile(window.innerWidth < 768), []);
   ```
   If this rule is broken the site does **not** break: that one page just loses its text
   for crawlers, and the Vercel build log shows `PRERENDER FAILED for /page`.
7. **Sections that appear on scroll**: write `(inView || IS_PRERENDER) && ...` instead of
   `inView && ...` (`import { IS_PRERENDER } from "../prerender"`). Otherwise crawlers
   never see that section. Visitors still get the scroll animation.
8. **Important text as real text**, not inside images.
9. **Every image gets a meaningful `alt`**, e.g. `alt="OEE dashboard showing machine downtime"`.
10. **Links between pages are real links**: `<Link to="...">` or `<a href="...">`, not a
    button with `onClick={() => navigate(...)}`. Google follows links, not clicks.
11. **Text loaded from an API at runtime is not in the crawler version.** Text written in
    the code or the data files is.

## After it is live

12. Right-click the page, choose "View page source", and search for a sentence of your page.
    If it's there, crawlers can read it.
13. In Google Search Console, use "Request indexing" for the new page.

## How it works (for developers)

- `npm run build` = `vite build`, then a second build of `src/entry-prerender.tsx` for Node,
  then `scripts/prerender.mjs`, which renders every page from `src/seo/pages.js` and writes
  `api/_generated/site-files.js` (page shell + HTML per page; generated, not committed).
- Vercel packs that file into the `api/render.js` function, which puts the page's HTML into
  `<div id="root">`. It never downloads files at runtime (that caused outages before).
- In the browser, `main.tsx` preloads the page's code, then React draws the page as usual
  (`createRoot`, not hydration), replacing the prerendered HTML.
- If prerendering fails, the deploy still succeeds; pages then render in the browser as before.
  The response header `X-Shell-Source: bundled` shows the packed files are in use.
