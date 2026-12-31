import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { TopProviders } from "@/components/top-providers";
import { RANKED_BRANDS, getBrand, type Brand } from "@/lib/dogfood/brands";
import { comparePath } from "@/lib/dogfood/pairs";
import { bestForPath, dietPath } from "@/lib/dogfood/taxonomy";
import { AAFCO, costPerDay, fmtUsd, gramsPerDay, kcalPerDayForLb, lbToKg, profile } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table, fmt } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read in full on 2026-12-28; PLOS ONE papers via the NCBI PMC API).
const GRLS_PROFILE = "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0269425"; // Labadie et al. 2022, PLOS ONE: GRLS cohort profile
const GRLS_NEUTER = "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0209131"; // Simpson et al. 2019, PLOS ONE: gonadectomy, overweight, orthopedic injury
const KENT = "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0192578"; // Kent et al. 2018, PLOS ONE: cancer mortality in Goldens at UC Davis
const AKC_GOLDEN = "https://www.akc.org/dog-breeds/golden-retriever/";

// AKC breed standard: males 65-75 lb, females 55-65 lb.
const WEIGHTS: [number, string][] = [
  [55, "55 lb (small female)"],
  [60, "60 lb (mid female)"],
  [70, "70 lb (mid male)"],
  [75, "75 lb (large male)"],
];
const FEMALE = 60;
const MALE = 70;

const b = (slug: string) => getBrand(slug) as Brand;
const ST = b("spot-and-tango");
const PT = b("the-pets-table");
const WITH_NUTRITION = ["spot-and-tango", "the-pets-table", "we-feed-raw", "maxbone", "redbarn"].map(b).filter((x) => x.nutrition);
const WITH_PRICE = ["we-feed-raw", "redbarn"].map(b).filter((x) => x.price);
const covers = (s: string | null) => {
  if (!s) return "Not verified";
  if (/except for growth of large size/i.test(s)) return "No: excludes large-breed growth";
  if (/including (the )?growth of large size/i.test(s)) return "Yes: names large-breed growth";
  return "All life stages; large-breed growth not named";
};
const o3Limit = (lb: number) => 370 * Math.pow(lbToKg(lb), 0.75); // NRC EPA+DHA safe upper limit, mg/day

export const meta: ArticleMeta = {
  slug: "best-fresh-dog-food-for-golden-retrievers",
  title: "Best Fresh Dog Food for Golden Retrievers (2026): Calories, Health Data & Top Picks",
  seoTitle: "Best Fresh Dog Food for Golden Retrievers (2026)",
  description:
    "Best fresh dog food for Golden Retrievers: calories by weight, grams per day by recipe, why 37% of study Goldens are overweight, puppy picks and cancer facts.",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readMinutes: 11,
  category: "Buying guide",
  answer: {
    question: "What is the best fresh dog food for Golden Retrievers?",
    text: `The Farmer's Dog is our top pick for most adult Golden Retrievers: packs are portioned to each dog's calorie target, which matters in a breed where 37% of dogs in the largest US study are overweight or obese. A ${MALE} lb neutered male needs about ${fmt(kcalPerDayForLb(MALE))} kcal a day. For puppies, choose a recipe whose AAFCO statement covers growth of large-size dogs, such as Ollie or Spot & Tango UnKibble.`,
  },
  keyTakeaways: [
    `The AKC standard puts males at 65-75 lb and females at 55-65 lb: about ${fmt(kcalPerDayForLb(55))}-${fmt(kcalPerDayForLb(75))} kcal a day for a neutered adult.`,
    "In the Golden Retriever Lifetime Study, 37% of dogs still enrolled in 2021 were overweight (33%) or obese (4%).",
    "Neutered Goldens had 1.6-2.2 times the risk of becoming overweight; sedentary dogs 2.2 times the risk of very active ones.",
    "65% of Goldens necropsied at UC Davis (1989-2016) died of cancer; no food has been shown to prevent it, but keeping lean is within your control.",
  ],
  faqs: [
    {
      question: "How much fresh food should a Golden Retriever eat a day?",
      answer: `It depends on the food's calories. A ${MALE} lb neutered male needs about ${fmt(kcalPerDayForLb(MALE))} kcal a day: roughly ${fmt(gramsPerDay(PT.nutrition!, MALE))} g of a 1,457 kcal/kg fresh recipe, or ${fmt(gramsPerDay(ST.nutrition!, MALE))} g of a 4,792 kcal/kg dried one. Weigh food and adjust every 2 weeks.`,
    },
    {
      question: "Are Golden Retrievers prone to weight gain?",
      answer: "Yes. In the Golden Retriever Lifetime Study, 37% of enrolled dogs were overweight or obese by 2021. Neutering at any age and lower activity were both linked to a higher risk of becoming overweight.",
    },
    {
      question: "What should a Golden Retriever puppy eat?",
      answer: `A complete food formulated for growth of large-size dogs (70 lb or more as adults), since males reach 65-75 lb. AAFCO caps calcium at ${AAFCO.largeBreedGrowthCaMaxDM}% of dry matter for these puppies. Ollie, Spot & Tango and The Pets Table name large-breed growth on their AAFCO statements.`,
    },
    {
      question: "Can fresh food prevent cancer in Golden Retrievers?",
      answer: "No food has been shown to prevent cancer in Goldens. The Golden Retriever Lifetime Study is collecting diet data from over 3,000 dogs to look for nutritional risk factors, but it hasn't reported a diet that lowers cancer risk.",
    },
  ],
  sources: [
    { label: "Cohort profile: The Golden Retriever Lifetime Study (GRLS)", publisher: "PLOS ONE (Labadie, Page, Patterson-Kane et al.)", year: 2022, href: GRLS_PROFILE },
    { label: "Age at gonadectomy and risk of overweight/obesity and orthopedic injury in a cohort of Golden Retrievers", publisher: "PLOS ONE (Simpson, Page et al.)", year: 2019, href: GRLS_NEUTER },
    { label: "Association of cancer-related mortality, age and gonadectomy in golden retriever dogs at a veterinary academic center (1989-2016)", publisher: "PLOS ONE (Kent, Burton et al.)", year: 2018, href: KENT },
    { label: "Golden Retriever breed standard and facts", publisher: "American Kennel Club", year: 2026, href: AKC_GOLDEN },
  ],
  relatedPaths: [bestForPath("golden-retriever"), bestForPath("large-breed-puppy"), dietPath("weight-management"), dietPath("skin-and-coat")],
};

