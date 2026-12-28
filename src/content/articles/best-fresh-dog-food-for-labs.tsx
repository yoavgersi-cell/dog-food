import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { TopProviders } from "@/components/top-providers";
import { RANKED_BRANDS, getBrand, type Brand } from "@/lib/dogfood/brands";
import { comparePath } from "@/lib/dogfood/pairs";
import { bestForPath, dietPath } from "@/lib/dogfood/taxonomy";
import { AAFCO, costPerDay, fmtUsd, gramsPerDay, kcalPerDayForLb, profile } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table, fmt } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read on 2026-12-14).
const VC_LAB = "https://link.springer.com/article/10.1186/s40575-018-0064-x"; // McGreevy, Wilson, O'Neill et al. 2018, Canine Genet Epidemiol 5:8

// VetCompass 2013: mean ADULT bodyweight of UK Labrador retrievers.
const MALE_KG = 35.2;
const FEMALE_KG = 30.4;
const toLb = (kg: number) => Math.round(kg * 2.20462 * 10) / 10;
const MALE_LB = toLb(MALE_KG); // 77.6
const FEMALE_LB = toLb(FEMALE_KG); // 67.0
const WEIGHTS: [number, string][] = [
  [55, "55 lb"],
  [FEMALE_LB, `${FEMALE_LB} lb (female mean)`],
  [MALE_LB, `${MALE_LB} lb (male mean)`],
  [85, "85 lb"],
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
  slug: "best-fresh-dog-food-for-labs",
  title: "Best Fresh Dog Food for Labs (2026): Calories, Health Data & Top Picks",
  seoTitle: "Best Fresh Dog Food for Labs (2026)",
  description:
    "The best fresh dog food for Labs: calories at real adult weights, grams per day by recipe, why neutered males gain weight, top health issues and puppy picks.",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readMinutes: 10,
  category: "Buying guide",
  answer: {
    question: "What is the best fresh dog food for Labs?",
    text: `The Farmer's Dog is our top pick for most adult Labrador retrievers: packs are portioned to each dog's calorie target, which matters in a breed where overweight is the most common diagnosis. A ${MALE_LB} lb neutered male needs about ${fmt(kcalPerDayForLb(MALE_LB))} kcal a day. For puppies, choose a recipe whose AAFCO statement covers growth of large-size dogs, such as Ollie or Spot & Tango UnKibble.`,
  },
  keyTakeaways: [
    `UK vet records put the mean adult Lab at ${MALE_KG} kg (${MALE_LB} lb) for males and ${FEMALE_KG} kg (${FEMALE_LB} lb) for females: about ${fmt(kcalPerDayForLb(FEMALE_LB))}-${fmt(kcalPerDayForLb(MALE_LB))} kcal a day neutered.`,
    "Overweight/obesity was recorded in 8.8% of Labs, one of the three most common disorders, alongside ear infections (10.4%) and joint disease (5.5%).",
    "Neutered males were nearly three times as likely to be recorded overweight as entire males (11.4% vs 4.1%), so recheck portions after neutering.",
    "Labs' median longevity was 12.0 years, but 10.7 years for chocolate Labs, who also had more ear and skin disease.",
  ],
  faqs: [
    {
      question: "How much fresh food should a Lab eat a day?",
      answer: `It depends on the food's calories. A ${MALE_LB} lb neutered male needs about ${fmt(kcalPerDayForLb(MALE_LB))} kcal a day: roughly ${fmt(gramsPerDay(b("the-pets-table").nutrition ?? ST.nutrition!, MALE_LB))} g of a 1,457 kcal/kg fresh recipe, or ${fmt(gramsPerDay(ST.nutrition!, MALE_LB))} g of a 4,792 kcal/kg dried one. Weigh food and adjust every 2 weeks.`,
    },
    {
      question: "Are Labradors prone to obesity?",
      answer: "Yes. Overweight/obesity was recorded in 8.8% of Labs under UK veterinary care, one of the breed's three most common disorders. In males it was linked to neutering: 11.4% of neutered males vs 4.1% of entire males.",
    },
    {
      question: "What should a Labrador puppy eat?",
      answer: `A complete food formulated for growth of large-size dogs (70 lb or more as adults), since the average adult male Lab is about ${MALE_LB} lb. AAFCO caps calcium at ${AAFCO.largeBreedGrowthCaMaxDM}% of dry matter for these puppies. Ollie, Spot & Tango and The Pets Table name large-breed growth on their AAFCO statements.`,
    },
    {
      question: "How long do Labradors live?",
      answer: "The median longevity in UK vet records was 12.0 years: 12.1 years for black and yellow Labs and 10.7 years for chocolate Labs. Musculoskeletal disorders (24.5%) and cancer (21.1%) were the most common recorded causes of death.",
    },
  ],
  sources: [
    { label: "Labrador retrievers under primary veterinary care in the UK: demography, mortality and disorders", publisher: "Canine Genetics and Epidemiology (McGreevy, Wilson, O'Neill et al.)", year: 2018, href: VC_LAB },
  ],
  relatedPaths: [bestForPath("labrador-retriever"), bestForPath("large-breed-puppy"), dietPath("weight-management"), dietPath("joint-health")],
};

