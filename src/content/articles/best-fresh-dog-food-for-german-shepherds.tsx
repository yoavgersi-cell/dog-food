import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { TopProviders } from "@/components/top-providers";
import { RANKED_BRANDS, getBrand, type Brand } from "@/lib/dogfood/brands";
import { comparePath } from "@/lib/dogfood/pairs";
import { bestForPath, dietPath } from "@/lib/dogfood/taxonomy";
import { AAFCO, costPerDay, fmtUsd, gramsPerDay, kcalPerDayForLb, profile } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table, fmt } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read on 2026-12-07).
const VC_GSD = "https://link.springer.com/article/10.1186/s40575-017-0046-4"; // O'Neill et al. 2017, Canine Genet Epidemiol 4:7

// VetCompass 2013: median ADULT bodyweight of UK German Shepherds.
const MALE_KG = 40.1;
const FEMALE_KG = 34.8;
const toLb = (kg: number) => Math.round(kg * 2.20462 * 10) / 10;
const MALE_LB = toLb(MALE_KG); // 88.4
const FEMALE_LB = toLb(FEMALE_KG); // 76.7
const WEIGHTS: [number, string][] = [
  [50, "50 lb"],
  [65, "65 lb"],
  [FEMALE_LB, `${FEMALE_LB} lb (female median)`],
  [MALE_LB, `${MALE_LB} lb (male median)`],
  [90, "90 lb"],
];

const b = (slug: string) => getBrand(slug) as Brand;
const ST = b("spot-and-tango");
const WITH_NUTRITION = ["spot-and-tango", "the-pets-table", "we-feed-raw", "maxbone", "redbarn"].map(b).filter((x) => x.nutrition);
const WITH_PRICE = ["we-feed-raw", "redbarn"].map(b).filter((x) => x.price);
const covers = (s: string | null) => {
  if (!s) return "Not verified";
  if (/except for growth of large size/i.test(s)) return "No: excludes large-breed growth";
  if (/including (the )?growth of large size/i.test(s)) return "Yes: names large-breed growth";
  return "All life stages; large-breed growth not named";
};

