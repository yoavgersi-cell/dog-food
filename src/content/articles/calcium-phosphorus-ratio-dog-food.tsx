import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { RANKED_BRANDS, getBrand, type Brand } from "@/lib/dogfood/brands";
import { bestForPath, dietPath, ingredientPath } from "@/lib/dogfood/taxonomy";
import { AAFCO, dryMatter, gramsPer1000kcal, kcalPerDayForLb } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table, fmt } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read on 2026-12-31; papers via the NCBI PMC/PubMed API, brand labels on the brands' own pages).
const DODD = "https://pmc.ncbi.nlm.nih.gov/articles/PMC8388700/"; // Dodd, Shoveller, Fascetti et al. 2021, Animals: AAFCO/FEDIAF growth table
const LAUTEN = "https://pubmed.ncbi.nlm.nih.gov/12118666/"; // Lauten et al. 2002, Am J Vet Res: Great Dane puppies (abstract)
const ATWAL = "https://pmc.ncbi.nlm.nih.gov/articles/PMC8234157/"; // Atwal et al. 2021, Animals: high-calcium diet in adult beagles
const KAZ = "https://pmc.ncbi.nlm.nih.gov/articles/PMC7664208/"; // Kazimierska et al. 2020, Molecules: minerals in 30 dry dog foods
const PEDRINELLI = "https://pmc.ncbi.nlm.nih.gov/articles/PMC6736975/"; // Pedrinelli, Zafalon et al. 2019, Sci Rep: home-prepared diets
const LOPEZ = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13700775/"; // López-Alonso et al. 2026, Animals: systematic review of mineral adequacy
const TAL = "https://pmc.ncbi.nlm.nih.gov/articles/PMC5731398/"; // Tal, Parr, MacKenzie, Verbrugghe 2018, Can Vet J: case report
const VARNEY = "https://pmc.ncbi.nlm.nih.gov/articles/PMC8499136/"; // Varney, Watson, Coon 2021, J Anim Sci: conference abstract
const RB = "https://redbarn.com/products/air-dried-beef-recipe-dog-food";
const MB = "https://maxbone.com/products/freeze-dried-raw-beef-recipe";

// AAFCO dog food nutrient profiles (dry matter %), as reproduced in Dodd et al. (2021), Tables 1-2.
const GROWTH = { caMin: 1.2, caMax: 2.5, caMaxLarge: AAFCO.largeBreedGrowthCaMaxDM, pMin: 1.0, pMax: 1.6 };
const ADULT = { caMin: 0.5, caMax: 2.5, pMin: 0.4, pMax: 1.6 };
// AAFCO profiles assume 4,000 kcal ME per kg dry matter, so g per 1,000 kcal = DM % x 2.5.
const per1000 = (dmPct: number) => dmPct * 2.5;

const b = (slug: string) => getBrand(slug) as Brand;
const RED = b("redbarn");
const MAX = b("maxbone");
const rn = RED.nutrition!;
const mn = MAX.nutrition!;
const redCaP = (rn.calciumPct ?? 0) / (rn.phosphorusPct ?? 1);
const PUPPY_LB = [10, 20, 40, 60];
const puppyKcal = (lb: number) => kcalPerDayForLb(lb, "puppy-older");
const covers = (s: string | null) => {
  if (!s) return "Not verified";
  if (/except for growth of large size/i.test(s)) return "No: excludes large-breed growth";
  if (/including (the )?growth of large size/i.test(s)) return "Yes";
  return "All life stages; large-breed growth not named";
};

