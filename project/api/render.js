
// Server-side renderer for every page of the site (see the rewrite in vercel.json).
//
// The site is a React app, so the plain HTML file is an empty shell. This function
// fills that shell before it leaves the server:
//   - the right <title>, description, canonical and share-preview tags for the page,
//     so Google, LinkedIn and WhatsApp see them without running JavaScript
//   - the full text of blog posts, and the list of posts on /blogs
//   - a real 404 status for pages that don't exist
// React then starts in the browser and takes over the page exactly as before.

import {
  BLOG_API_URL,
  DEFAULT_IMAGE,
  LOCAL_BLOG_SEO,
  MASTERCLASS_EVENT,
  ORG_ID,
  PAGE_SEO,
  PRODUCT_SEO,
  SERVICE_SEO,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  withBrand,
} from "../src/seo/pages.js";
import { pickRelated } from "../src/seo/related.js";
import { getAuthor } from "../src/seo/authors.js";

const API_TIMEOUT_MS = 5000;

const NOT_FOUND = {
  title: `Page Not Found | ${SITE_NAME}`,
  description: "The page you are looking for could not be found.",
  noindex: true,
};

// Canonical page paths, looked up case-insensitively (React Router ignores case too)
const PAGE_PATHS = new Map(Object.keys(PAGE_SEO).map((path) => [path.toLowerCase(), path]));

// The page shell and the prerendered page text come from api/_generated/site-files.js,
// which the build writes (scripts/prerender.mjs) and Vercel packs into this function.
// So the function always uses files from its own deployment and downloads nothing.
// (Downloading them at runtime caused two outages: Vercel's password-protected deployment
// address returned its login page, and right after a deploy the public address still
// served the previous version.)
let bundled; // undefined = not loaded yet, null = not available
const isAppShell = (html) =>
  typeof html === "string" && html.includes('<div id="root"></div>') && html.includes("/assets/");

async function getBundled() {
  if (bundled === undefined) {
    try {
      const files = await import("./_generated/site-files.js");
      bundled = isAppShell(files.shell) ? files : null;
    } catch {
      bundled = null;
    }
    if (!bundled) console.error("api/_generated/site-files.js missing or invalid: using the fallback");
  }
  return bundled;
}

// Fallback only (e.g. a plain `vite build` without the prerender step): fetch the shell
// from this deployment's own address, as the site did before, but never accept anything
// that isn't the real app shell. No prerendered text is used in this case.
let fetchedTemplate = null;
async function fetchTemplate(origin) {
  if (fetchedTemplate) return fetchedTemplate;
  for (const file of ["shell.html", "index.html"]) {
    try {
      const res = await fetch(`${origin}/${file}`, { signal: AbortSignal.timeout(4000) });
      const html = res.ok ? await res.text() : "";
      if (isAppShell(html)) return (fetchedTemplate = html);
      if (res.ok) console.error(`Ignored ${origin}/${file}: not the app shell`);
    } catch (err) {
      console.error(`Could not fetch ${origin}/${file}:`, err.message);
    }
  }
  throw new Error("Could not load the app shell (shell.html / index.html)");
}

async function getTemplate(origin) {
  const files = await getBundled();
  return files ? { html: files.shell, source: "bundled" } : { html: await fetchTemplate(origin), source: "fetched" };
}

// The site's real menu (header) and footer, taken from a prerendered blog page, so
// blog posts from the blog API and the /blogs list carry the same links as every other page
let chrome; // undefined = not looked up yet
async function getChrome() {
  if (chrome === undefined) {
    chrome = null;
    const files = await getBundled();
    const pages = (files && files.pages) || {};
    const source = pages["/blogs/industry-4-0"] || Object.entries(pages).find(([p]) => p.startsWith("/blogs/"))?.[1] || pages["/"];
    const header = source && source.match(/<header[\s\S]*?<\/header>/);
    const footer = source && source.match(/<footer[\s\S]*?<\/footer>/);
    if (header && footer) chrome = { header: header[0], footer: footer[0] };
    else console.error("Menu/footer not found in the prerendered pages: blog HTML is sent without them");
  }
  return chrome;
}