export const meta: ArticleMeta = {
  slug: "best-fresh-dog-food-for-german-shepherds",
  title: "Best Fresh Dog Food for German Shepherds (2026): Calories, Health Data & Top Picks",
  seoTitle: "Best Fresh Dog Food for German Shepherds (2026)",
  description:
    "The best fresh dog food for German Shepherds: calories by real median weights, grams per day, top health issues from vet records, and puppy-safe picks.",
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  readMinutes: 10,
  category: "Buying guide",
  answer: {
    question: "What is the best fresh dog food for German Shepherds?",
    text: `The Farmer's Dog is our top pick for most adult German Shepherds: packs are portioned to each dog's calorie target, and a ${MALE_LB} lb neutered male needs about ${fmt(kcalPerDayForLb(MALE_LB))} kcal a day. For puppies, pick a recipe whose AAFCO statement covers growth of large-size dogs; Ollie and Spot & Tango UnKibble both state it.`,
  },
  keyTakeaways: [
    `UK vet records put the median adult German Shepherd at ${MALE_KG} kg (${MALE_LB} lb) for males and ${FEMALE_KG} kg (${FEMALE_LB} lb) for females: about ${fmt(kcalPerDayForLb(FEMALE_LB))}-${fmt(kcalPerDayForLb(MALE_LB))} kcal a day neutered.`,
    "Musculoskeletal disorders (15.2%), skin (14.0%), ear (11.1%) and gut problems (10.2%) were the most common disorder groups in 2,197 German Shepherds.",
    "Overweight/obesity was the 4th most common single diagnosis (5.18%), and musculoskeletal disorders were the top recorded cause of death (16.3%).",
    "German Shepherd puppies grow past 70 lb, so check the AAFCO statement names growth of large-size dogs; one brand we track explicitly excludes it.",
  ],
  faqs: [
    {
      question: "How much fresh food should a German Shepherd eat a day?",
      answer: `It depends on the food's calories. A ${MALE_LB} lb neutered male needs about ${fmt(kcalPerDayForLb(MALE_LB))} kcal a day: roughly ${fmt(gramsPerDay(b("the-pets-table").nutrition ?? ST.nutrition!, MALE_LB))} g of a 1,457 kcal/kg fresh recipe, or ${fmt(gramsPerDay(ST.nutrition!, MALE_LB))} g of a 4,792 kcal/kg dried one. Weigh food and adjust every 2 weeks.`,
    },
    {
      question: "What should a German Shepherd puppy eat?",
      answer: `A complete food formulated for growth of large-size dogs (70 lb or more as adults). AAFCO caps calcium at ${AAFCO.largeBreedGrowthCaMaxDM}% of dry matter for these puppies. Ollie, Spot & Tango and The Pets Table name large-breed growth on their AAFCO statements; Redbarn's air-dried beef excludes it.`,
    },
    {
      question: "Is fresh food good for German Shepherds with sensitive stomachs?",
      answer: "It can suit some dogs, but diarrhoea and gut disorders have many causes in German Shepherds, including conditions the breed is reported to be predisposed to. See your vet first, then switch slowly over about 10 days.",
    },
    {
      question: "Are German Shepherds prone to obesity?",
      answer: "Overweight/obesity was recorded in 5.18% of German Shepherds in UK primary care, the fourth most common single diagnosis in the breed. With joint disorders common, keeping them lean matters.",
    },
    {
      question: "How long do German Shepherds live?",
      answer: "The median longevity in UK vet records was 10.3 years. The most common recorded causes of death were musculoskeletal disorders (16.3%) and inability to stand (14.9%).",
    },
  ],
  sources: [
    { label: "Demography and disorders of German Shepherd Dogs under primary veterinary care in the UK", publisher: "Canine Genetics and Epidemiology (O'Neill, Coulson, Church, Brodbelt)", year: 2017, href: VC_GSD },
  ],
  relatedPaths: [bestForPath("german-shepherd"), bestForPath("large-breed-puppy"), dietPath("joint-health"), dietPath("sensitive-stomach")],
};