export const meta: ArticleMeta = {
  slug: "calcium-phosphorus-ratio-dog-food",
  title: "Calcium to Phosphorus Ratio in Dog Food (2026): Why It Matters for Puppies",
  seoTitle: "Calcium to Phosphorus Ratio in Dog Food: Puppy Guide (2026)",
  description:
    "Calcium to phosphorus ratio in dog food explained: AAFCO limits for puppies and large breeds, how to check a label, daily calcium by weight and raw diet risks.",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readMinutes: 10,
  category: "Nutrition",
  answer: {
    question: "What is the right calcium to phosphorus ratio for dog food?",
    text: `Between ${AAFCO.caToPRatio.min}:1 and ${AAFCO.caToPRatio.max}:1 under AAFCO, for puppies and adults. Amounts matter as much as the ratio: a growth food needs at least ${GROWTH.caMin}% calcium and ${GROWTH.pMin}% phosphorus on a dry-matter basis, and for puppies expected to reach 70 lb or more, calcium must stay at or under ${GROWTH.caMaxLarge}%.`,
  },
  keyTakeaways: [
    `AAFCO growth food: calcium ${GROWTH.caMin}-${GROWTH.caMax}% and phosphorus ${GROWTH.pMin}-${GROWTH.pMax}% of dry matter, ratio ${AAFCO.caToPRatio.min}:1 to ${AAFCO.caToPRatio.max}:1; large-breed puppies cap calcium at ${GROWTH.caMaxLarge}%.`,
    "In Great Dane puppies, dietary calcium and phosphorus showed up directly in bone mineral until 5-6 months of age.",
    "Calcium was among the nutrients most often short in 75 home-prepared dog recipes; those short supplied a median of only 20% of the requirement.",
    "Don't add calcium to a complete puppy food: it pushes large-breed puppies toward the cap.",
  ],
  faqs: [
    {
      question: "What should the calcium to phosphorus ratio be for a puppy?",
      answer: `AAFCO allows ${AAFCO.caToPRatio.min}:1 to ${AAFCO.caToPRatio.max}:1 for growth. Europe's FEDIAF is stricter for large-breed puppies over 14 weeks: ${AAFCO.caToPRatio.min}:1 to 1.6:1. A complete growth food already sets this for you.`,
    },
    {
      question: "How much calcium does a large-breed puppy food need?",
      answer: `Between ${GROWTH.caMin}% and ${GROWTH.caMaxLarge}% of dry matter under AAFCO, about ${per1000(GROWTH.caMin)}-${per1000(GROWTH.caMaxLarge)} g per 1,000 kcal. Look for "including growth of large size dogs" in the AAFCO statement.`,
    },
    {
      question: "Should I give my puppy a calcium supplement?",
      answer: "Not with a complete and balanced growth food, unless your vet prescribes one. Extra calcium can push a large-breed puppy's diet over the AAFCO cap, and puppy bones absorb dietary calcium directly in the first months.",
    },
    {
      question: "Is a low calcium to phosphorus ratio dangerous?",
      answer: "It can be. A ratio below 1:1, usually from all-meat diets without bone or a balanced supplement, is linked to nutritional secondary hyperparathyroidism, which can cause fractures in growing dogs.",
    },
  ],
  sources: [
    { label: "A comparison of key essential nutrients in commercial plant-based pet foods to AAFCO and FEDIAF recommendations", publisher: "Animals (Dodd, Shoveller, Fascetti et al.)", year: 2021, href: DODD },
    { label: "Influence of dietary calcium and phosphorus content in a fixed ratio on growth and development in Great Danes", publisher: "American Journal of Veterinary Research (Lauten et al.)", year: 2002, href: LAUTEN },
    { label: "No observed adverse effects on health in adult beagles fed a high-calcium diet for 40 weeks", publisher: "Animals (Atwal et al.)", year: 2021, href: ATWAL },
    { label: "Mineral composition of cereal and cereal-free dry dog foods versus nutritional guidelines", publisher: "Molecules (Kazimierska et al.)", year: 2020, href: KAZ },
    { label: "Concentrations of macronutrients, minerals and heavy metals in home-prepared diets for adult dogs and cats", publisher: "Scientific Reports (Pedrinelli, Zafalon et al.)", year: 2019, href: PEDRINELLI },
    { label: "Mineral composition and adequacy of mineral concentrations in dog and cat diets: a systematic review", publisher: "Animals (López-Alonso et al.)", year: 2026, href: LOPEZ },
    { label: "Dietary imbalances in a large breed puppy leading to compression fractures and suspected nutritional secondary hyperparathyroidism", publisher: "Canadian Veterinary Journal (Tal, Parr, MacKenzie, Verbrugghe)", year: 2018, href: TAL },
    { label: "Impact of a high calcium diet in growing Labrador retriever puppies (conference abstract)", publisher: "Journal of Animal Science (Varney, Watson, Coon)", year: 2021, href: VARNEY },
  ],
  relatedPaths: [bestForPath("large-breed-puppy"), ingredientPath("calcium-and-phosphorus"), dietPath("prey-model-raw"), "/articles/fresh-food-for-puppies"],
};

