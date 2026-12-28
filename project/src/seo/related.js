// Picks "related articles" for a blog post. Shared by the page (src/singlepages/blogsinglepage.tsx)
// and the server-rendered HTML (api/render.js), so both always show the same links.
//
// Score: 3 points per shared topic tag + 1 point per shared meaningful word in the title.
// Ties, and any free places when too few posts match, go to the newest posts.

const STOP_WORDS = new Set(
  "the and for with from your into that this what when where which while their them they how why are can has have its more most our than then these those will about across through using used every modern smart industry industrial manufacturing manufacturers factory factories guide complete practical".split(" ")
);

const tagSet = (post) =>
  new Set((post.tags || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean));

const wordSet = (post) =>
  new Set(
    String(post.title || "")
      .toLowerCase()
      .replace(/[^a-z0-9.\s-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !STOP_WORDS.has(w))
  );

const countShared = (a, b) => [...a].filter((x) => b.has(x)).length;

export function pickRelated(current, posts, count = 3) {
  if (!current) return [];
  // Tags that most posts carry (e.g. "Industry 4.0") say nothing about the topic: ignore any
  // tag found on more than a quarter of the posts
  const all = [current, ...(posts || [])].filter(Boolean);
  const df = new Map();
  for (const post of all) for (const t of tagSet(post)) df.set(t, (df.get(t) || 0) + 1);
  const limit = Math.max(2, all.length / 4);
  const tags = new Set([...tagSet(current)].filter((t) => df.get(t) <= limit));
  const words = wordSet(current);
  const seen = new Set([current.slug]);
  const scored = [];
  for (const post of posts || []) {
    if (!post || !post.slug || seen.has(post.slug)) continue;
    seen.add(post.slug);
    const score = 3 * countShared(tags, tagSet(post)) + countShared(words, wordSet(post));
    scored.push({ post, score, time: new Date(post.publish_date || 0).getTime() || 0 });
  }
  scored.sort((a, b) => b.score - a.score || b.time - a.time);
  return scored.slice(0, count).map((s) => s.post);
}
