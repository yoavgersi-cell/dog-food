# Breed guide backlog (Monday slot)

Owner decision (2026-11-28): **SEO first.** Breed guides are written in order of
search demand, one per week in the **Monday** deep-article slot (Thursday stays
on `docs/ARTICLE_BACKLOG.md`). Nothing is merged without the owner's approval.

## How the order was set (2026-11-28)

Paid keyword volumes are not available to us (Ahrefs plan and Keyword Tool guest
access return no breed-level volume). The order below uses Google Autocomplete
(US), which ranks suggestions by search popularity:

- **"fresh dog food for …", "best fresh dog food for …", "raw dog food for …":**
  French Bulldog is the only breed in the top 10 of all three. Cane Corso also
  appears for "raw dog food for …".
- **"best dog food for [letter]":** breeds that rank #1 for their letter, ahead of
  generic topics, carry the most demand. #1 for its letter: Boston Terrier (b),
  Chihuahua (c), English Bulldog (e), French Bulldog (f), German Shepherd (g),
  Husky (h), Miniature Schnauzer (m), Rottweiler (r), Toy Poodle (t),
  Yorkie (y). #2: Australian Shepherd, Cane Corso, Golden Retriever (behind
  German Shepherd), Labs, Pit Bulls, Jack Russell.
- Every breed below also has its own "fresh dog food for [breed]" autocomplete
  suggestion, so fresh-food intent exists for each.

Re-check the order when Search Console data for breed queries is available
(Windsor connection pending).

## Rules for every breed guide

- Follows the deep-article rule in the scheduled task: 1,500-2,500 words,
  8-12 question H2s, at least 4 data tables, competitor gap research first.
- **Top 3 block mid-page:** `<TopProviders title="What are the best fresh dog
  foods for [Breed]s?" notes={{...}} />` from `src/components/top-providers.tsx`
  (overall top 3 from our ranking, owner decision 2026-11-28). Each `notes` line
  must tie the brand to this breed with a verified fact (calories for the
  breed's weight range, portioning, protein options) - no invented claims.
- One `<ArticleBrandCard slug="..." />` near the end (no rank), the brand most
  relevant to the breed after the top-3 block.
- Slug: `best-fresh-dog-food-for-<breed-plural>` (e.g.
  `best-fresh-dog-food-for-french-bulldogs`), matching the search query.
- `relatedPaths` must include the breed hub `bestForPath("<breed-slug>")`, so the
  hub page links to the guide ("Full guide" callout + Related guides).
- Breed facts (weight range, health risks) come from sources read during the run
  (breed clubs, veterinary sources, peer-reviewed studies). Calories come from
  `src/lib/nutrition.ts` using the breed's weight range in
  `src/lib/dogfood/taxonomy.ts`. Health language: "supports", never
  "treats/cures/prevents".
- Link to at least 2 existing articles from the guide, and add a link to the
  guide from at least 2 related existing pages.

## Queue (in order)

- [x] French Bulldog - `best-fresh-dog-food-for-french-bulldogs` (2026-11-30)
- [x] German Shepherd - `best-fresh-dog-food-for-german-shepherds` (2026-12-07)
- [ ] Golden Retriever - `best-fresh-dog-food-for-golden-retrievers` (blocked 2026-12-14: no reachable Golden-specific vet study; needs journals.plos.org for Kent et al. 2018; host allowed 2026-12-21, so Golden is next)
- [x] Labrador Retriever - `best-fresh-dog-food-for-labs` (2026-12-14, written ahead of Golden)
- [x] Pit Bull (American Pit Bull Terrier) - `best-fresh-dog-food-for-pitbulls` (2026-12-21, PR awaiting owner approval)
- [ ] Siberian Husky - `best-fresh-dog-food-for-huskies`
- [ ] Goldendoodle - `best-fresh-dog-food-for-goldendoodles`
- [ ] Dachshund - `best-fresh-dog-food-for-dachshunds`
- [ ] Cane Corso - `best-fresh-dog-food-for-cane-corsos`
- [ ] Boston Terrier - `best-fresh-dog-food-for-boston-terriers`
- [ ] Chihuahua - `best-fresh-dog-food-for-chihuahuas`
- [ ] English Bulldog - `best-fresh-dog-food-for-english-bulldogs`
- [ ] Australian Shepherd - `best-fresh-dog-food-for-australian-shepherds`
- [ ] Rottweiler - `best-fresh-dog-food-for-rottweilers`
- [ ] Yorkshire Terrier - `best-fresh-dog-food-for-yorkies`
- [ ] Shih Tzu - `best-fresh-dog-food-for-shih-tzus`
- [ ] Miniature Schnauzer - `best-fresh-dog-food-for-mini-schnauzers`
- [ ] Boxer - `best-fresh-dog-food-for-boxers`
- [ ] Beagle - `best-fresh-dog-food-for-beagles`
- [ ] Pembroke Welsh Corgi - `best-fresh-dog-food-for-corgis`
