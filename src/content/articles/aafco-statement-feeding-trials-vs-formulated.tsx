import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { RANKED_BRANDS, getBrand, type Brand } from "@/lib/dogfood/brands";
import { bestForPath, dietPath } from "@/lib/dogfood/taxonomy";
import { AAFCO, dryMatter } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read on 2026-12-17).
const FDA_CB = "https://www.fda.gov/animal-veterinary/animal-health-literacy/complete-and-balanced-pet-food";
const WSAVA_SELECT = "https://wsava.org/wp-content/uploads/2021/04/Selecting-a-pet-food-for-your-pet-updated-2021_WSAVA-Global-Nutrition-Toolkit.pdf";

// Classify each brand's verified AAFCO statement (src/lib/dogfood/brands.ts).
const route = (b: Brand) => {
  const s = b.aafcoStatement ?? "";
  if (!s) return "Not verified";
  if (/feeding trial/i.test(s) || b.feedingTrials) return "Feeding trial";
  if (/formulated to meet|nutritional levels established/i.test(s)) return "Formulated to meet";
  return "Route not stated";
};
const stage = (b: Brand) => {
  const s = b.aafcoStatement ?? "";
  if (/all (of your dog's )?life stages/i.test(s)) return "All life stages";
  if (/adult maintenance/i.test(s)) return "Adult maintenance";
  return "Not stated";
};
const largeBreed = (b: Brand) => {
  const s = b.aafcoStatement ?? "";
  if (/except for growth of large size/i.test(s)) return "Excluded";
  if (/including (the )?growth of large size/i.test(s)) return "Named";
  return "Not named";
};
const COUNTS = RANKED_BRANDS.reduce(
  (acc, b) => ({ ...acc, [route(b)]: (acc[route(b)] ?? 0) + 1 }),
  {} as Record<string, number>,
);
const ST = getBrand("spot-and-tango") as Brand;
const PT = getBrand("the-pets-table") as Brand;

export const meta: ArticleMeta = {
  slug: "aafco-statement-feeding-trials-vs-formulated",
  title: "Feeding Trials vs \u201cFormulated to Meet\u201d: AAFCO Statements Decoded (2026)",
  seoTitle: "AAFCO Statement Explained: Feeding Trial vs Formulated",
  description:
    "What a dog food's AAFCO statement really tells you: feeding trials vs 'formulated to meet', all life stages vs adult, large-breed growth, with 7 brands checked.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readMinutes: 9,
  category: "Buying guide",
  answer: {
    question: "What is the difference between an AAFCO feeding trial and 'formulated to meet'?",
    text: "'Formulated to meet' means the recipe was designed, and checked by calculation or lab analysis, to hit an AAFCO nutrient profile. A feeding trial means the food was also fed to dogs under AAFCO procedures and they did well on it. FDA treats both as valid routes to 'complete and balanced'; neither is a quality score.",
  },
  keyTakeaways: [
    "Per FDA, a dog food can say 'complete and balanced' only if it meets an AAFCO nutrient profile or passes an AAFCO feeding trial.",
    `Of the 7 brands we track, ${COUNTS["Feeding trial"] ?? 0} states a feeding trial, ${COUNTS["Formulated to meet"] ?? 0} say 'formulated to meet' and ${COUNTS["Route not stated"] ?? 0} doesn't name its route.`,
    "AAFCO has two dog profiles: adult maintenance, and growth and reproduction. 'All life stages' means the food meets the growth profile.",
    "For puppies that will reach 70 lb or more, the statement should name growth of large-size dogs; one brand we track explicitly excludes it.",
  ],
  faqs: [
    {
      question: "Is a feeding trial better than 'formulated to meet'?",
      answer: "A feeding trial adds evidence that dogs actually did well on the food, which a formulation alone can't show. But FDA accepts both routes for 'complete and balanced', and neither tells you about ingredient quality, calories or how a recipe suits your dog.",
    },
    {
      question: "What does 'for all life stages' mean on dog food?",
      answer: "That the food meets AAFCO's growth and reproduction profile, the more demanding of the two dog profiles. The WSAVA notes that diets labeled for all life stages are formulated for reproduction and growth.",
    },
    {
      question: "Does AAFCO approve dog foods?",
      answer: "No. AAFCO sets the nutrient profiles and feeding-trial procedures that labels refer to. FDA says endorsements and seals from other organizations are not assurances of nutritional adequacy.",
    },
    {
      question: "What if a dog food has no AAFCO statement?",
      answer: "Treats, toppers and supplements often don't claim to be complete and balanced. The WSAVA advises keeping foods labeled for intermittent or supplemental feeding to 10% or less of the diet unless a vet directs otherwise.",
    },
  ],
  sources: [
    { label: "\u201cComplete and Balanced\u201d Pet Food", publisher: "U.S. Food and Drug Administration", year: 2020, href: FDA_CB },
    { label: "Selecting the best food for your pet (Global Nutrition Toolkit)", publisher: "World Small Animal Veterinary Association", year: 2021, href: WSAVA_SELECT },
  ],
  relatedPaths: [bestForPath("puppy"), bestForPath("large-breed-puppy"), "/how-we-rank"],
};

export function Body() {
  return (
    <>
      <H2 id="what">What does &ldquo;complete and balanced&rdquo; mean on dog food?</H2>
      <P>
        That the food is meant to be fed as your dog&apos;s only diet. Per FDA, a dog food can carry the claim only if it meets an AAFCO Dog Food Nutrient Profile or passes a feeding trial using AAFCO procedures (<Ext href={FDA_CB}>FDA</Ext>).
      </P>
      <P>
        The claim sits in the nutritional adequacy statement, usually a small block of text on the back or side of the pack. FDA adds that seals and endorsements from other organizations are not assurances of nutritional adequacy and may be misleading.
      </P>

      <H2 id="difference">What is the difference between a feeding trial and &ldquo;formulated to meet&rdquo;?</H2>
      <P>
        One is a recipe check, the other adds a test on real dogs. Both are accepted routes to &ldquo;complete and balanced&rdquo;.
      </P>
      <Table
        caption="The two routes to a 'complete and balanced' claim"
        head={["", "Formulated to meet", "Feeding trial"]}
        rows={[
          ["What it proves", "The recipe hits every nutrient in an AAFCO profile", "Dogs fed the food under AAFCO procedures did well on it"],
          ["How", "Formulation, checked by calculation or lab analysis", "A controlled feeding test of the finished food"],
          ["Typical wording", "\u201cformulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles\u2026\u201d", "\u201c\u2026animal feeding tests using AAFCO procedures substantiate\u2026\u201d"],
          ["What it can't tell you", "How dogs actually do on the food", "Ingredient quality, calories, or fit for your dog"],
        ]}
        note="Routes per FDA's 'Complete and Balanced' Pet Food page. Typical wording is illustrative; check the exact statement on your bag."
      />
      <P>
        The WSAVA&apos;s food-selection checklist suggests looking at whether adequacy was set by feeding trials or by formulation, and asking who formulates the diet (<Ext href={WSAVA_SELECT}>WSAVA</Ext>). Neither route replaces the other questions in that checklist.
      </P>

      <H2 id="brands">What do the AAFCO statements of popular fresh brands say?</H2>
      <P>
        We recorded one representative statement from each of the 7 brands we review, word for word, from their own pages:
      </P>
      <Table
        caption="AAFCO statements of the 7 brands we track"
        head={["Brand", "Route", "Life stage", "Large-breed growth"]}
        rows={RANKED_BRANDS.map((b) => [
          <A key={b.slug} href={`/reviews/${b.slug}`}>{b.name}</A>,
          route(b),
          stage(b),
          largeBreed(b),
        ])}
        note="Classified from each brand's own statement as recorded in our brand data (one representative recipe or plan statement per brand). 'Route not stated' means the statement doesn't say how adequacy was established. Check the exact recipe you buy."
      />
      <P>
        Only The Farmer&apos;s Dog states that it met AAFCO feeding-trial requirements. We Feed Raw&apos;s beef statement says the recipe &ldquo;complies with AAFCO recommendations for all of your dog&apos;s life stages&rdquo; without naming a route, so it&apos;s worth asking the company which one it used.
      </P>

      <H2 id="wording">What exactly do the brands&apos; statements say, word for word?</H2>
      <P>
        Summaries hide details, so here is each statement as published. The wording differences are what the table above classifies:
      </P>
      <Table
        caption="AAFCO statements, verbatim"
        head={["Brand", "Statement as published"]}
        rows={RANKED_BRANDS.map((b) => [
          <A key={b.slug} href={`/brands/${b.slug}`}>{b.name}</A>,
          b.aafcoStatement ? `\u201c${b.aafcoStatement}\u201d` : "Not yet verified",
        ])}
        note="Read from each brand's own website or recipe page during our brand-data checks in November 2026. Statements can differ by recipe."
      />
      <P>
        Two patterns stand out. Most brands use AAFCO&apos;s standard formulation wording. The Farmer&apos;s Dog is the only one that mentions feeding trials, and it pairs that with an all-life-stages claim.
      </P>

      <ArticleBrandCard slug="the-farmers-dog" />

      <H2 id="questions">What else should you ask a dog food company?</H2>
      <P>
        The AAFCO statement is one line on the WSAVA&apos;s checklist for choosing a food. The rest are questions you can put to any brand (<Ext href={WSAVA_SELECT}>WSAVA</Ext>):
      </P>
      <Table
        caption="WSAVA's questions for a pet food company"
        head={["Ask", "What a good answer looks like"]}
        rows={[
          ["Do you employ a nutritionist?", "A PhD in animal nutrition, or board certification by the ACVN or ECVCN; staff rather than an occasional consultant"],
          ["Who formulates the diets?", "An experienced formulator or qualified nutritionist, not only a breeder or owner"],
          ["What quality control do you run?", "Ingredient checks plus nutrient analysis of the finished food"],
          ["How many calories per gram or serving?", "A clear figure, so you can portion to avoid overfeeding"],
          ["Can I reach you with questions?", "A phone number or email, and a typical nutrient analysis on request"],
          ["Who makes the food?", "'Made by' the company, or 'made for' it by a named third party"],
        ]}
        note="Summarized from the WSAVA Global Nutrition Toolkit, 'Selecting the best food for your pet' (2021)."
      />
      <P>
        Calorie content matters more than it looks: the WSAVA notes calorie information is only required on pet food labels in the US. Our reviews record calories per kg where brands publish them; see <A href="/reviews/spot-and-tango">Spot &amp; Tango</A>{" "}and <A href="/reviews/redbarn">Redbarn</A>.
      </P>

      <H2 id="life-stages">What do &ldquo;adult maintenance&rdquo; and &ldquo;all life stages&rdquo; mean?</H2>
      <P>
        AAFCO has two dog profiles: one for growth and reproduction, and one for adult maintenance (<Ext href={FDA_CB}>FDA</Ext>). A food for all life stages meets the growth profile, the more demanding of the two.
      </P>
      <Table
        caption="AAFCO minimums for the two dog profiles (protein and fat)"
        head={["Nutrient", "Adult maintenance", "Growth and reproduction"]}
        rows={[
          ["Protein per 1,000 kcal", `${AAFCO.adult.proteinPer1000} g`, `${AAFCO.growth.proteinPer1000} g`],
          ["Protein, dry matter", `${AAFCO.adult.proteinDM}%`, `${AAFCO.growth.proteinDM}%`],
          ["Fat per 1,000 kcal", `${AAFCO.adult.fatPer1000} g`, `${AAFCO.growth.fatPer1000} g`],
          ["Fat, dry matter", `${AAFCO.adult.fatDM}%`, `${AAFCO.growth.fatDM}%`],
          ["Calcium to phosphorus ratio", `${AAFCO.caToPRatio.min}:1 to ${AAFCO.caToPRatio.max}:1`, `${AAFCO.caToPRatio.min}:1 to ${AAFCO.caToPRatio.max}:1`],
        ]}
        note="AAFCO Dog Food Nutrient Profiles (dry-matter figures assume 4,000 kcal per kg). FDA notes adult foods contain lower levels of some nutrients to avoid unnecessary excesses."
      />
      <P>
        An adult-maintenance food is not complete for a puppy. The WSAVA likewise notes that diets labeled for all life stages are formulated for reproduction and growth (<Ext href={WSAVA_SELECT}>WSAVA</Ext>). See our <A href="/articles/fresh-food-for-puppies">puppy guide</A>{" "}for calorie needs by age.
      </P>

      <H2 id="large-breed">Why does &ldquo;growth of large size dogs&rdquo; matter?</H2>
      <P>
        Because puppies expected to weigh 70 lb or more as adults have a calcium cap: no more than {AAFCO.largeBreedGrowthCaMaxDM}% of dry matter under AAFCO (see our <A href="/articles/calcium-phosphorus-ratio-dog-food">calcium and phosphorus guide</A>). A statement that names large-size growth tells you the recipe was built for that.
      </P>
      <Table
        caption="Large-breed growth wording in the 7 brands' statements"
        head={["What the statement says", "Brands", "For a big-breed puppy"]}
        rows={(["Named", "Not named", "Excluded"] as const).map((k) => [
          k === "Named" ? "Names growth of large-size dogs" : k === "Excluded" ? "Excludes growth of large-size dogs" : "All life stages, large size not named",
          RANKED_BRANDS.filter((b) => largeBreed(b) === k).map((b) => b.name).join(", ") || "None",
          k === "Named" ? "Suitable on this point" : k === "Excluded" ? "Not suitable" : "Ask the company",
        ])}
      />
      <P>
        Our breed guides apply this check to <A href="/articles/best-fresh-dog-food-for-german-shepherds">German Shepherds</A>{" "}and <A href="/articles/best-fresh-dog-food-for-labs">Labs</A>. See also our <A href={bestForPath("large-breed-puppy")}>large-breed puppy guide</A>.
      </P>

      <H2 id="treats">Do treats, toppers and supplements need an AAFCO statement?</H2>
      <P>
        Not a &ldquo;complete and balanced&rdquo; one. FDA notes that treats, snacks and supplements typically aren&apos;t intended as a sole diet (<Ext href={FDA_CB}>FDA</Ext>). The WSAVA advises that foods labeled for intermittent or supplemental feeding should make up 10% or less of the diet unless a vet directs otherwise (<Ext href={WSAVA_SELECT}>WSAVA</Ext>).
      </P>
      <P>
        If you use fresh food as a topper on a complete base, see our <A href="/articles/fresh-dog-food-topper-vs-full-meal">topper guide</A>{" "}to split calories so the topper stays inside the day&apos;s total.
      </P>

      <H2 id="dry-matter">How do you compare nutrients once the statement checks out?</H2>
      <P>
        Convert to dry matter: divide the as-fed percentage by the food&apos;s dry matter (100 minus moisture) and multiply by 100 (<Ext href={FDA_CB}>FDA</Ext>). Here it is with two verified labels:
      </P>
      <Table
        caption="Worked example: protein on a dry-matter basis"
        head={["Recipe", "Protein (as fed)", "Moisture", "Dry matter", "Protein (dry matter)"]}
        rows={[ST, PT].filter((b) => b.nutrition).map((b) => {
          const n = b.nutrition!;
          return [`${b.name}: ${n.recipe}`, `${n.proteinMinPct}%`, `${n.moistureMaxPct}%`, `${100 - n.moistureMaxPct}%`, `${dryMatter(n.proteinMinPct, n.moistureMaxPct).toFixed(1)}%`];
        })}
        note="Guaranteed-analysis minimums from each brand's label (verified in our brand data). Both clear AAFCO's adult minimum of 18% protein on a dry-matter basis."
      />
      <P>
        Per 1,000 kcal is even fairer across formats; our <A href="/articles/how-to-read-a-dog-food-label">label guide</A>{" "}and <A href="/articles/how-much-protein-does-a-dog-need">protein guide</A>{" "}show the method.
      </P>

      <H2 id="checklist">How do you read an AAFCO statement in 30 seconds?</H2>
      <List
        items={[
          <><strong>Find &ldquo;complete and balanced&rdquo;.</strong>{" "}No claim means it isn&apos;t meant as a sole diet.</>,
          <><strong>Check the life stage.</strong>{" "}Adult maintenance isn&apos;t enough for a puppy or a pregnant dog.</>,
          <><strong>Check large-size growth for big-breed puppies.</strong>{" "}Look for &ldquo;including growth of large size dogs (70 lb or more as an adult)&rdquo;.</>,
          <><strong>Note the route.</strong>{" "}Feeding trial or formulation; if neither is named, ask the company.</>,
          <><strong>Then compare nutrients and calories.</strong>{" "}The statement is a minimum bar, not a ranking.</>,
        ]}
      />
      <Callout>
        <strong>Prescription diets are different.</strong>{" "}Therapeutic diets are fed under veterinary supervision; follow your vet&apos;s plan rather than the label checklist.
      </Callout>

      <ArticleBrandCard slug="ollie" />

      <P>
        See how we weigh AAFCO compliance in our <A href="/how-we-rank">ranking method</A>, and compare every brand in our <A href="/">2026 ranking</A>.
      </P>
    </>
  );
}
