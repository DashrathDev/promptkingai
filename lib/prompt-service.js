import { cache } from "react";
import { latestPerCategory } from "./hero-slides.mjs";
import { categories } from "@/data/categories";
import { lessons } from "@/data/category-lessons";
import promptSeo from "@/data/prompt-seo.json";
import { held, redirects, edits } from "@/data/library-review";
import { parseContent, publicRecord } from "./prompt-content.mjs";

const seoById = new Map(promptSeo.map((entry) => [entry.id, entry]));
const api = "https://royalprompts.online";
const categoryById = new Map(categories.map((c) => [c.id, c]));
const pageSize = 50;

async function apiFetch(path) {
  const response = await fetch(api + "/api/web" + path, {
    next: { revalidate: path.startsWith("/prompts?") ? 60 : 3600 },
    headers: { Accept: "application/json" },
  });
  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error("Prompt service returned HTTP " + response.status);
  return response.json();
}

function record(p) {
  const edit = edits[p.id];
  const notes = seoById.get(p.id);
  const category = categoryById.get(p.category_id);
  const title = (notes?.title || p.title || "").trim();
  const description = (
    edit?.description ||
    notes?.description ||
    p.description ||
    ""
  )
    .replace(/^Description:\s*/i, "")
    .trim();
  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "prompt";
  let img;
  try {
    img = new URL(p.image_url, api);
  } catch {
    return null;
  }
  if (img.origin !== api || !img.pathname.startsWith("/uploads/images/"))
    return null;
  return {
    id: p.id,
    slug: slug + "-" + p.id,
    title,
    description,
    image: img.href,
    imageAlt: title + " visual reference",
    category: category?.slug || "",
    categoryName: category?.name || "Explore",
    featured: !!p.is_featured,
    createdAt: p.created_at,
    tags: [],
    indexable: edit?.index ?? notes?.index ?? false,
  };
}

// All public surfaces use the same filtered set. The API omits prompt bodies
// on cards, so editorial holds are applied using stable record IDs.
const catalog = cache(async () => {
  const page = (n) => apiFetch("/prompts?page=" + n + "&limit=" + pageSize);
  const first = await page(1);
  if (!first?.items) throw new Error("Prompt catalog unavailable");
  const pages = first.pages || Math.ceil(first.total / pageSize) || 1;
  const all = [...first.items];
  for (let n = 2; n <= pages; n += 4) {
    const batch = await Promise.all(
      Array.from({ length: Math.min(4, pages - n + 1) }, (_, i) => page(n + i)),
    );
    for (const res of batch) {
      if (!res?.items) throw new Error("Prompt catalog incomplete");
      all.push(...res.items);
    }
  }
  const seen = new Set(),
    result = [];
  for (const p of all) {
    if (!publicRecord(p, held) || redirects[p.id] || seen.has(p.id)) continue;
    // Validate new arrivals before showing them in the feed.
    if (!seoById.has(p.id) && !edits[p.id]) {
      const detail = await getPrompt(p.id);
      if (!detail) continue;
    }
    const card = record(p);
    if (card) {
      seen.add(p.id);
      result.push(card);
    }
  }
  return result;
});

export async function listPrompts({
  category,
  query = "",
  sort = "latest",
  limit,
  offset = 0,
} = {}) {
  const items = (await catalog()).filter(
    (p) =>
      (!category || category === p.category) &&
      (!query ||
        [p.title, p.description, p.category]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())),
  );
  if (sort === "featured")
    items.sort((a, b) => Number(b.featured) - Number(a.featured));
  return {
    items: items.slice(offset, limit ? offset + limit : undefined),
    total: items.length,
  };
}

export const getPrompt = cache(async (slug) => {
  const rawId = slug.match(/([a-f0-9]{24})$/i)?.[1].toLowerCase();
  const id = redirects[rawId] || rawId;
  if (!id || held.has(id)) return null;
  const p = await apiFetch("/prompts/" + id);
  if (!publicRecord(p, held) || !p.content?.trim()) return null;
  const card = record(p);
  if (!card) return null;
  const edit = edits[id],
    notes = seoById.get(id);
  let body = edit?.prompt || p.content;
  if (id === "6a798d2326d17bc559f66c7d")
    body = body.replace(/\*?\s*\*5:7 ratio\*/i, "");
  if (id === "6ae32759176abafe76a8cd9d")
    body = body.replace(/Reference Image 3/gi, "Reference Image 2");
  const parsed = parseContent(body);
  if (!parsed.prompt) return null;
  const about = card.description;
  const lesson =
    lessons[card.category]?.id === id ? lessons[card.category] : null;
  return {
    ...card,
    ...parsed,
    about,
    metaDescription:
      about.length > 158
        ? about.slice(0, 155).replace(/\s+\S*$/, "") + "…"
        : about || card.title,
    styleNotes: edit?.styleNotes || notes?.styleNotes,
    tips: edit?.tips || notes?.tips,
    variants: edit?.variants ?? lesson?.variants,
    fixes: edit?.fixes ?? lesson?.fixes,
  };
});

export async function getRelatedPrompts(p, limit = 4) {
  const cards = (await catalog()).filter((x) => x.id !== p.id);
  return [
    ...cards.filter((x) => x.category === p.category),
    ...cards.filter((x) => x.category !== p.category),
  ].slice(0, limit);
}
export async function getPromptSlugs() {
  return (await catalog()).filter((p) => p.indexable).map((p) => p.slug);
}

// Use the same reviewed, public records as the prompt library.
export async function getHeroSlides() {
  return latestPerCategory(await catalog());
}