export function Body() {
  return (
    <>
      <H2 id="best">What is the best fresh dog food for Labs?</H2>
      <P>
        The best fresh dog food for a Labrador retriever is complete and balanced, easy to portion precisely, and, for puppies, formulated for large-breed growth. Portion control comes first for this breed: overweight is one of its most common recorded problems.
      </P>
      <Table
        caption="What matters most when choosing fresh food for a Lab"
        head={["Factor", "Why it matters for Labs", "What to check"]}
        rows={[
          ["Calorie control", "Overweight/obesity: 8.8% of Labs in vet records", "Calories per kg; portioned packs"],
          ["Joint load", "Musculoskeletal disorders: 12.6%, top cause of death", "Lean body condition, not just weight"],
          ["Large-breed growth", `Mean adult male is about ${MALE_LB} lb`, "AAFCO statement names large-size growth"],
          ["Ears and skin", "Ear disorders 10.6%, skin 9.7%", "Simple recipes if food allergy is suspected"],
        ]}
      />
      <P>
        Every brand is scored with the same <A href="/how-we-rank">ranking method</A>; this guide shows how the numbers work out for a Lab.
      </P>

      <H2 id="calories">How many calories does a Labrador need?</H2>
      <P>
        About {fmt(kcalPerDayForLb(FEMALE_LB))}-{fmt(kcalPerDayForLb(MALE_LB))} kcal a day for a neutered adult at the breed&apos;s average weights. Among 33,320 Labs in UK vet records, adult males averaged {MALE_KG} kg and females {FEMALE_KG} kg (<Ext href={VC_LAB}>McGreevy et al., 2018</Ext>).
      </P>
      <Table
        caption="Daily calories for a Labrador by weight and life stage"
        head={["Body weight", "Neutered adult", "Senior / less active", "Weight loss (at target)"]}
        rows={WEIGHTS.map(([lb, label]) => [
          label,
          `${fmt(kcalPerDayForLb(lb))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "senior"))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "weight-loss"))} kcal`,
        ])}
        note="Resting energy = 70 x kg^0.75; factors 1.6 (neutered adult), 1.4 (senior), 1.0 at target weight. Starting estimates: weigh your dog and adjust. Working gundogs need more."
      />
      <P>
        Males and females differ by about {fmt(kcalPerDayForLb(MALE_LB) - kcalPerDayForLb(FEMALE_LB))} kcal a day at their averages. Our <A href="/articles/how-much-fresh-food-to-feed-a-dog">feeding guide</A>{" "}turns calories into portions.
      </P>

      <H2 id="health">What health problems should a Lab&apos;s diet account for?</H2>
      <P>
        Joints, ears, the gut, skin and weight. In a random sample of 2,074 Labs under UK veterinary care in 2013, 61.6% had at least one disorder recorded (<Ext href={VC_LAB}>McGreevy et al., 2018</Ext>).
      </P>
      <Table
        caption="Most common disorders in Labrador retrievers under UK veterinary care (2013)"
        head={["Disorder", "Share of Labs", "Can diet play a part?"]}
        rows={[
          ["Musculoskeletal (all)", "12.6%", "Partly: body weight affects joint load"],
          ["Ear (all)", "10.6%", "Sometimes, as part of allergy"],
          ["Ear infection (otitis externa)", "10.4%", "Sometimes, as part of allergy"],
          ["Gastrointestinal (all)", "10.1%", "Yes: diet changes and food reactions"],
          ["Skin (all)", "9.7%", "Sometimes, if food allergy is involved"],
          ["Overweight/obesity", "8.8%", "Yes: calories"],
          ["Degenerative joint disease", "5.5%", "Partly: keeping lean supports joints"],
        ]}
        note="McGreevy, Wilson, O'Neill et al. (2018), Canine Genetics and Epidemiology. 'Can diet play a part?' is our summary, not a finding of the study."
      />
      <P>
        Of deaths with a recorded cause, the most common were musculoskeletal disorders (24.5%) and cancer (21.1%). Median longevity was 12.0 years overall.
      </P>

      <TopProviders
        title="What are the best fresh dog foods for Labs?"
        notes={{
          "the-farmers-dog": `Packs are portioned to each dog's calorie target, about ${fmt(kcalPerDayForLb(MALE_LB))} kcal a day for an average neutered male Lab and ${fmt(kcalPerDayForLb(FEMALE_LB))} for a female. Its recipes met AAFCO feeding-trial requirements.`,
          ollie: "Its AAFCO statement covers all life stages including growth of large-size dogs (70 lb or more), so it suits Lab puppies too.",
          "spot-and-tango": `UnKibble Beef + Barley is ${fmt(ST.nutrition?.kcalPerKg ?? 0)} kcal/kg, so an average male Lab needs about ${fmt(gramsPerDay(ST.nutrition!, MALE_LB))} g a day; its AAFCO statement names large-breed growth.`,
        }}
      />

      <H2 id="neutering">Why do neutered Labs gain weight, and what should you change?</H2>
      <P>
        In the UK study, overweight/obesity was recorded in 11.4% of neutered males against 4.1% of entire males. In females the difference (12.5% vs 8.3%) wasn&apos;t statistically significant (<Ext href={VC_LAB}>McGreevy et al., 2018</Ext>).
      </P>
      <Table
        caption="Overweight/obesity by sex and neuter status in Labs"
        head={["Group", "Recorded overweight/obese"]}
        rows={[
          ["Entire males", "4.1%"],
          ["Neutered males", "11.4%"],
          ["Entire females", "8.3%"],
          ["Neutered females", "12.5% (difference not significant)"],
        ]}
        note="McGreevy et al. (2018). Associations, not proof that neutering causes weight gain."
      />
      <P>
        Our calculator already uses a lower factor for neutered adults (1.6 x resting energy, against 1.8 for intact adults). After neutering, re-weigh your Lab every 2 weeks and check body condition; see our <A href="/articles/body-condition-score-dog">body condition guide</A>{" "}and <A href="/articles/dog-food-for-weight-loss">weight-loss calorie guide</A>.
      </P>

      <H2 id="puppies">Which fresh foods are safe for Labrador puppies?</H2>
      <P>
        Ones whose AAFCO statement covers growth of large-size dogs (70 lb or more as adults); the average adult male Lab passes that line. For these puppies AAFCO caps calcium at {AAFCO.largeBreedGrowthCaMaxDM}% of dry matter.
      </P>
      <Table
        caption="AAFCO statements and large-breed puppy growth, by brand"
        head={["Brand", "Covers large-breed growth?"]}
        rows={RANKED_BRANDS.map((x) => [<A key={x.slug} href={`/reviews/${x.slug}`}>{x.name}</A>, covers(x.aafcoStatement)])}
        note="From each brand's own AAFCO statement as recorded in our brand data (one representative statement per brand). Check the statement on the exact recipe you buy."
      />
      <P>
        See our <A href={bestForPath("large-breed-puppy")}>large-breed puppy guide</A>{" "}and <A href="/articles/fresh-food-for-puppies">fresh food for puppies</A>.
      </P>

      <H2 id="grams">How much fresh food should a Lab eat a day?</H2>
      <P>
        From about 300 g to over 1.1 kg a day, depending on the food. Calorie density varies more than three-fold between these recipes.
      </P>
      <Table
        caption="Grams per day for a neutered adult Lab, by recipe"
        head={["Recipe", "kcal/kg", `${FEMALE_LB} lb`, `${MALE_LB} lb`]}
        rows={WITH_NUTRITION.map((x) => [
          <A key={x.slug} href={`/reviews/${x.slug}`}>{`${x.name}: ${x.nutrition!.recipe}`}</A>,
          fmt(x.nutrition!.kcalPerKg),
          `${fmt(gramsPerDay(x.nutrition!, FEMALE_LB))} g`,
          `${fmt(gramsPerDay(x.nutrition!, MALE_LB))} g`,
        ])}
        note="Calories per kg from each brand's own label (verified in our brand data). The Farmer's Dog and Ollie don't publish calories per kg on public pages, so their packs are portioned for you."
      />
      <Callout>
        <strong>Labs and scoops:</strong>{" "}with a dense food, a 10% overpour for an average male adds about {fmt(kcalPerDayForLb(MALE_LB) * 0.1)} kcal a day. Weigh food in grams or use pre-portioned packs.
      </Callout>

      <H2 id="protein-fat">How much protein and fat should a Lab&apos;s food have?</H2>
      <P>
        At least {AAFCO.adult.proteinPer1000} g of protein and {AAFCO.adult.fatPer1000} g of fat per 1,000 kcal for adults (AAFCO minimums). For a Lab watching its weight, fat per 1,000 kcal is the number to compare.
      </P>
      <Table
        caption="Protein and fat per 1,000 kcal in recipes with published labels"
        head={["Recipe", "Protein / 1,000 kcal", "Fat / 1,000 kcal", "Protein vs AAFCO adult minimum"]}
        rows={WITH_NUTRITION.map((x) => {
          const p = profile(x.nutrition!);
          return [`${x.name}: ${x.nutrition!.recipe}`, `${p.proteinPer1000.toFixed(0)} g`, `${p.fatPer1000.toFixed(0)} g`, `${(p.proteinPer1000 / AAFCO.adult.proteinPer1000).toFixed(1)}x`];
        })}
        note={`Guaranteed-analysis minimums from each brand's label; one representative recipe per brand. Protein and fat alone don't confirm a food is complete.`}
      />
      <P>
        See <A href="/articles/fat-in-dog-food">fat in dog food</A>, <A href="/articles/how-much-protein-does-a-dog-need">protein per 1,000 kcal</A>{" "}and <A href={dietPath("weight-management")}>weight management</A>{" "}diets.
      </P>

      <H2 id="chocolate">Do chocolate Labs need a different diet?</H2>
      <P>
        Not a different diet, but closer attention. Chocolate Labs had a median longevity of 10.7 years against 12.1 for black and yellow Labs, and more ear infections (23.4% vs 12.8% in black Labs) and pyo-traumatic dermatitis (4.0% vs 1.1%) (<Ext href={VC_LAB}>McGreevy et al., 2018</Ext>).
      </P>
      <List
        items={[
          <><strong>Check ears and skin often.</strong>{" "}Recurrent problems are worth a vet visit before any food change.</>,
          <><strong>Rule food in or out properly.</strong>{" "}If your vet suspects food allergy, follow our <A key="e" href="/articles/dog-food-allergy-elimination-diet">elimination diet guide</A>.</>,
          <><strong>Keep the same calorie discipline.</strong>{" "}Coat colour doesn&apos;t change calorie needs.</>,
        ]}
      />

      <H2 id="cost">How much does fresh food cost for a Lab?</H2>
      <P>
        Where a brand publishes enough to calculate it, cost per day is price per 1,000 kcal times your dog&apos;s calories:
      </P>
      <Table
        caption="Cost per day for a neutered adult Lab"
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
        To cut cost, a <A href="/articles/fresh-dog-food-topper-vs-full-meal">fresh topper</A>{" "}keeps some fresh food in the bowl. See <A href="/articles/how-much-does-the-farmers-dog-cost">The Farmer&apos;s Dog</A>{" "}and <A href="/articles/how-much-does-ollie-cost">Ollie</A>{" "}cost breakdowns, or <A href={comparePath("the-farmers-dog-vs-ollie")}>The Farmer&apos;s Dog vs Ollie</A>.
      </P>

      <H2 id="switch">How do you switch a Lab to fresh food?</H2>
      <P>
        Gradually, over about 10 days, mixing by calories rather than cups; gut disorders affected 10.1% of Labs in vet records. Follow our <A href="/articles/how-to-switch-dog-to-fresh-food">10-day plan</A>.
      </P>

      <ArticleBrandCard slug="ollie" />

      <P>
        See every brand compared on our <A href={bestForPath("labrador-retriever")}>Labrador hub</A>, in our <A href="/">2026 ranking</A>, our <A href="/articles/best-fresh-dog-food-for-golden-retrievers">Golden Retriever guide</A>{" "}for the Lab&apos;s closest cousin, and our <A href="/articles/best-fresh-dog-food-for-german-shepherds">German Shepherd guide</A>{" "}for another large breed, or our <A href="/articles/best-fresh-dog-food-for-pitbulls">pit bull guide</A>{" "}for a muscular medium breed.
      </P>
    </>
  );
}