export function Body() {
  return (
    <>
      <H2 id="best">What is the best fresh dog food for Golden Retrievers?</H2>
      <P>
        One that is complete and balanced, easy to portion precisely, and, for puppies, formulated for large-breed growth. For Goldens, weight control comes first: it is the problem the breed&apos;s biggest study records most often.
      </P>
      <Table
        caption="What matters most when choosing fresh food for a Golden"
        head={["Factor", "Why it matters for Goldens", "What to check"]}
        rows={[
          ["Calorie control", "37% overweight or obese in the US lifetime study", "Calories per kg; portioned packs"],
          ["Joint load", "Overweight nearly doubled orthopedic injury risk", "Lean body condition, not just weight"],
          ["Large-breed growth", "Males reach 65-75 lb", "AAFCO statement names large-size growth"],
          ["Skin and coat", "Atopy and ear infections are tracked study outcomes", "Omega-3 source; simple recipes if allergy is suspected"],
        ]}
        note="Sources: Labadie et al. (2022); Simpson et al. (2019); AKC breed standard."
      />
      <P>
        Every brand is scored with the same <A href="/how-we-rank">ranking method</A>; this guide shows how the numbers work out for a Golden.
      </P>

      <H2 id="calories">How many calories does a Golden Retriever need?</H2>
      <P>
        About {fmt(kcalPerDayForLb(55))}-{fmt(kcalPerDayForLb(75))} kcal a day for a neutered adult within the breed standard: males 65-75 lb and females 55-65 lb (<Ext href={AKC_GOLDEN}>AKC</Ext>).
      </P>
      <Table
        caption="Daily calories for a Golden Retriever by weight and life stage"
        head={["Body weight", "Neutered adult", "Active adult", "Senior", "Weight loss (at target)"]}
        rows={WEIGHTS.map(([lb, label]) => [
          label,
          `${fmt(kcalPerDayForLb(lb))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "active"))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "senior"))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "weight-loss"))} kcal`,
        ])}
        note="Resting energy = 70 x kg^0.75; factors 1.6 (neutered adult), 2.0 (active), 1.4 (senior), 1.0 at target weight. Starting estimates: weigh your dog and adjust."
      />
      <P>
        The gap between a sedentary senior and an active adult at {MALE} lb is about {fmt(kcalPerDayForLb(MALE, "active") - kcalPerDayForLb(MALE, "senior"))} kcal a day. Our <A href="/articles/how-much-fresh-food-to-feed-a-dog">feeding guide</A>{" "}turns calories into portions.
      </P>

      <H2 id="overweight">How common is overweight in Golden Retrievers?</H2>
      <P>
        Very common. The Golden Retriever Lifetime Study has followed 3,044 US Goldens since 2012-2015; by May 2021, vets scored 37% of the dogs still enrolled as overweight or obese (<Ext href={GRLS_PROFILE}>Labadie et al., 2022</Ext>).
      </P>
      <Table
        caption="Body condition of Goldens enrolled in the Golden Retriever Lifetime Study (May 2021)"
        head={["Body condition (Purina 9-point scale)", "Dogs", "Share"]}
        rows={[
          ["Underweight", "16", "1%"],
          ["Normal (BCS 4-5)", "1,198", "53%"],
          ["Overweight (BCS 6-7)", "738", "33%"],
          ["Obese (BCS 8-9)", "82", "4%"],
          ["Missing", "217", "10%"],
        ]}
        note="Labadie et al. (2022), Table 2: the 2,251 dogs still enrolled, median age 8.3 years. Scored at the annual vet visit."
      />
      <P>
        A score of 6 or more means ribs are hard to feel under fat. Learn to score your own dog with our <A href="/articles/body-condition-score-dog">body condition guide</A>.
      </P>

      <TopProviders
        title="What are the best fresh dog foods for Golden Retrievers?"
        notes={{
          "the-farmers-dog": `Packs are portioned to each dog's calorie target, about ${fmt(kcalPerDayForLb(MALE))} kcal a day for a ${MALE} lb neutered male Golden and ${fmt(kcalPerDayForLb(FEMALE))} for a ${FEMALE} lb female. Its recipes met AAFCO feeding-trial requirements.`,
          ollie: "Its AAFCO statement covers all life stages including growth of large-size dogs (70 lb or more), the range a male Golden can reach, so it suits Golden puppies too.",
          "spot-and-tango": `UnKibble Beef + Barley is ${fmt(ST.nutrition?.kcalPerKg ?? 0)} kcal/kg, so a ${MALE} lb Golden needs about ${fmt(gramsPerDay(ST.nutrition!, MALE))} g a day; its AAFCO statement names large-breed growth.`,
        }}
      />

      <H2 id="neutering">Does neutering make Goldens gain weight?</H2>
      <P>
        It raises the risk. Among 2,764 study dogs followed from youth, neutered Goldens were 1.6-2.2 times as likely to become overweight as intact dogs, whatever their age at surgery (<Ext href={GRLS_NEUTER}>Simpson et al., 2019</Ext>).
      </P>
      <Table
        caption="Risk of becoming overweight or obese, by age at spay or neuter"
        head={["Age at spay/neuter", "Adjusted hazard ratio vs intact", "Orthopedic injury risk vs intact"]}
        rows={[
          ["Intact", "1.0 (reference)", "1.0 (reference)"],
          ["6 months or younger", "1.81", "4.06"],
          ["6-12 months", "2.21", "1.62 (not significant)"],
          ["Over 12 months", "1.56", "0.64 (not significant)"],
        ]}
        note="Simpson et al. (2019), adjusted for age at enrolment, activity and sex. Orthopedic injury = cruciate ligament injury or osteoarthritis (63 cases). Associations, not proof of cause. Funders included pet food and veterinary companies."
      />
      <P>
        Being overweight nearly doubled the risk of those joint injuries (hazard ratio 1.97). Our calculator already uses a lower factor for neutered adults (1.6 x resting energy, against 1.8 intact). After surgery, re-weigh every 2 weeks; see our <A href="/articles/dog-food-for-weight-loss">weight-loss calorie guide</A>.
      </P>

      <H2 id="activity">How much does activity change a Golden&apos;s food needs?</H2>
      <P>
        A lot. In the same study, moderately active Goldens had 1.48 times and sedentary ones 2.22 times the risk of becoming overweight compared with very active dogs.
      </P>
      <Table
        caption="Owner-reported activity and risk of overweight in Goldens"
        head={["Activity level", "Share of the 639 dogs that became overweight", "Adjusted hazard ratio"]}
        rows={[
          ["Very active", "14%", "1.0 (reference)"],
          ["Moderately active", "76%", "1.48"],
          ["Sedentary", "11%", "2.22"],
        ]}
        note="Simpson et al. (2019), Table 1: the 'share' column is the activity mix of the 639 dogs that became overweight."
      />
      <P>
        For a {MALE} lb Golden, the difference between our neutered-adult and active estimates is {fmt(kcalPerDayForLb(MALE, "active") - kcalPerDayForLb(MALE))} kcal a day. If walks shrink in winter or with age, cut portions to match rather than waiting for the scale. See <A href={dietPath("weight-management")}>weight management diets</A>.
      </P>

      <H2 id="cancer">Can diet lower a Golden&apos;s cancer risk?</H2>
      <P>
        No diet has been shown to. Goldens carry a high cancer burden: of 652 Goldens necropsied at UC Davis between 1989 and 2016, 65% died because of cancer, at a median age of 9.8 years (<Ext href={KENT}>Kent et al., 2018</Ext>).
      </P>
      <Table
        caption="Most common cancers in Goldens that died of cancer (UC Davis necropsies)"
        head={["Cancer type", "Share of cancer deaths"]}
        rows={[
          ["Hemangiosarcoma", "22.6%"],
          ["Lymphoid (lymphoma, leukemia)", "18.4%"],
          ["Carcinomas", "13.0%"],
          ["Other sarcomas", "9.9%"],
          ["Meningioma", "8.7%"],
          ["Histiocytic", "7.8%"],
          ["Osteosarcoma", "6.8%"],
        ]}
        note="Kent et al. (2018), 424 cancer deaths. A referral-hospital population: studies of UK and Scandinavian Goldens found lower cancer rates (20-39%), as the GRLS cohort profile notes."
      />
      <P>
        The lifetime study collects diet data every year precisely to look for nutritional risk factors, but no result yet links a food type to lower risk. Be wary of brand claims about cancer. Keeping a Golden lean and seeing the vet early about any new lump are steps you control.
      </P>

      <H2 id="puppies">Which fresh foods are safe for Golden Retriever puppies?</H2>
      <P>
        Ones whose AAFCO statement covers growth of large-size dogs (70 lb or more as adults); male Goldens reach 65-75 lb. For these puppies AAFCO caps calcium at {AAFCO.largeBreedGrowthCaMaxDM}% of dry matter.
      </P>
      <Table
        caption="AAFCO statements and large-breed puppy growth, by brand"
        head={["Brand", "Covers large-breed growth?"]}
        rows={RANKED_BRANDS.map((x) => [<A key={x.slug} href={`/reviews/${x.slug}`}>{x.name}</A>, covers(x.aafcoStatement)])}
        note="From each brand's own AAFCO statement as recorded in our brand data (one representative statement per brand). Check the statement on the exact recipe you buy."
      />
      <P>
        Timing of neutering matters too: surgery at 6 months or younger was linked to about 4 times the risk of joint injury, so discuss timing with your vet. See our <A href={bestForPath("large-breed-puppy")}>large-breed puppy guide</A>, <A href="/articles/calcium-phosphorus-ratio-dog-food">calcium to phosphorus ratio guide</A>{" "}and <A href="/articles/fresh-food-for-puppies">fresh food for puppies</A>.
      </P>

      <H2 id="grams">How much fresh food should a Golden eat a day?</H2>
      <P>
        From about 280 g to over 1 kg a day, depending on the food. Calorie density varies more than three-fold between these recipes.
      </P>
      <Table
        caption="Grams per day for a neutered adult Golden, by recipe"
        head={["Recipe", "kcal/kg", `${FEMALE} lb`, `${MALE} lb`]}
        rows={WITH_NUTRITION.map((x) => [
          <A key={x.slug} href={`/reviews/${x.slug}`}>{`${x.name}: ${x.nutrition!.recipe}`}</A>,
          fmt(x.nutrition!.kcalPerKg),
          `${fmt(gramsPerDay(x.nutrition!, FEMALE))} g`,
          `${fmt(gramsPerDay(x.nutrition!, MALE))} g`,
        ])}
        note="Calories per kg from each brand's own label (verified in our brand data). The Farmer's Dog and Ollie don't publish calories per kg on public pages, so their packs are portioned for you."
      />
      <Callout>
        <strong>Goldens and treats:</strong>{" "}a 10% overpour for a {MALE} lb Golden adds about {fmt(kcalPerDayForLb(MALE) * 0.1)} kcal a day. Weigh food in grams, and count treats in the daily total.
      </Callout>

      <H2 id="protein-fat">How much protein and fat should a Golden&apos;s food have?</H2>
      <P>
        At least {AAFCO.adult.proteinPer1000} g of protein and {AAFCO.adult.fatPer1000} g of fat per 1,000 kcal for adults (AAFCO minimums). For a Golden prone to weight gain, fat per 1,000 kcal is the number to compare.
      </P>
      <Table
        caption="Protein and fat per 1,000 kcal in recipes with published labels"
        head={["Recipe", "Protein / 1,000 kcal", "Fat / 1,000 kcal", "Protein vs AAFCO adult minimum"]}
        rows={WITH_NUTRITION.map((x) => {
          const p = profile(x.nutrition!);
          return [`${x.name}: ${x.nutrition!.recipe}`, `${p.proteinPer1000.toFixed(0)} g`, `${p.fatPer1000.toFixed(0)} g`, `${(p.proteinPer1000 / AAFCO.adult.proteinPer1000).toFixed(1)}x`];
        })}
        note="Guaranteed-analysis minimums from each brand's label; one representative recipe per brand. Protein and fat alone don't confirm a food is complete."
      />
      <P>
        See <A href="/articles/fat-in-dog-food">fat in dog food</A>{" "}and <A href="/articles/how-much-protein-does-a-dog-need">protein per 1,000 kcal</A>.
      </P>

      <H2 id="skin">What should you feed a Golden with skin or ear problems?</H2>
      <P>
        Start with a vet diagnosis, not a food switch. The lifetime study names hypothyroidism and allergies among diseases commonly documented in Goldens and tracks atopy and ear infections as outcomes; each needs a different plan (<Ext href={GRLS_PROFILE}>Labadie et al., 2022</Ext>).
      </P>
      <List
        items={[
          <><strong>Suspected food allergy:</strong>{" "}follow our <A key="e" href="/articles/dog-food-allergy-elimination-diet">elimination diet guide</A>; a single-protein recipe makes the trial easier.</>,
          <><strong>Coat and skin support:</strong>{" "}omega-3s from fish oil support the skin barrier slowly. The NRC safe upper limit for a {MALE} lb Golden is about {fmt(o3Limit(MALE))} mg EPA+DHA a day; see our <A key="o" href="/articles/omega-3-for-dogs">omega-3 guide</A>.</>,
          <><strong>Compare recipes:</strong>{" "}see <A key="s" href={dietPath("skin-and-coat")}>skin and coat diets</A>.</>,
        ]}
      />

      <H2 id="cost">How much does fresh food cost for a Golden?</H2>
      <P>
        Where a brand publishes enough to calculate it, cost per day is price per 1,000 kcal times your dog&apos;s calories:
      </P>
      <Table
        caption="Cost per day for a neutered adult Golden"
        head={["Brand", "Price per 1,000 kcal", `${FEMALE} lb`, `${MALE} lb`, "Per 30 days (male)"]}
        rows={WITH_PRICE.map((x) => [
          <A key={x.slug} href={`/brands/${x.slug}`}>{x.name}</A>,
          fmtUsd(x.price!.usdPer1000kcal),
          fmtUsd(costPerDay(x.price!, FEMALE)),
          fmtUsd(costPerDay(x.price!, MALE)),
          fmtUsd(costPerDay(x.price!, MALE) * 30),
        ])}
        note="From the price bases in our brand data (We Feed Raw plan starting price; Redbarn 5 lb bag one-time price). Other brands quote per meal without calories, so we can't compute a comparable figure."
      />
      <P>
        To cut cost, a <A href="/articles/fresh-dog-food-topper-vs-full-meal">fresh topper</A>{" "}keeps some fresh food in the bowl. See <A href="/articles/how-much-does-the-farmers-dog-cost">The Farmer&apos;s Dog</A>{" "}and <A href="/articles/how-much-does-ollie-cost">Ollie</A>{" "}cost breakdowns, or <A href={comparePath("the-farmers-dog-vs-ollie")}>The Farmer&apos;s Dog vs Ollie</A>.
      </P>

      <H2 id="switch">How do you switch a Golden to fresh food?</H2>
      <P>
        Gradually, over about 10 days, mixing by calories rather than cups so the total stays on target. Follow our <A href="/articles/how-to-switch-dog-to-fresh-food">10-day plan</A>.
      </P>

      <ArticleBrandCard slug="the-pets-table" />

      <P>
        See every brand compared on our <A href={bestForPath("golden-retriever")}>Golden Retriever hub</A>, in our <A href="/">2026 ranking</A>, or read our <A href="/articles/best-fresh-dog-food-for-labs">Labrador guide</A>{" "}for the Golden&apos;s closest cousin and our <A href="/articles/senior-dog-nutrition">senior nutrition guide</A>{" "}for older dogs.
      </P>
    </>
  );
}
