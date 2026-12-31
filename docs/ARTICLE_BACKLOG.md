# Daily article backlog

A scheduled task writes one article a day from this list. Each run takes the
**first unchecked topic**, writes and verifies it, ticks it here (`[x]` + slug
+ date) in the same commit, and opens a PR. **Nothing is merged or published
until the site owner approves it.**

## Rules every article must pass (from docs/BLUEPRINT.md §1)

- **Voice:** "The Unbiased Canine Nutrition Analyst" - analytical, transparent,
  decisive, warm. "We" for the team, "you"/"your dog" for the reader.
- **Every H2 is a question people actually search**, answered in its first
  sentence (<= 30 words).
- **Numbers over adjectives:** >= 1 hard data point per 150 words, always with
  its basis (% DM, % as-fed, g/1,000 kcal, kcal/kg, lb with kg on first use).
- **Never invent data.** Use src/lib/nutrition.ts (RER/MER, dry matter,
  g/1,000 kcal, AAFCO constants) and well-established public rules (AAFCO, FDA,
  WSAVA, NRC). No brand prices or nutrient values unless verified in
  src/lib/dogfood/brands.ts. Illustrative examples must be labelled as such.
- **Real statistics only.** Every statistic (survey %, study result,
  prevalence, recall count) must name its source, year and URL in the
  article's Sources section, and must have been read from that source during
  the run. If the source can't be opened, leave the statistic out - never
  quote a number from memory. Formula results (RER/MER, dry matter) and
  AAFCO/FDA thresholds count as verified.
- **Quality bar:** if the article isn't clearly better than the top Google
  results for its topic, don't open the PR - report why instead.
- **Health language:** "supports", "is formulated for". Never "treats",
  "cures", "prevents". Conditions needing prescription diets must say so.
- **Banned filler:** "in today's world", "when it comes to", "look no further",
  "game-changer", "it's important to note", "at the end of the day",
  "furry friend", "fur baby", "pupper", "doggo".
- **Sentences:** median <= 20 words; paragraphs <= 4 sentences.
- **Length (owner rule, 2026-11-11):** short. 800-1,200 words of body text
  (excluding the answer box, takeaways, FAQs and sources); about 6-8 sections.
  Lead with tables over paragraphs. Stop when the data runs out; never pad.
- **Provider cards (owner rule, 2026-11-11):** every article includes 1-2
  inline provider cards via `<ArticleBrandCard slug="..." />`
  (`src/components/article-brand-card.tsx`; it renders the chart card with
  no rank number). Pick the brand(s) the article is about, or the best fit
  among the 7 for the reader's situation. Place one mid-article after a
  section and one near the end, never between a heading and its answer.
- **Structure:** `meta` (seoTitle <= 60 chars, description 140-160 chars,
  direct answer, 3-4 key takeaways, 3-5 FAQs, relatedPaths) + `Body` with
  >= 2 tables and >= 8 internal links to existing routes (reviews, brands,
  compare, best-for, diets, ingredients, other articles).
- **Cross-link:** add one contextual link to the new article from at least one
  existing article.

## Topics (in order)

- [x] How much fresh food should I feed my dog? - `how-much-fresh-food-to-feed-a-dog` (2026-11-02)
- [x] How to read a dog food label - `how-to-read-a-dog-food-label` (2026-11-03)
- [x] Is fresh dog food worth it? - `is-fresh-dog-food-worth-it` (2026-11-04)
- [x] Fresh vs kibble: what actually changes for your dog - `fresh-vs-kibble` (2026-11-05)
- [x] Is raw dog food safe? Pathogens, handling and who should avoid it - `is-raw-dog-food-safe` (2026-11-05)
- [x] How to switch your dog to fresh food (10-day plan) - `how-to-switch-dog-to-fresh-food` (2026-11-07)
- [x] Grain-free dog food and DCM: what the FDA investigation found - `grain-free-dog-food-and-dcm` (2026-11-08)
- [x] Fresh food for puppies: AAFCO growth rules and calorie needs - `fresh-food-for-puppies` (2026-11-09)
- [x] Fresh food toppers vs full fresh meals: how to split calories - `fresh-dog-food-topper-vs-full-meal` (2026-11-10)
- [x] Freeze-dried vs air-dried vs fresh-frozen dog food - `freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food` (2026-11-11)
- [x] How much protein does a dog need? (per 1,000 kcal explained) - `how-much-protein-does-a-dog-need` (2026-11-12)
- [x] How much does The Farmer's Dog cost? Per day, week and month - `how-much-does-the-farmers-dog-cost` (2026-11-13)
- [x] How much does Ollie cost per month? - `how-much-does-ollie-cost` (2026-11-14)
- [x] Fat in dog food: how much is too much? - `fat-in-dog-food` (2026-11-16)
- [x] Senior dog nutrition: calories, protein and joints - `senior-dog-nutrition` (2026-11-17)
- [x] Body condition score: how to tell if your dog is overweight - `body-condition-score-dog` (2026-11-18)
- [x] Dog food for weight loss: the calorie math that works - `dog-food-for-weight-loss` (2026-11-20)
- [x] Food allergies in dogs: how an elimination diet works - `dog-food-allergy-elimination-diet` (2026-11-26)
- [ ] Novel proteins: duck, venison, rabbit and kangaroo compared (blocked: needs fdc.nal.usda.gov / api.nal.usda.gov; still blocked 2026-12-24 and 2026-12-31)
- [x] Omega-3 for dogs: EPA, DHA and fish oil explained - `omega-3-for-dogs` (2026-12-24; sources read via NCBI PMC API)
- [x] Calcium and phosphorus: why the ratio matters for puppies - `calcium-phosphorus-ratio-dog-food` (2026-12-31)
- [ ] What "human-grade" dog food really means
- [x] Feeding trials vs "formulated to meet": AAFCO statements decoded - `aafco-statement-feeding-trials-vs-formulated` (2026-12-17)
- [ ] Large-breed puppy feeding: growth, calcium and bone health
- [ ] Small-breed dog nutrition: calorie density and hypoglycemia
- [ ] Homemade dog food vs fresh delivery: completeness risks
- [ ] Mixing kibble and fresh food without overfeeding
- [ ] Dog treats and the 10% rule
- [ ] Storing and thawing fresh dog food safely
- [ ] Taurine and heart health in dogs
- [ ] Fiber for dogs: stool quality, satiety and anal glands
- [ ] Probiotics and prebiotics in dog food: what the evidence says
- [ ] Hydration: how fresh food's moisture changes water intake