export function Body() {
  return (
    <>
      <H2 id="best">What is the best fresh dog food for German Shepherds?</H2>
      <P>
        The best fresh dog food for a German Shepherd is complete and balanced, portioned to a large dog&apos;s calorie needs, and, for puppies, formulated for large-breed growth. Those three points matter more for this breed because of its size and its health profile, shown with data below.
      </P>
      <Table
        caption="What matters most when choosing fresh food for a German Shepherd"
        head={["Factor", "Why it matters for German Shepherds", "What to check"]}
        rows={[
          ["Calorie control", "Overweight/obesity is the 4th most common diagnosis; joints carry the load", "Calories per kg; portioned packs"],
          ["Large-breed growth", "Puppies grow past 70 lb", "AAFCO statement names large-size growth"],
          ["Gut tolerance", "Gut problems affected 10.2% in vet records", "Simple recipes; slow switching"],
          ["Cost at volume", `A ${MALE_LB} lb male eats about ${fmt(kcalPerDayForLb(MALE_LB))} kcal a day`, "Price per 1,000 kcal, toppers"],
        ]}
      />
      <P>
        Every brand is scored with the same <A href="/how-we-rank">ranking method</A>; this guide shows how the numbers work out for a German Shepherd.
      </P>

      <H2 id="calories">How many calories does a German Shepherd need?</H2>
      <P>
        About {fmt(kcalPerDayForLb(FEMALE_LB))}-{fmt(kcalPerDayForLb(MALE_LB))} kcal a day for a neutered adult at the breed&apos;s median weights. In UK vet records the median adult male weighed {MALE_KG} kg and the median female {FEMALE_KG} kg (<Ext href={VC_GSD}>O&apos;Neill et al., 2017</Ext>).
      </P>
      <Table
        caption="Daily calories for a German Shepherd by weight and life stage"
        head={["Body weight", "Neutered adult", "Senior / less active", "Weight loss (at target)"]}
        rows={WEIGHTS.map(([lb, label]) => [
          label,
          `${fmt(kcalPerDayForLb(lb))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "senior"))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "weight-loss"))} kcal`,
        ])}
        note="Resting energy = 70 x kg^0.75; factors 1.6 (neutered adult), 1.4 (senior), 1.0 at target weight. Starting estimates: weigh your dog and adjust. Working and very active dogs need more."
      />
      <P>
        Males and females differ by about {fmt(kcalPerDayForLb(MALE_LB) - kcalPerDayForLb(FEMALE_LB))} kcal a day at their medians, so don&apos;t feed a female by a male&apos;s chart. Our <A href="/articles/how-much-fresh-food-to-feed-a-dog">feeding guide</A>{" "}turns calories into portions.
      </P>

      <H2 id="health">What health problems should a German Shepherd&apos;s diet account for?</H2>
      <P>
        Joints, skin, ears and the gut top the list. Among 2,197 German Shepherds under UK veterinary care in 2013, these were the most common disorder groups and diagnoses (<Ext href={VC_GSD}>O&apos;Neill et al., 2017</Ext>):
      </P>
      <Table
        caption="Most common disorders in German Shepherds under UK veterinary care (2013)"
        head={["Disorder", "Share of German Shepherds", "Can diet play a part?"]}
        rows={[
          ["Musculoskeletal (all)", "15.24%", "Partly: body weight affects joint load"],
          ["Skin (all)", "13.98%", "Sometimes, if food allergy is involved"],
          ["Ear (all)", "11.14%", "Sometimes, as part of allergy"],
          ["Gut (gastroenteropathy, all)", "10.24%", "Yes: diet changes and food reactions"],
          ["Ear infection (otitis externa)", "7.89%", "Sometimes, as part of allergy"],
          ["Osteoarthritis", "5.54%", "Partly: keeping lean supports joints"],
          ["Diarrhoea", "5.24%", "Yes: diet changes, food reactions"],
          ["Overweight/obesity", "5.18%", "Yes: calories"],
        ]}
        note="O'Neill et al. (2017), Canine Genetics and Epidemiology. 'Can diet play a part?' is our summary, not a finding of the study."
      />
      <P>
        The study also found median longevity of 10.3 years, with musculoskeletal disorders (16.3%) and inability to stand (14.9%) the most common recorded causes of death. The authors note earlier reports of the breed&apos;s predisposition to inflammatory bowel disease and exocrine pancreatic insufficiency, both of which need a vet-led diet.
      </P>
      <Callout>
        <strong>Gut problems need a diagnosis first.</strong>{" "}Ongoing diarrhoea or weight loss in a German Shepherd should go to your vet before any food change. See <A href={dietPath("sensitive-stomach")}>sensitive stomach</A>{" "}options once your vet has ruled out a medical cause.
      </Callout>

      <TopProviders
        title="What are the best fresh dog foods for German Shepherds?"
        notes={{
          "the-farmers-dog": `Packs are portioned to each dog's calorie target, useful when a ${MALE_LB} lb male needs about ${fmt(kcalPerDayForLb(MALE_LB))} kcal a day and a ${FEMALE_LB} lb female about ${fmt(kcalPerDayForLb(FEMALE_LB))}. Its recipes met AAFCO feeding-trial requirements.`,
          ollie: "Its AAFCO statement covers all life stages including growth of large-size dogs (70 lb or more), so it suits German Shepherd puppies too.",
          "spot-and-tango": `UnKibble Beef + Barley is ${fmt(ST.nutrition?.kcalPerKg ?? 0)} kcal/kg, so a ${MALE_LB} lb male needs only about ${fmt(gramsPerDay(ST.nutrition!, MALE_LB))} g a day; its AAFCO statement names large-breed growth.`,
        }}
      />

      <H2 id="puppies">Which fresh foods are safe for German Shepherd puppies?</H2>
      <P>
        Ones whose AAFCO statement covers growth of large-size dogs (70 lb or more as adults). For these puppies AAFCO caps calcium at {AAFCO.largeBreedGrowthCaMaxDM}% of dry matter, and a food that skips the claim may not be designed for them. Here is what each brand we track states:
      </P>
      <Table
        caption="AAFCO statements and large-breed puppy growth, by brand"
        head={["Brand", "Covers large-breed growth?"]}
        rows={RANKED_BRANDS.map((x) => [<A key={x.slug} href={`/reviews/${x.slug}`}>{x.name}</A>, covers(x.aafcoStatement)])}
        note="From each brand's own AAFCO statement as recorded in our brand data (one representative statement per brand). Check the statement on the exact recipe you buy."
      />
      <P>
        Redbarn&apos;s air-dried beef is formulated for all life stages <em>except</em>{" "}growth of large-size dogs, so it isn&apos;t a German Shepherd puppy food. See our <A href={bestForPath("large-breed-puppy")}>large-breed puppy guide</A>{" "}and <A href="/articles/fresh-food-for-puppies">fresh food for puppies</A>.
      </P>

      <H2 id="grams">How much fresh food should a German Shepherd eat a day?</H2>
      <P>
        From about 330 g to over 1.2 kg a day, depending on the food. Calorie density varies more than three-fold between these recipes, so the portion depends on the recipe as much as the dog.
      </P>
      <Table
        caption="Grams per day for a neutered adult German Shepherd, by recipe"
        head={["Recipe", "kcal/kg", `${FEMALE_LB} lb`, `${MALE_LB} lb`]}
        rows={WITH_NUTRITION.map((x) => [
          <A key={x.slug} href={`/reviews/${x.slug}`}>{`${x.name}: ${x.nutrition!.recipe}`}</A>,
          fmt(x.nutrition!.kcalPerKg),
          `${fmt(gramsPerDay(x.nutrition!, FEMALE_LB))} g`,
          `${fmt(gramsPerDay(x.nutrition!, MALE_LB))} g`,
        ])}
        note="Calories per kg from each brand's own label (verified in our brand data). The Farmer's Dog and Ollie don't publish calories per kg on public pages, so their packs are portioned for you."
      />
      <P>
        At these volumes, storage matters: over a kilogram a day of a low-calorie fresh food fills a freezer fast. Denser formats need less space; compare formats in our <A href="/articles/freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food">freeze-dried vs air-dried vs fresh guide</A>.
      </P>

      <H2 id="protein-fat">How much protein and fat should a German Shepherd&apos;s food have?</H2>
      <P>
        At least {AAFCO.adult.proteinPer1000} g of protein and {AAFCO.adult.fatPer1000} g of fat per 1,000 kcal for adults (AAFCO minimums). Comparing per 1,000 kcal removes the effect of water across formats.
      </P>
      <Table
        caption="Protein and fat per 1,000 kcal in recipes with published labels"
        head={["Recipe", "Protein / 1,000 kcal", "Fat / 1,000 kcal", "Protein vs AAFCO adult minimum"]}
        rows={WITH_NUTRITION.map((x) => {
          const p = profile(x.nutrition!);
          return [`${x.name}: ${x.nutrition!.recipe}`, `${p.proteinPer1000.toFixed(0)} g`, `${p.fatPer1000.toFixed(0)} g`, `${(p.proteinPer1000 / AAFCO.adult.proteinPer1000).toFixed(1)}x`];
        })}
        note={`Guaranteed-analysis minimums from each brand's label. AAFCO adult minimums: ${AAFCO.adult.proteinPer1000} g protein, ${AAFCO.adult.fatPer1000} g fat per 1,000 kcal. Figures are for one representative recipe per brand; protein and fat alone don't confirm a food is complete.`}
      />
      <P>
        All clear the protein minimum comfortably. For a German Shepherd carrying extra weight, fat per 1,000 kcal is the number to watch; see <A href="/articles/fat-in-dog-food">fat in dog food</A>{" "}and <A href="/articles/how-much-protein-does-a-dog-need">protein per 1,000 kcal</A>.
      </P>

      <H2 id="weight">Why does weight control matter so much for German Shepherds?</H2>
      <P>
        Because joint problems lead their disorder list. Musculoskeletal disorders affected 15.2% of German Shepherds in the UK study and were the top recorded cause of death, while overweight/obesity was recorded in 5.18% (<Ext href={VC_GSD}>O&apos;Neill et al., 2017</Ext>).
      </P>
      <List
        items={[
          <><strong>Score body condition monthly.</strong>{" "}Ribs easy to feel, a visible waist; see our <A key="b" href="/articles/body-condition-score-dog">body condition guide</A>.</>,
          <><strong>Feed to the target weight if needed.</strong>{" "}Our <A key="w" href="/articles/dog-food-for-weight-loss">weight-loss calorie guide</A>{" "}shows the math.</>,
          <><strong>Count treats and chews.</strong>{" "}Big dogs get big chews; keep extras under about 10% of calories.</>,
          <><strong>Ask about joint support.</strong>{" "}See <A key="j" href={dietPath("joint-health")}>joint-health diets</A>{" "}and talk to your vet.</>,
        ]}
      />

      <H2 id="cost">How much does fresh food cost for a German Shepherd?</H2>
      <P>
        More than for most breeds, because German Shepherds eat a lot. Where a brand publishes enough to calculate it, cost per day is price per 1,000 kcal times your dog&apos;s calories:
      </P>
      <Table
        caption="Cost per day for a neutered adult German Shepherd"
        head={["Brand", "Price per 1,000 kcal", `${FEMALE_LB} lb`, `${MALE_LB} lb`, "Per 30 days (male)"]}
        rows={WITH_PRICE.map((x) => [
          <A key={x.slug} href={`/brands/${x.slug}`}>{x.name}</A>,
          fmtUsd(x.price!.usdPer1000kcal),
          fmtUsd(costPerDay(x.price!, FEMALE_LB)),
          fmtUsd(costPerDay(x.price!, MALE_LB)),
          fmtUsd(costPerDay(x.price!, MALE_LB) * 30),
        ])}
        note="From the price bases in our brand data (We Feed Raw plan starting price; Redbarn 5 lb bag one-time price). Other brands quote per meal without calories, so we can't compute a comparable figure."
      />
      <P>
        To cut cost, a <A href="/articles/fresh-dog-food-topper-vs-full-meal">fresh topper</A>{" "}on a complete base diet keeps some fresh food in the bowl for less. For subscription brands, see <A href="/articles/how-much-does-the-farmers-dog-cost">The Farmer&apos;s Dog</A>{" "}and <A href="/articles/how-much-does-ollie-cost">Ollie</A>{" "}cost breakdowns, or <A href={comparePath("the-farmers-dog-vs-ollie")}>The Farmer&apos;s Dog vs Ollie</A>.
      </P>

      <H2 id="switch">How do you switch a German Shepherd to fresh food?</H2>
      <P>
        Slowly, over about 10 days, mixing by calories rather than cups. With diarrhoea recorded in 5.24% of German Shepherds (<Ext href={VC_GSD}>O&apos;Neill et al., 2017</Ext>), a gradual switch is worth it. Follow our <A href="/articles/how-to-switch-dog-to-fresh-food">10-day plan</A>; if itchy skin or ear problems are the reason for switching, read our <A href="/articles/dog-food-allergy-elimination-diet">elimination diet guide</A>{" "}first.
      </P>

      <ArticleBrandCard slug="ollie" />

      <P>
        See every brand compared on our <A href={bestForPath("german-shepherd")}>German Shepherd hub</A>{" "}and in our <A href="/">2026 ranking</A>. Older dogs: see <A href="/articles/senior-dog-nutrition">senior dog nutrition</A>. Another large breed: our <A href="/articles/best-fresh-dog-food-for-labs">Labrador food guide</A>.
      </P>
    </>
  );
}
