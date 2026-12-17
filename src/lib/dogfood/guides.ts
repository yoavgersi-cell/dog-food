// Contextual article links for the money pages (reviews, brand hubs, compares).
// Driven by brand data so a new brand or article lands in the right place:
// brand-specific articles first (an article lists the brand's review/brand page
// in its relatedPaths), then articles matched by the brand's formats, then the
// buying-decision guides every brand page benefits from.
import { ARTICLE_BY_SLUG, articlePath, articlesFor } from "@/content/articles";
import type { LinkItem } from "@/components/link-grid";
import type { Brand, Format } from "./brands";

const BY_FORMAT: [Format[], string][] = [
  [["raw-frozen", "freeze-dried"], "is-raw-dog-food-safe"],
  [["freeze-dried", "air-dried", "fresh-dry", "rolled"], "freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food"],
  [["gently-cooked", "baked"], "fresh-vs-kibble"],
  [["topper"], "fresh-dog-food-topper-vs-full-meal"],
];

// Every brand page: how to read its AAFCO line, how much to feed, how to switch.
const EVERY_BRAND = [
  "aafco-statement-feeding-trials-vs-formulated",
  "how-much-fresh-food-to-feed-a-dog",
  "how-to-switch-dog-to-fresh-food",
  "is-fresh-dog-food-worth-it",
];

function slugsFor(b: Brand): string[] {
  const own = [...articlesFor(`/reviews/${b.slug}`), ...articlesFor(`/brands/${b.slug}`)].map((m) => m.slug);
  const byFormat = BY_FORMAT.filter(([fs]) => fs.some((f) => b.formats.includes(f))).map(([, s]) => s);
  return [...own, ...byFormat, ...EVERY_BRAND];
}

const toItems = (slugs: string[], max: number): LinkItem[] =>
  Array.from(new Set(slugs))
    .map((s) => ARTICLE_BY_SLUG.get(s)?.meta)
    .filter((m): m is NonNullable<typeof m> => Boolean(m))
    .slice(0, max)
    .map((m) => ({ href: articlePath(m.slug), label: m.title }));

export const guidesForBrand = (b: Brand, max = 8): LinkItem[] => toItems(slugsFor(b), max);

/** Both brands' specific guides first, interleaved, then the shared ones. */
export function guidesForPair(a: Brand, b: Brand, max = 6): LinkItem[] {
  const x = slugsFor(a);
  const y = slugsFor(b);
  const mixed: string[] = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) mixed.push(...[x[i], y[i]].filter(Boolean));
  return toItems(mixed, max);
}