export function Body() {
  return (
    <>
      <H2 id="what">What is the calcium to phosphorus ratio in dog food?</H2>
      <P>
        It is the amount of calcium divided by the amount of phosphorus. The two minerals build bone together, so AAFCO sets limits on each and keeps the ratio between {AAFCO.caToPRatio.min}:1 and {AAFCO.caToPRatio.max}:1 for every life stage (<Ext href={DODD}>Dodd et al., 2021</Ext>).
      </P>
      <Table
        caption="AAFCO calcium and phosphorus limits for dog food"
        head={["Profile", "Calcium (% dry matter)", "Phosphorus (% dry matter)", "Ca:P ratio"]}
        rows={[
          ["Adult maintenance", `${ADULT.caMin}-${ADULT.caMax}%`, `${ADULT.pMin}-${ADULT.pMax}%`, `${AAFCO.caToPRatio.min}:1 to ${AAFCO.caToPRatio.max}:1`],
          ["Growth (adult under 70 lb)", `${GROWTH.caMin}-${GROWTH.caMax}%`, `${GROWTH.pMin}-${GROWTH.pMax}%`, `${AAFCO.caToPRatio.min}:1 to ${AAFCO.caToPRatio.max}:1`],
          ["Growth, large size (70 lb or more)", `${GROWTH.caMin}-${GROWTH.caMaxLarge}%`, `${GROWTH.pMin}-${GROWTH.pMax}%`, `${AAFCO.caToPRatio.min}:1 to ${AAFCO.caToPRatio.max}:1`],
        ]}
        note="AAFCO nutrient profiles as reproduced by Dodd et al. (2021), Tables 1-2. Large size = expected adult weight over 31.75 kg (70 lb)."
      />
      <P>
        A puppy food needs more than twice the adult minimum calcium, and large-breed puppies get a lower ceiling. Our <A href="/articles/how-to-read-a-dog-food-label">label guide</A>{" "}explains dry matter.
      </P>

      <H2 id="per-1000">How much calcium is that per 1,000 kcal?</H2>
      <P>
        AAFCO profiles assume 4,000 kcal per kg of dry matter, so each percentage point equals 2.5 g per 1,000 kcal. Per-calorie figures let you compare a wet fresh food with a dried one.
      </P>
      <Table
        caption="AAFCO limits converted to grams per 1,000 kcal"
        head={["Nutrient", "Adult", "Growth", "Large-size growth"]}
        rows={[
          ["Calcium, minimum", `${per1000(ADULT.caMin)} g`, `${per1000(GROWTH.caMin)} g`, `${per1000(GROWTH.caMin)} g`],
          ["Calcium, maximum", `${per1000(ADULT.caMax)} g`, `${per1000(GROWTH.caMax)} g`, `${per1000(GROWTH.caMaxLarge)} g`],
          ["Phosphorus, minimum", `${per1000(ADULT.pMin)} g`, `${per1000(GROWTH.pMin)} g`, `${per1000(GROWTH.pMin)} g`],
          ["Phosphorus, maximum", `${per1000(ADULT.pMax)} g`, `${per1000(GROWTH.pMax)} g`, `${per1000(GROWTH.pMax)} g`],
        ]}
        note="Our conversion: % dry matter x 10 / 4 (4,000 kcal ME per kg DM). The 6.25 g calcium maximum matches the FEDIAF figure quoted by Pedrinelli et al. (2019)."
      />
      <Callout>
        <strong>Conflicting numbers online:</strong>{" "}some guides quote a 1.8:1 ratio cap or a lower calcium minimum. Those values match FEDIAF&apos;s European recommendations for puppies over 14 weeks, not AAFCO&apos;s. Check which standard a number comes from.
      </Callout>

      <H2 id="puppies">What ratio do puppies need, by age and size?</H2>
      <P>
        AAFCO uses one growth profile with a large-size cap; Europe&apos;s FEDIAF splits growth at 14 weeks and classes puppies expected to exceed 15 kg (33 lb) as adults as large breeds.
      </P>
      <Table
        caption="AAFCO vs FEDIAF growth recommendations (dry matter basis)"
        head={["Standard and stage", "Calcium", "Phosphorus (min)", "Ca:P ratio"]}
        rows={[
          ["AAFCO growth", `${GROWTH.caMin}-${GROWTH.caMax}%`, `${GROWTH.pMin}%`, "1:1 to 2:1"],
          ["AAFCO growth, large size", `${GROWTH.caMin}-${GROWTH.caMaxLarge}%`, `${GROWTH.pMin}%`, "1:1 to 2:1"],
          ["FEDIAF, under 14 weeks", "1.00-1.60%", "0.90%", "1:1 to 1.6:1"],
          ["FEDIAF, over 14 weeks", "0.80-1.80%", "0.70%", "1:1 to 1.8:1"],
          ["FEDIAF, over 14 weeks, large breed", "1.00-1.80%", "0.70%", "1:1 to 1.6:1"],
        ]}
        note="Dodd et al. (2021), Table 2. FEDIAF large breed = expected adult weight over 15 kg; AAFCO large size = over 31.75 kg."
      />
      <P>
        Both standards narrow the window for big puppies. See our <A href={bestForPath("large-breed-puppy")}>large-breed puppy guide</A>{" "}and <A href="/articles/fresh-food-for-puppies">fresh food for puppies</A>.
      </P>

      <H2 id="large-breed">Why does calcium matter more for large-breed puppies?</H2>
      <P>
        Because young puppies can&apos;t yet regulate how much they absorb. In 32 Great Dane puppies fed three calcium and phosphorus levels at a fixed ratio, bone mineral tracked the diet until 5-6 months of age; after that, hormones adjusted absorption (<Ext href={LAUTEN}>Lauten et al., 2002</Ext>).
      </P>
      <List
        items={[
          <><strong>Size changes tolerance.</strong>{" "}In one study cited by <Ext key="a" href={ATWAL}>Atwal et al. (2021)</Ext>, a 3.6% dry-matter calcium diet reduced radius and ulna growth in beagle puppies but not in larger foxhound crosses.</>,
          <><strong>The evidence isn&apos;t one-sided.</strong>{" "}A 10-week conference abstract in Labrador puppies found no difference in bone density on a very high-calcium food (<Ext key="v" href={VARNEY}>Varney et al., 2021</Ext>); it was short and not peer-reviewed in full.</>,
          <><strong>The cap is the safe default.</strong>{" "}Choose a food labelled for growth of large-size dogs; see our <A key="l" href="/articles/best-fresh-dog-food-for-labs">Lab</A>{" "}and <A key="g" href="/articles/best-fresh-dog-food-for-german-shepherds">German Shepherd</A>{" "}guides.</>,
        ]}
      />

      <H2 id="daily">How much calcium does a puppy eat a day?</H2>
      <P>
        Daily calcium is calories times grams per 1,000 kcal. This illustrative table uses our calorie calculator for a puppy aged 4-12 months (2.0 x resting energy):
      </P>
      <Table
        caption="Illustrative daily calcium for a puppy aged 4-12 months, at AAFCO limits"
        head={["Current weight", "kcal a day", `At growth minimum (${per1000(GROWTH.caMin)} g/1,000 kcal)`, `At large-size cap (${per1000(GROWTH.caMaxLarge)} g/1,000 kcal)`]}
        rows={PUPPY_LB.map((lb) => [
          `${lb} lb`,
          `${fmt(puppyKcal(lb))} kcal`,
          `${((puppyKcal(lb) / 1000) * per1000(GROWTH.caMin)).toFixed(1)} g`,
          `${((puppyKcal(lb) / 1000) * per1000(GROWTH.caMaxLarge)).toFixed(1)} g`,
        ])}
        note="Illustrative: calories are starting estimates from our calculator, and real foods sit anywhere inside the range. Puppies under 4 months need about 3 x resting energy."
      />
      <P>
        The gap between the floor and the cap is only {(per1000(GROWTH.caMaxLarge) - per1000(GROWTH.caMin)).toFixed(1)} g per 1,000 kcal. For a 40 lb puppy that is about {((puppyKcal(40) / 1000) * (per1000(GROWTH.caMaxLarge) - per1000(GROWTH.caMin))).toFixed(1)} g of calcium a day, which is why adding supplements is risky.
      </P>

      <H2 id="label">How do you check calcium and phosphorus on a label?</H2>
      <P>
        Look for calcium and phosphorus in the guaranteed analysis, convert to dry matter or per 1,000 kcal, then divide. Few brands print both. Here are the two from our ranking whose labels list calcium:
      </P>
      <Table
        caption="Worked example: calcium and phosphorus from two brands' labels"
        head={["Recipe", "Calcium (as fed)", "Calcium per 1,000 kcal", "Calcium (dry matter)", "Ca:P"]}
        rows={[
          [
            <Ext key="r" href={RB}>{`Redbarn ${rn.recipe}`}</Ext>,
            `${rn.calciumPct}% (P ${rn.phosphorusPct}%)`,
            `${gramsPer1000kcal(rn.calciumPct!, rn.kcalPerKg).toFixed(2)} g`,
            `${dryMatter(rn.calciumPct!, rn.moistureMaxPct).toFixed(2)}%`,
            `${redCaP.toFixed(1)}:1`,
          ],
          [
            <Ext key="m" href={MB}>{`Maxbone ${mn.recipe}`}</Ext>,
            `${mn.calciumPct}% min (P not listed)`,
            `${gramsPer1000kcal(mn.calciumPct!, mn.kcalPerKg).toFixed(2)} g`,
            `${dryMatter(mn.calciumPct!, mn.moistureMaxPct).toFixed(2)}%`,
            "Can't calculate",
          ],
        ]}
        note={`Labels checked 2026-12-31. Calculated with ${fmt(rn.kcalPerKg)} and ${fmt(mn.kcalPerKg)} kcal/kg and maximum moisture (${rn.moistureMaxPct}% and ${mn.moistureMaxPct}%). Redbarn's page says "All Life Stages, except Large Breed Growth".`}
      />
      <P>
        Redbarn&apos;s {redCaP.toFixed(1)}:1 sits inside AAFCO&apos;s range, and its {dryMatter(rn.calciumPct!, rn.moistureMaxPct).toFixed(2)}% dry-matter calcium clears the {GROWTH.caMin}% growth minimum. Per 1,000 kcal it reads lower than the {per1000(GROWTH.caMin)} g benchmark because the food is energy-dense: about {fmt(rn.kcalPerKg / (1 - rn.moistureMaxPct / 100))} kcal per kg of dry matter against the 4,000 AAFCO assumes. That is why per-calorie figures matter for dense foods; ask any brand for its full values per 1,000 kcal.
      </P>

      <ArticleBrandCard slug="ollie" />

      <H2 id="fresh">Does fresh dog food get calcium and phosphorus right?</H2>
      <P>
        Complete recipes balance them with bone or added minerals. Spot &amp; Tango&apos;s UnKibble and Redbarn list calcium carbonate and dicalcium phosphate; We Feed Raw lists beef bone. The question for a puppy is which statement the recipe carries:
      </P>
      <Table
        caption="AAFCO statements and large-breed growth, by brand"
        head={["Brand", "Covers large-breed growth?"]}
        rows={RANKED_BRANDS.map((x) => [<A key={x.slug} href={`/reviews/${x.slug}`}>{x.name}</A>, covers(x.aafcoStatement)])}
        note="From each brand's AAFCO statement as recorded in our brand data (one representative statement per brand). Check the exact recipe you buy."
      />
      <P>
        Our <A href="/articles/aafco-statement-feeding-trials-vs-formulated">AAFCO statement guide</A>{" "}explains the wording, and <A href="/articles/freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food">freeze-dried vs air-dried vs fresh-frozen</A>{" "}compares formats.
      </P>

      <H2 id="homemade">Why are homemade and raw diets risky for calcium?</H2>
      <P>
        Because meat is high in phosphorus and low in calcium, and recipes rarely make up the gap. Studies of home-made and owner-prepared diets keep finding the same problem:
      </P>
      <Table
        caption="Calcium problems in home-prepared and raw diets"
        head={["Study", "Diets", "Finding"]}
        rows={[
          [<Ext key="p" href={PEDRINELLI}>Pedrinelli 2019</Ext>, "75 home-prepared adult dog recipes", "Calcium among the most deficient nutrients; deficient diets gave a median 20% of the requirement; 14.7% had Ca:P above 2:1"],
          [<Ext key="l" href={LOPEZ}>Dillitzer, via López-Alonso 2026</Ext>, "95 owner-prepared bone and raw rations", "60% had at least one relevant imbalance; 10% gave under 25% of the calcium allowance"],
          [<Ext key="d" href={DODD}>Dodd 2021</Ext>, "7 plant-based foods for puppies or all life stages", "None met AAFCO and FEDIAF growth recommendations; calcium and phosphorus often low"],
        ]}
        note="The 2026 systematic review of 76 studies found raw diets weren't uniformly low in calcium: both deficits and excesses occurred, so the problem is unpredictability."
      />
      <P>
        Low calcium and a ratio below 1:1 are linked to nutritional secondary hyperparathyroidism. One reported case: a 6-month-old giant schnauzer on a homemade recipe from a website developed compression fractures, and improved after a diet change (<Ext href={TAL}>Tal et al., 2018</Ext>). See <A href={dietPath("prey-model-raw")}>prey-model raw diets</A>{" "}and <A href="/articles/is-raw-dog-food-safe">is raw dog food safe?</A>
      </P>

      <H2 id="supplements">Should you add calcium to your puppy&apos;s food?</H2>
      <P>
        Not to a complete food, unless your vet prescribes it. Here is the illustrative arithmetic for a 40 lb puppy eating {fmt(puppyKcal(40))} kcal a day of a food already at {per1000(1.6)} g calcium per 1,000 kcal (1.6% dry matter):
      </P>
      <Table
        caption="Illustrative: effect of added calcium on a large-breed puppy's diet"
        head={["Added calcium a day", "Total per 1,000 kcal", "Equivalent dry matter", "Within large-size cap?"]}
        rows={[0, 0.5, 1, 2].map((g) => {
          const total = per1000(1.6) + g / (puppyKcal(40) / 1000);
          return [`${g} g`, `${total.toFixed(2)} g`, `${(total / 2.5).toFixed(2)}%`, total <= per1000(GROWTH.caMaxLarge) ? "Yes" : "No"];
        })}
        note={`Illustrative arithmetic only, not a product. The large-size cap is ${GROWTH.caMaxLarge}% DM (${per1000(GROWTH.caMaxLarge)} g per 1,000 kcal).`}
      />
      <P>
        About 1 g a day is enough to cross the line. If you add a <A href="/articles/fresh-dog-food-topper-vs-full-meal">fresh topper</A>{" "}to puppy food, keep the topper small or choose a complete growth recipe.
      </P>

      <H2 id="adults">Can an adult dog get too much calcium?</H2>
      <P>
        Healthy adults handle more than puppies. Adult beagles fed 7.19 g of calcium per 1,000 kcal for 40 weeks stayed healthy, with no orthopedic, urinary or kidney problems; faecal calcium rose 5.2-fold (<Ext href={ATWAL}>Atwal et al., 2021</Ext>). The study was funded by Mars Petcare.
      </P>
      <List
        items={[
          <><strong>Limits:</strong>{" "}AAFCO and FEDIAF cap adult calcium at {ADULT.caMax}% DM; the NRC sets no safe upper limit.</>,
          <><strong>Kidney disease is different:</strong>{" "}vets restrict phosphorus; see <A key="k" href={dietPath("kidney-support")}>kidney health diets</A>.</>,
          <><strong>Seniors:</strong>{" "}see <A key="s" href="/articles/senior-dog-nutrition">senior dog nutrition</A>.</>,
        ]}
      />

      <H2 id="commercial">How often do commercial foods get the ratio wrong?</H2>
      <P>
        Sometimes. Of 30 adult dry foods analysed in Poland, 8 (27%) had a ratio outside 1:1 to 2:1: three above 2:1 and five between 0.42:1 and 0.98:1 (<Ext href={KAZ}>Kazimierska et al., 2020</Ext>). By contrast, 96.2% of 26 dry foods for growing dogs met calcium, phosphorus and magnesium targets in a study cited by the 2026 review.
      </P>
      <P>
        Choosing a complete food from a brand that shares its numbers is the practical answer. Compare all seven in our <A href="/">2026 ranking</A>{" "}or see <A href={ingredientPath("calcium-and-phosphorus")}>calcium and phosphorus in dog food</A>.
      </P>

      <ArticleBrandCard slug="spot-and-tango" />

      <P>
        For portions, use our <A href="/articles/how-much-fresh-food-to-feed-a-dog">feeding guide</A>; for a new food, our <A href="/articles/how-to-switch-dog-to-fresh-food">10-day switch plan</A>.
      </P>
    </>
  );
}