async function getPrerendered(path) {
  const files = await getBundled();
  return (files && files.pages && files.pages[path.toLowerCase()]) || null;
}

async function fetchJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(API_TIMEOUT_MS) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  return res.json();
}

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const absoluteUrl = (url) => (!url ? DEFAULT_IMAGE : url.startsWith("http") ? url : `${SITE_URL}${url}`);

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

// Blog bodies use simple Markdown: "## " headings, "- " bullet lists and **bold**
function bodyToHtml(body = "") {
  // Everything is escaped, then plain links written in the post (<a href="/...">text</a>, or an
  // https:// address) are turned back into real links. No other HTML is let through.
  const inline = (text) =>
    escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/&lt;a href=&quot;((?:\/|https:\/\/)[^\s<>]*?)&quot;&gt;(.*?)&lt;\/a&gt;/g, (match, href, label) =>
        /&quot;|javascript:/i.test(href) ? match : `<a href="${href}">${label}</a>`
      );
  const html = [];
  let inList = false;
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    const isItem = line.startsWith("- ");
    if (inList && !isItem) {
      html.push("</ul>");
      inList = false;
    }
    if (!line) continue;
    if (line.startsWith("### ")) html.push(`<h3>${inline(line.slice(4))}</h3>`);
    else if (line.startsWith("## ")) html.push(`<h2>${inline(line.slice(3))}</h2>`);
    else if (line.startsWith("# ")) html.push(`<h2>${inline(line.slice(2))}</h2>`);
    else if (isItem) {
      if (!inList) html.push("<ul>");
      inList = true;
      html.push(`<li>${inline(line.slice(2))}</li>`);
    } else html.push(`<p>${inline(line)}</p>`);
  }
  if (inList) html.push("</ul>");
  return html.join("\n");
}

const sortNewestFirst = (posts) =>
  [...posts].sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date));

// Works out what this URL is and what to put in its HTML
// Blog posts that live in the website code, in the same shape as posts from the blog API
const localPostList = () =>
  Object.entries(LOCAL_BLOG_SEO).map(([slug, post]) => ({
    slug,
    title: post.title,
    excerpt: post.description,
    publish_date: post.date,
    tags: post.tags || [],
  }));

async function resolvePage(path) {
  const pagePath = PAGE_PATHS.get(path.toLowerCase());

  if (pagePath === "/blogs") {
    const page = { ...PAGE_SEO[pagePath], path: pagePath };
    try {
      const apiPosts = (await fetchJson(`${BLOG_API_URL}/`)) || [];
      page.posts = sortNewestFirst([...apiPosts, ...localPostList()]);
    } catch (err) {
      console.error("Blog list unavailable:", err.message);
      page.cacheSeconds = 60;
    }
    return page;
  }

  if (pagePath) return { ...PAGE_SEO[pagePath], path: pagePath };

  // Every screen inside the masterclass portal is a real page, kept out of Google
  if (path.toLowerCase().startsWith("/masterportal/")) return { ...PAGE_SEO["/masterportal"], path };

  const [, section, slug, extra] = path.split("/");
  if (!slug || extra !== undefined) return null;

  if (section === "services" && SERVICE_SEO[slug]) return { ...SERVICE_SEO[slug], path };
  if (section === "products" && PRODUCT_SEO[slug]) return { ...PRODUCT_SEO[slug], path };

  if (section === "blogs") {
    const local = LOCAL_BLOG_SEO[slug];
    if (local)
      return {
        title: local.seoTitle,
        description: local.description,
        path: `/blogs/${slug}`,
        type: "article",
        localPost: { title: local.title, publish_date: local.date, author: local.author || SITE_NAME, tags: local.tags },
      };

    try {
      const [post, list] = await Promise.all([
        fetchJson(`${BLOG_API_URL}/${encodeURIComponent(slug)}/`),
        // Only used for "Related articles": the post is still shown if the list fails
        fetchJson(`${BLOG_API_URL}/`).catch(() => []),
      ]);
      if (!post) return null;
      return {
        related: pickRelated(post, [...(Array.isArray(list) ? list : []), ...localPostList()]),
        title: withBrand(post.seo_meta_title || post.title),
        description: post.seo_description || post.excerpt,
        path: `/blogs/${post.slug}`,
        image: post.featured_image,
        type: "article",
        post,
      };
    } catch (err) {
      // Backend slow or down: serve the normal page rather than a false 404
      console.error(`Blog "${slug}" unavailable:`, err.message);
      return { ...PAGE_SEO["/blogs"], path, cacheSeconds: 60 };
    }
  }

  return null;
}

