// Contextual article links for the money pages (reviews, brand hubs, compares).
// Driven by brand data so a new brand or article lands in the right place:
// brand-specific articles first (an article lists the brand's review/brand page
// in its relatedPaths), then articles matched by the brand's formats, then the
// buying-decision guides every brand page benefits from.
import { ARTICLE_BY_SLUG, articlePath, articlesFor } from "@/content/articles";
import type { LinkItem } from "@/components/link-grid";
import type { Brand, Format } from "./brands";
import { bestForPath, type Breed } from "./taxonomy";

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

// Breed hubs: each health tendency on the breed row maps to the indexable
// article that covers it, then size-driven guides (large-breed growth).
const BY_RISK: Record<string, string[]> = {
  "weight-management": ["dog-food-for-weight-loss", "body-condition-score-dog"],
  "joint-health": ["senior-dog-nutrition"],
  allergies: ["dog-food-allergy-elimination-diet"],
  "skin-and-coat": ["dog-food-allergy-elimination-diet"],
  "sensitive-stomach": ["how-to-switch-dog-to-fresh-food"],
  "heart-health": ["grain-free-dog-food-and-dcm"],
  "low-fat": ["fat-in-dog-food"],
  pancreatitis: ["fat-in-dog-food"],
  "lean-muscle": ["how-much-protein-does-a-dog-need"],
  "high-energy": ["how-much-protein-does-a-dog-need"],
  "picky-eater": ["fresh-dog-food-topper-vs-full-meal"],
};

/** The article for one breed risk, if we have one (used inline next to the risk). */
export const riskGuide = (risk: string): LinkItem | null => toItems(BY_RISK[risk] ?? [], 1)[0] ?? null;

export function guidesForBreed(br: Breed, max = 8): LinkItem[] {
  const own = articlesFor(bestForPath(br.slug)).map((m) => m.slug);
  const risks = br.risks.flatMap((r) => BY_RISK[r] ?? []);
  const size = br.size === "large" || br.size === "giant" ? ["fresh-food-for-puppies", "aafco-statement-feeding-trials-vs-formulated"] : ["fresh-food-for-puppies"];
  return toItems([...own, ...risks, "how-much-fresh-food-to-feed-a-dog", ...size, "fresh-vs-kibble"], max);
}

const BY_DEMO: Record<string, string[]> = {
  puppy: ["fresh-food-for-puppies", "aafco-statement-feeding-trials-vs-formulated"],
  "large-breed-puppy": ["fresh-food-for-puppies", "aafco-statement-feeding-trials-vs-formulated"],
  "small-breed-puppy": ["fresh-food-for-puppies", "aafco-statement-feeding-trials-vs-formulated"],
  "pregnant-and-nursing-dog": ["aafco-statement-feeding-trials-vs-formulated", "how-much-protein-does-a-dog-need"],
  "senior-dog": ["senior-dog-nutrition", "body-condition-score-dog"],
  "active-dog": ["how-much-protein-does-a-dog-need", "fat-in-dog-food"],
  "working-dog": ["how-much-protein-does-a-dog-need", "fat-in-dog-food"],
  "indoor-dog": ["dog-food-for-weight-loss", "body-condition-score-dog"],
  "apartment-dog": ["freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food", "unkibble-fresh-dry-dog-food"],
  "picky-eater": ["fresh-dog-food-topper-vs-full-meal", "fresh-vs-kibble"],
  "rescue-dog": ["how-to-switch-dog-to-fresh-food", "body-condition-score-dog"],
  "first-time-owner": ["fresh-dog-food-guide", "how-to-read-a-dog-food-label"],
  budget: ["is-fresh-dog-food-worth-it", "fresh-dog-food-topper-vs-full-meal", "how-much-does-the-farmers-dog-cost", "how-much-does-ollie-cost"],
  "multi-dog-household": ["is-fresh-dog-food-worth-it", "fresh-dog-food-topper-vs-full-meal"],
};

export function guidesForDemographic(slug: string, max = 6): LinkItem[] {
  const own = articlesFor(bestForPath(slug)).map((m) => m.slug);
  return toItems([...own, ...(BY_DEMO[slug] ?? []), "how-much-fresh-food-to-feed-a-dog", "how-to-switch-dog-to-fresh-food"], max);
}
