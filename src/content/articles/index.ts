// Article registry. To publish a new article: add one file next to this one
// exporting `meta` + `Body`, then add it to ARTICLES below (newest first).
import type { ComponentType } from "react";
import type { ArticleMeta } from "./types";
import * as howMuchToFeed from "./how-much-fresh-food-to-feed-a-dog";
import * as readLabel from "./how-to-read-a-dog-food-label";
import * as worthIt from "./is-fresh-dog-food-worth-it";
import * as guide from "./fresh-dog-food-guide";
import * as puppies from "./fresh-food-for-puppies";
import * as grainFreeDcm from "./grain-free-dog-food-and-dcm";
import * as switchToFresh from "./how-to-switch-dog-to-fresh-food";
import * as freshVsKibble from "./fresh-vs-kibble";
import * as rawSafety from "./is-raw-dog-food-safe";
import * as topperVsFull from "./fresh-dog-food-topper-vs-full-meal";
import * as unkibble from "./unkibble-fresh-dry-dog-food";
import * as aafco from "./aafco-statement-feeding-trials-vs-formulated";
import * as calcium from "./calcium-phosphorus-ratio-dog-food";
import * as golden from "./best-fresh-dog-food-for-golden-retrievers";
import * as omega3 from "./omega-3-for-dogs";
import * as pitbulls from "./best-fresh-dog-food-for-pitbulls";
import * as labs from "./best-fresh-dog-food-for-labs";
import * as gsd from "./best-fresh-dog-food-for-german-shepherds";
import * as frenchie from "./best-fresh-dog-food-for-french-bulldogs";
import * as elimination from "./dog-food-allergy-elimination-diet";
import * as weightLoss from "./dog-food-for-weight-loss";
import * as bcs from "./body-condition-score-dog";
import * as senior from "./senior-dog-nutrition";
import * as fat from "./fat-in-dog-food";
import * as ollieCost from "./how-much-does-ollie-cost";
import * as tfdCost from "./how-much-does-the-farmers-dog-cost";
import * as protein from "./how-much-protein-does-a-dog-need";
import * as dryVsFrozen from "./freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food";

export type { ArticleMeta } from "./types";

export interface Article {
  meta: ArticleMeta;
  Body: ComponentType;
}

export const ARTICLES: Article[] = [calcium, golden, omega3, pitbulls, aafco, labs, gsd, frenchie, elimination, weightLoss, bcs, senior, fat, ollieCost, tfdCost, protein, dryVsFrozen, unkibble, topperVsFull, guide, puppies, grainFreeDcm, switchToFresh, rawSafety, freshVsKibble, worthIt, readLabel, howMuchToFeed];

export const ARTICLE_BY_SLUG = new Map(ARTICLES.map((a) => [a.meta.slug, a]));
export const articlePath = (slug: string) => `/articles/${slug}`;

/** Articles relevant to a page path (for "Related guide" links on hubs and spokes). */
export function articlesFor(path: string): ArticleMeta[] {
  return ARTICLES.map((a) => a.meta).filter((m) => m.relatedPaths.some((p) => path === p || path.startsWith(`${p}/`)));
}