function headTags(page) {
  const url = `${SITE_URL}${page.path}`;
  const image = absoluteUrl(page.image);
  const type = page.type || "website";
  // data-default-seo: the React app removes these once it has added its own copies
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta data-default-seo name="description" content="${escapeHtml(page.description)}" />`,
    `<link data-default-seo rel="canonical" href="${escapeHtml(url)}" />`,
    page.noindex ? `<meta data-default-seo name="robots" content="noindex, follow" />` : "",
    `<meta data-default-seo property="og:type" content="${type}" />`,
    `<meta data-default-seo property="og:site_name" content="${SITE_NAME}" />`,
    `<meta data-default-seo property="og:url" content="${escapeHtml(url)}" />`,
    `<meta data-default-seo property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta data-default-seo property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta data-default-seo property="og:image" content="${escapeHtml(image)}" />`,
    `<meta data-default-seo name="twitter:card" content="summary_large_image" />`,
    `<meta data-default-seo name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta data-default-seo name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<meta data-default-seo name="twitter:image" content="${escapeHtml(image)}" />`,
  ];

  const post = page.post || page.localPost;
  if (post) {
    tags.push(`<meta data-default-seo property="article:published_time" content="${escapeHtml(post.publish_date)}" />`);
    tags.push(jsonLd(blogPosting(post, url, page.description, image)));
  }

  // The website itself (homepage only): lets Google show "Technoviz Automation" as the site name
  if (page.path === "/") tags.push(jsonLd(webSite(), { keep: true }));

  // Home › Section › Page trail for every other indexable page
  const crumbs = !page.noindex && breadcrumbs(page);
  if (crumbs) tags.push(jsonLd(crumbs, { keep: true }));

  // Google event listing for the next masterclass; left out once it is over
  if (page.path === MASTERCLASS_PATH && new Date(MASTERCLASS_EVENT.endDate) > new Date()) {
    // Not marked data-default-seo: the React page has no copy of its own, so this one must stay
    tags.push(jsonLd(masterclassEvent(url, page.description), { keep: true }));
  }

  return tags.filter(Boolean).join("\n    ");
}

const MASTERCLASS_PATH = "/Smart-Manufacturing-AI-Masterclass";

// The company, as a reference to the Organization block in index.html (same @id), with its
// name and URL repeated so each block also works on its own
const organizationRef = () => ({ "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL });

const webSite = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: ["Technoviz", "Technoviz Automation Solutions"],
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
});

// The post's author for structured data: a known author (src/seo/authors.js) as a Person who
// works for the company, the company itself, or just the name as written
function authorData(name) {
  const author = getAuthor(name);
  if (author)
    return {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      image: `${SITE_URL}${author.image}`,
      worksFor: organizationRef(),
      ...(author.profiles.length ? { sameAs: author.profiles } : {}),
    };
  if (!name || name === SITE_NAME) return organizationRef();
  return { "@type": "Person", name };
}

const blogPosting = (post, url, description, image) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description,
  image,
  author: authorData(post.author),
  publisher: { ...organizationRef(), logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } },
  datePublished: post.publish_date,
  ...(post.tags && post.tags.length ? { keywords: post.tags.map((t) => String(t).trim()).join(", ") } : {}),
  mainEntityOfPage: { "@type": "WebPage", "@id": url },
  isPartOf: { "@id": WEBSITE_ID },
});

// Short page name for breadcrumbs: the part of the title before " | ", " – " or " - "
const shortName = (title = "", cutDash = false) => {
  const name = title.split(" | ")[0];
  return cutDash ? name.split(/ [–-] /)[0] : name;
};

const SECTIONS = { services: "Services", products: "Products", blogs: "Blog" };

function breadcrumbs(page) {
  const path = page.path || "";
  if (!path || path === "/" || page.title === NOT_FOUND.title) return null;
  const [, section, slug] = path.split("/");
  const items = [{ name: "Home", url: `${SITE_URL}/` }];
  const key = section && section.toLowerCase();
  if (SECTIONS[key]) {
    items.push({ name: SECTIONS[key], url: `${SITE_URL}/${key}` });
    if (slug) {
      const name = page.post?.title || page.localPost?.title || shortName(page.title, key !== "blogs");
      items.push({ name, url: `${SITE_URL}${path}` });
    }
  } else {
    items.push({ name: shortName(page.title, true), url: `${SITE_URL}${path}` });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

const masterclassEvent = (url, description) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Smart Manufacturing & AI Masterclass – Live Online AI Training",
  description,
  startDate: MASTERCLASS_EVENT.startDate,
  endDate: MASTERCLASS_EVENT.endDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  location: { "@type": "VirtualLocation", url },
  image: [DEFAULT_IMAGE],
  inLanguage: "en-IN",
  organizer: organizationRef(),
  performer: { "@type": "Person", name: "Kapil Khurana" },
  offers: {
    "@type": "Offer",
    url,
    price: MASTERCLASS_EVENT.price,
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
});

// "<" escaped so text inside the JSON can never close the script tag
const jsonLd = (data, { keep = false } = {}) =>
  `<script${keep ? "" : " data-default-seo"} type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

function bylineHtml(name) {
  const author = getAuthor(name);
  return author ? `By ${escapeHtml(author.name)}, ${escapeHtml(author.role)}, ${SITE_NAME}` : escapeHtml(name);
}

function authorBoxHtml(name) {
  const author = getAuthor(name);
  if (!author) return "";
  const links = author.profiles
    .map((url) => ` <a href="${escapeHtml(url)}" rel="noopener">${url.includes("linkedin.") ? "LinkedIn" : "Profile"}</a>`)
    .join("");
  return `<section class="ssr-author">
  <img src="${escapeHtml(author.image)}" alt="${escapeHtml(author.name)}" width="96" height="96" />
  <div><h2>About the author: ${escapeHtml(author.name)}</h2>
  <p class="ssr-meta">${escapeHtml(author.role)}, ${SITE_NAME}</p>
  <p>${escapeHtml(author.bio)}${links}</p></div>
</section>`;
}

function relatedHtml(related) {
  if (!related || !related.length) return "";
  const items = related
    .map((p) => `<li><a href="/blogs/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a></li>`)
    .join("\n    ");
  return `<section class="ssr-related">
  <h2>Related articles</h2>
  <ul>
    ${items}
  </ul>
</section>`;
}

// Readable content shown until React loads; React replaces it on start-up
function bodyContent(page) {
  const content = mainContent(page);
  if (!content || !page.chrome) return content;
  return `<div class="App font-inter">${page.chrome.header}<main>${content}</main>${page.chrome.footer}</div>`;
}

function mainContent(page) {
  if (page.post) {
    const post = page.post;
    return `<article class="ssr">
  <p class="ssr-meta">${escapeHtml(formatDate(post.publish_date))} · ${bylineHtml(post.author)}</p>
  <h1>${escapeHtml(post.title)}</h1>
  <p class="ssr-lead">${escapeHtml(post.excerpt)}</p>
  ${post.featured_image ? `<img src="${escapeHtml(post.featured_image)}" alt="${escapeHtml(post.title)}" width="1200" height="630" />` : ""}
  ${bodyToHtml(post.body)}
  ${authorBoxHtml(post.author)}
  ${relatedHtml(page.related)}
  <p><a href="/blogs">More articles from ${SITE_NAME}</a></p>
</article>`;
  }

  if (page.posts) {
    const items = page.posts
      .map(
        (p) =>
          `<li><a href="/blogs/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a><p>${escapeHtml(p.excerpt)}</p></li>`
      )
      .join("\n    ");
    return `<section class="ssr">
  <h1>Industry 4.0 &amp; Smart Manufacturing Blog</h1>
  <ul>
    ${items}
  </ul>
</section>`;
  }

  return "";
}

const SSR_STYLE = `<style data-default-seo>
      .ssr{max-width:760px;margin:0 auto;padding:96px 20px 48px;font-family:Inter,system-ui,sans-serif;color:#1f2937;line-height:1.7}
      .ssr h1{color:#203f78;font-size:2.25rem;line-height:1.2;margin:0 0 16px}
      .ssr h2{color:#203f78;margin:32px 0 8px}
      .ssr img{width:100%;height:auto;border-radius:12px;margin:16px 0}
      .ssr a{color:#203f78}
      .ssr-meta{color:#6b7280;font-size:.9rem}
      .ssr-lead{font-size:1.15rem;color:#4b5563}
      .ssr ul{padding-left:1.25rem;list-style:disc}
      .ssr-author{display:flex;gap:20px;align-items:flex-start;margin-top:40px;padding:20px;border:1px solid #e5e7eb;border-radius:12px}
      .ssr-author img{width:96px;height:96px;border-radius:50%;margin:0;object-fit:cover}
      .ssr-author h2{margin:0;font-size:1.25rem}
      .ssr-related{margin-top:40px;padding-top:16px;border-top:1px solid #e5e7eb}
    </style>`;

function renderHtml(template, page) {
  // Drop the homepage defaults from index.html and put this page's tags in their place
  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<(meta|link) data-default-seo[^>]*>\s*/g, "")
    .replace("</head>", `    ${headTags(page)}\n  </head>`);

  const content = bodyContent(page);
  if (content) {
    html = html
      .replace("</head>", `    ${SSR_STYLE}\n  </head>`)
      // (function replacement: the HTML may contain "$")
      .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
  } else if (page.prerendered) {
    // The page as the app draws it, built at deploy time (function replacement: the HTML may contain "$")
    html = html.replace('<div id="root"></div>', () => `<div id="root">${page.prerendered}</div>`);
  }
  return html;
}

