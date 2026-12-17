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

// Diet & health hubs: the indexable article that covers each diet or condition.
const RAW = ["is-raw-dog-food-safe"];
const DRIED = ["freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food"];
const FRESH = ["fresh-dog-food-guide", "fresh-vs-kibble", "is-fresh-dog-food-worth-it"];
const DCM = ["grain-free-dog-food-and-dcm"];
const ALLERGY = ["dog-food-allergy-elimination-diet"];
const WEIGHT = ["dog-food-for-weight-loss", "body-condition-score-dog"];
const SWITCH = ["how-to-switch-dog-to-fresh-food"];
const BY_DIET: Record<string, string[]> = {
  raw: RAW, barf: RAW, "prey-model-raw": RAW, "keto-style": RAW,
  "freeze-dried": [...DRIED, ...RAW], "air-dried": DRIED, dehydrated: DRIED, frozen: DRIED,
  "fresh-dry": ["unkibble-fresh-dry-dog-food", ...DRIED],
  fresh: FRESH, "gently-cooked": FRESH,
  "human-grade": ["how-to-read-a-dog-food-label"], organic: ["how-to-read-a-dog-food-label"],
  "grain-free": DCM, "grain-inclusive": DCM, "dcm-concerns": DCM, "heart-health": DCM,
  "limited-ingredient": ALLERGY, "single-protein": ALLERGY, "novel-protein": ALLERGY, "elimination-diet": ALLERGY,
  allergies: ALLERGY, "food-allergies": ALLERGY, "environmental-allergies": ALLERGY, "itchy-skin": ALLERGY,
  "skin-and-coat": ALLERGY, "ear-infections": ALLERGY, "yeast-infections": ALLERGY,
  "high-protein": ["how-much-protein-does-a-dog-need"], "lean-muscle": ["how-much-protein-does-a-dog-need"],
  "high-energy": ["how-much-protein-does-a-dog-need", "fat-in-dog-food"],
  "low-fat": ["fat-in-dog-food"], pancreatitis: ["fat-in-dog-food"], "low-calorie": WEIGHT,
  "weight-loss": WEIGHT, "weight-management": WEIGHT, hypothyroidism: WEIGHT,
  "weight-gain": ["body-condition-score-dog", "how-much-fresh-food-to-feed-a-dog"],
  "fresh-topper": ["fresh-dog-food-topper-vs-full-meal"], "mixed-feeding": ["fresh-dog-food-topper-vs-full-meal"],
  "transitioning-to-fresh": SWITCH, "sensitive-stomach": SWITCH, gas: SWITCH, diarrhea: SWITCH, vomiting: SWITCH,
  "subscription-vs-retail": ["how-much-does-the-farmers-dog-cost", "how-much-does-ollie-cost"],
  "homemade-vs-fresh-delivery": ["aafco-statement-feeding-trials-vs-formulated", "is-fresh-dog-food-worth-it"],
  "joint-health": ["senior-dog-nutrition", ...WEIGHT], arthritis: ["senior-dog-nutrition", ...WEIGHT],
  "hip-dysplasia": ["fresh-food-for-puppies", ...WEIGHT], "kidney-support": ["senior-dog-nutrition"],
  "brain-health": ["senior-dog-nutrition"], "hypoglycemia-prone": ["fresh-food-for-puppies"],
};

export function guidesForDiet(slug: string, max = 6): LinkItem[] {
  const own = articlesFor(`/diets/${slug}`).map((m) => m.slug);
  return toItems([...(BY_DIET[slug] ?? []), ...own, "how-to-read-a-dog-food-label", "how-much-fresh-food-to-feed-a-dog"], max);
}