export default async function handler(req, res) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const protocol = /^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? "http" : "https";
  const origin = `${protocol}://${host}`;
  const requested = new URL(req.url, origin).searchParams.get("path") || "";
  const path = ("/" + requested).replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");

  let template;
  try {
    template = await getTemplate(origin);
    res.setHeader("X-Shell-Source", template.source);
  } catch (err) {
    console.error(err);
    res.statusCode = 502;
    res.end("Temporarily unavailable");
    return;
  }

  let page;
  try {
    page = await resolvePage(path);
  } catch (err) {
    console.error(`Could not render ${path}:`, err);
    page = { ...PAGE_SEO["/"], path: "/", cacheSeconds: 60 };
  }

  const found = Boolean(page);
  if (!found) page = { ...NOT_FOUND, path };
  else if (!page.post && !page.posts) page.prerendered = await getPrerendered(page.path || path);
  else page.chrome = await getChrome();

  res.statusCode = found ? 200 : 404;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  // Cached at Vercel's edge, so most visitors never wait for this function or the blog API
  const seconds = page.cacheSeconds || (found ? 600 : 60);
  res.setHeader("Cache-Control", `public, max-age=0, s-maxage=${seconds}, stale-while-revalidate=86400`);
  res.end(renderHtml(template.html, page));
}
