import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { TopProviders } from "@/components/top-providers";
import { RANKED_BRANDS, getBrand, type Brand } from "@/lib/dogfood/brands";
import { comparePath } from "@/lib/dogfood/pairs";
import { bestForPath, dietPath } from "@/lib/dogfood/taxonomy";
import { AAFCO, costPerDay, fmtUsd, gramsPerDay, kcalPerDayForLb, profile } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table, fmt } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read on 2026-12-21).
const VC_SBT = "https://pmc.ncbi.nlm.nih.gov/articles/PMC7510130/"; // Pegram, O'Neill et al. 2020, Canine Med Genet 7:13 (full text read via NCBI PMC)
const UKC_APBT = "https://www.ukcdogs.com/american-pit-bull-terrier"; // UKC breed standard, revised May 1, 2017
const AKC_AST = "https://www.akc.org/dog-breeds/american-staffordshire-terrier/";
const AKC_SBT = "https://www.akc.org/dog-breeds/staffordshire-bull-terrier/";

// VetCompass 2016: median bodyweight of UK Staffordshire Bull Terriers (all ages with a weight recorded).
const SBT_KG = 20.2;
const SBT_LB = Math.round(SBT_KG * 2.20462 * 10) / 10; // 44.5

// UKC "desirable weight" for the American Pit Bull Terrier: females 30-50 lb, males 35-60 lb.
const WEIGHTS: [number, string][] = [
  [30, "30 lb (small female)"],
  [SBT_LB, `${SBT_LB} lb (UK Staffie median)`],
  [50, "50 lb (large female)"],
  [60, "60 lb (large male)"],
  [70, "70 lb (large AmStaff male)"],
];
const LO = 35;
const HI = 60;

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
  slug: "best-fresh-dog-food-for-pitbulls",
  title: "Best Fresh Dog Food for Pit Bulls (2026): Calories, Skin Health & Top Picks",
  seoTitle: "Best Fresh Dog Food for Pitbulls (2026)",
  description:
    "The best fresh dog food for pit bulls: calories by weight, grams per day by recipe, what vet records show about skin allergies, and which foods suit puppies.",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readMinutes: 10,
  category: "Buying guide",
  answer: {
    question: "What is the best fresh dog food for pit bulls?",
    text: `The Farmer's Dog is our top pick for most adult pit bulls: packs are portioned to each dog's calorie target, about ${fmt(kcalPerDayForLb(LO))}-${fmt(kcalPerDayForLb(HI))} kcal a day across the UKC's 35-60 lb range for males. Pit bulls are muscular but medium-sized, so most puppies don't need a large-breed growth formula; bigger AmStaff-type dogs heading past 70 lb do.`,
  },
  keyTakeaways: [
    `The UKC standard gives a desirable weight of 35-60 lb for male American Pit Bull Terriers and 30-50 lb for females: about ${fmt(kcalPerDayForLb(30))}-${fmt(kcalPerDayForLb(HI))} kcal a day neutered.`,
    "In UK vet records, Staffordshire Bull Terriers had higher odds of atopic dermatitis (OR 1.88), skin masses (OR 1.80) and seizure disorder (OR 2.06) than other dogs.",
    "The same study found lower odds of periodontal disease (OR 0.41) and patellar luxation (OR 0.15), and no difference in aggression.",
    "Most pit bulls stay under 70 lb, the line where AAFCO's large-breed growth rules apply; large American Staffordshire Terrier males reach it.",
  ],
  faqs: [
    {
      question: "How much fresh food should a pit bull eat a day?",
      answer: `It depends on the food's calories. A 50 lb neutered pit bull needs about ${fmt(kcalPerDayForLb(50))} kcal a day: roughly ${fmt(gramsPerDay(b("the-pets-table").nutrition ?? ST.nutrition!, 50))} g of a 1,457 kcal/kg fresh recipe, or ${fmt(gramsPerDay(ST.nutrition!, 50))} g of a 4,792 kcal/kg dried one. Weigh food and adjust every 2 weeks.`,
    },
    {
      question: "Are pit bulls prone to skin allergies?",
      answer: "The closest vet-records evidence comes from Staffordshire Bull Terriers, a related bull-and-terrier breed: they had 1.88 times the odds of atopic dermatitis of other dogs in UK practices, though only 1.99% were diagnosed in the study year. Food is one possible trigger, and a vet-guided elimination diet is the way to find out.",
    },
    {
      question: "Do pit bull puppies need large-breed puppy food?",
      answer: `Usually not. AAFCO's large-breed growth rules apply to dogs expected to reach 70 lb or more as adults, and the UKC's desirable range for pit bulls tops out at 60 lb. If your puppy's parents are big American Staffordshire Terrier types (AKC: males up to 70 lb), choose a food that names growth of large-size dogs; it caps calcium at ${AAFCO.largeBreedGrowthCaMaxDM}% of dry matter.`,
    },
    {
      question: "Do pit bulls need a high-protein diet?",
      answer: `They need enough, not a lot more. AAFCO's adult minimum is ${AAFCO.adult.proteinPer1000} g of protein per 1,000 kcal, and every fresh recipe with a published label in this guide clears it by a wide margin. Compare fat per 1,000 kcal too if your dog gains weight easily.`,
    },
  ],
  sources: [
    { label: "Staffordshire Bull Terriers in the UK: their disorder predispositions and protections", publisher: "Canine Medicine and Genetics (Pegram, O'Neill et al.)", year: 2020, href: VC_SBT },
    { label: "American Pit Bull Terrier breed standard", publisher: "United Kennel Club", year: 2017, href: UKC_APBT },
    { label: "American Staffordshire Terrier breed information", publisher: "American Kennel Club", year: 2026, href: AKC_AST },
    { label: "Staffordshire Bull Terrier breed information", publisher: "American Kennel Club", year: 2026, href: AKC_SBT },
  ],
  relatedPaths: [
    bestForPath("american-pit-bull-terrier"),
    bestForPath("american-staffordshire-terrier"),
    bestForPath("staffordshire-bull-terrier"),
    dietPath("allergies"),
    dietPath("skin-and-coat"),
  ],
};

export function Body() {
  return (
    <>
      <H2 id="best">What is the best fresh dog food for pit bulls?</H2>
      <P>
        The best fresh dog food for a pit bull is complete and balanced, easy to portion for a muscular dog that gains weight easily, and simple enough to trial if skin problems appear. Pit bulls rarely need special-formula food; they need the right amount of a good one.
      </P>
      <Table
        caption="What matters most when choosing fresh food for a pit bull"
        head={["Factor", "Why it matters for pit bulls", "What to check"]}
        rows={[
          ["Calorie control", "Compact, muscular dogs hide extra weight well", "Calories per kg; portioned packs"],
          ["Skin", "Atopic dermatitis odds 1.88x other dogs (Staffies)", "Single-protein options; added fish oil"],
          ["Puppy growth", "Most adults stay under the 70 lb large-breed line", "AAFCO statement for growth"],
          ["Activity", "Calorie needs vary widely with exercise", "Adjust portions, not food type"],
        ]}
      />
      <P>
        Every brand is scored with the same <A href="/how-we-rank">ranking method</A>; this guide shows how the numbers work out for a pit bull.
      </P>

      <H2 id="size">How big do pit bulls get, and which breeds count?</H2>
      <P>
        &quot;Pit bull&quot; covers several related breeds and many mixes. The United Kennel Club gives the American Pit Bull Terrier a desirable weight of 35-60 lb for males and 30-50 lb for females, and stresses balance over the number on the scale (<Ext href={UKC_APBT}>UKC standard</Ext>).
      </P>
      <Table
        caption="Adult weight ranges for pit bull-type breeds"
        head={["Breed", "Males", "Females", "Source"]}
        rows={[
          ["American Pit Bull Terrier", "35-60 lb", "30-50 lb", <Ext key="u" href={UKC_APBT}>UKC</Ext>],
          ["American Staffordshire Terrier", "55-70 lb", "40-55 lb", <Ext key="a" href={AKC_AST}>AKC</Ext>],
          ["Staffordshire Bull Terrier", "28-38 lb", "24-34 lb", <Ext key="s" href={AKC_SBT}>AKC</Ext>],
        ]}
        note={`UK vet records put the median Staffordshire Bull Terrier at ${SBT_KG} kg (${SBT_LB} lb), above the AKC range; that figure includes every dog with a weight recorded, not just ideal-weight adults (Pegram et al., 2020).`}
      />
      <P>
        For a mix, use your own dog&apos;s weight at a healthy body condition, not the breed range. Our <A href="/articles/body-condition-score-dog">body condition guide</A>{" "}shows how to check.
      </P>

      <H2 id="calories">How many calories does a pit bull need?</H2>
      <P>
        About {fmt(kcalPerDayForLb(30))}-{fmt(kcalPerDayForLb(HI))} kcal a day for a neutered adult across the UKC range, and more for a dog that runs, pulls or works.
      </P>
      <Table
        caption="Daily calories for a pit bull by weight and life stage"
        head={["Body weight", "Neutered adult", "Active", "Senior / less active", "Weight loss (at target)"]}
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
        A 50 lb and a 60 lb dog differ by about {fmt(kcalPerDayForLb(60) - kcalPerDayForLb(50))} kcal a day, so a pit bull&apos;s own weight matters more than its label. Our <A href="/articles/how-much-fresh-food-to-feed-a-dog">feeding guide</A>{" "}turns calories into portions.
      </P>

      <H2 id="health">What health problems should a pit bull&apos;s diet account for?</H2>
      <P>
        There is no large vet-records study of American Pit Bull Terriers. The closest is a UK study of 1,304 Staffordshire Bull Terriers and 21,029 other dogs under veterinary care in 2016 (<Ext href={VC_SBT}>Pegram et al., 2020</Ext>). Staffies had higher odds of 4 of 36 common disorders and lower odds of 5.
      </P>
      <Table
        caption="Disorders with higher or lower odds in Staffordshire Bull Terriers (UK, 2016)"
        head={["Disorder", "Odds vs other dogs", "Can diet play a part?"]}
        rows={[
          ["Seizure disorder", "2.06x (higher)", "Only as your vet directs"],
          ["Atopic dermatitis", "1.88x (higher)", "Sometimes, if food is a trigger"],
          ["Skin mass", "1.80x (higher)", "No"],
          ["Stiffness", "1.76x (higher)", "Partly: lean weight eases joint load"],
          ["Periodontal disease", "0.41x (lower)", "Dental care matters more than food"],
          ["Heart murmur", "0.33x (lower)", "No"],
          ["Patellar luxation", "0.15x (lower)", "No"],
        ]}
        note="Pegram, O'Neill et al. (2020), Canine Medicine and Genetics; odds ratios adjusted for age, sex-neuter status, bodyweight, insurance and vet group. Staffordshire Bull Terriers are related to, but not the same breed as, American Pit Bull Terriers. 'Can diet play a part?' is our summary, not a finding of the study."
      />
      <P>
        The study found no difference in the odds of aggression (OR 1.09). An earlier study of the same UK records, summarised in the paper, found obesity was the one common disorder more frequent in Staffies than in crossbreds (6.0% vs 3.9%), which is why portion control leads this guide.
      </P>

      <TopProviders
        title="What are the best fresh dog foods for pit bulls?"
        notes={{
          "the-farmers-dog": `Packs are portioned to each dog's calorie target, about ${fmt(kcalPerDayForLb(LO))}-${fmt(kcalPerDayForLb(HI))} kcal a day across the UKC range for neutered males. Its recipes met AAFCO feeding-trial requirements.`,
          ollie: "Its AAFCO statement covers all life stages including growth of large-size dogs, so it also suits big AmStaff-type puppies.",
          "spot-and-tango": `UnKibble Beef + Barley is ${fmt(ST.nutrition?.kcalPerKg ?? 0)} kcal/kg, so a 50 lb pit bull needs about ${fmt(gramsPerDay(ST.nutrition!, 50))} g a day; weigh it, since a small scoop error is many calories.`,
        }}
      />

      <H2 id="skin">Can fresh food help a pit bull with itchy skin?</H2>
      <P>
        Sometimes. Diet helps most when food is the trigger, and less with environmental atopy. In the UK study, atopic dermatitis was diagnosed in 1.99% of Staffies in a year despite the higher odds, and skin disorders as a group had 1.18 times the odds of other dogs (<Ext href={VC_SBT}>Pegram et al., 2020</Ext>).
      </P>
      <List
        items={[
          <><strong>See your vet first.</strong>{" "}Fleas, mites and infections cause itch too; the study notes Staffies have a known predisposition to juvenile-onset demodicosis.</>,
          <><strong>Test food properly.</strong>{" "}If your vet suspects a food allergy, a single new protein for about 8 weeks is the only reliable test; see our <A key="e" href="/articles/dog-food-allergy-elimination-diet">elimination diet guide</A>.</>,
          <><strong>Look at the fat.</strong>{" "}Omega-3s (EPA and DHA) from fish oil support the skin barrier; see our <A key="o" href="/articles/omega-3-for-dogs">omega-3 dosing guide</A>, <A key="f" href="/articles/fat-in-dog-food">fat in dog food</A>{" "}and <A key="s" href={dietPath("skin-and-coat")}>skin and coat diets</A>.</>,
          <><strong>Keep one food at a time.</strong>{" "}Rotating proteins makes a later elimination trial harder; see <A key="a" href={dietPath("allergies")}>diets for dogs with allergies</A>.</>,
        ]}
      />

      <H2 id="puppies">Which fresh foods are right for pit bull puppies?</H2>
      <P>
        Any complete food labelled for growth or all life stages, for most pit bulls. AAFCO&apos;s large-breed growth rules apply to dogs expected to weigh 70 lb or more as adults; the UKC range ends at 60 lb, but large AmStaff males reach 70 lb (<Ext href={AKC_AST}>AKC</Ext>). For those puppies, AAFCO caps calcium at {AAFCO.largeBreedGrowthCaMaxDM}% of dry matter.
      </P>
      <Table
        caption="AAFCO statements and large-breed puppy growth, by brand"
        head={["Brand", "Covers large-breed growth?"]}
        rows={RANKED_BRANDS.map((x) => [<A key={x.slug} href={`/reviews/${x.slug}`}>{x.name}</A>, covers(x.aafcoStatement)])}
        note="From each brand's own AAFCO statement as recorded in our brand data (one representative statement per brand). 'All life stages' without large-size growth is fine for puppies expected to stay under 70 lb. Check the statement on the exact recipe you buy."
      />
      <P>
        See our <A href="/articles/fresh-food-for-puppies">fresh food for puppies</A>{" "}guide and, for big puppies, the <A href={bestForPath("large-breed-puppy")}>large-breed puppy hub</A>.
      </P>

      <H2 id="grams">How much fresh food should a pit bull eat a day?</H2>
      <P>
        From about 250 g to over 900 g a day, depending on the food and the dog. Calorie density varies more than three-fold between these recipes.
      </P>
      <Table
        caption="Grams per day for a neutered adult pit bull, by recipe"
        head={["Recipe", "kcal/kg", `${LO} lb`, "50 lb", `${HI} lb`]}
        rows={WITH_NUTRITION.map((x) => [
          <A key={x.slug} href={`/reviews/${x.slug}`}>{`${x.name}: ${x.nutrition!.recipe}`}</A>,
          fmt(x.nutrition!.kcalPerKg),
          `${fmt(gramsPerDay(x.nutrition!, LO))} g`,
          `${fmt(gramsPerDay(x.nutrition!, 50))} g`,
          `${fmt(gramsPerDay(x.nutrition!, HI))} g`,
        ])}
        note="Calories per kg from each brand's own label (verified in our brand data). The Farmer's Dog and Ollie don't publish calories per kg on public pages, so their packs are portioned for you."
      />
      <Callout>
        <strong>Muscle hides fat:</strong>{" "}a pit bull can look fit while carrying extra weight. Feel for ribs every 2 weeks rather than judging by eye, and cut portions by about 10% if you can&apos;t feel them easily.
      </Callout>

      <H2 id="protein-fat">How much protein and fat should a pit bull&apos;s food have?</H2>
      <P>
        At least {AAFCO.adult.proteinPer1000} g of protein and {AAFCO.adult.fatPer1000} g of fat per 1,000 kcal for adults (AAFCO minimums). Every recipe below clears the protein minimum; for a dog that gains weight easily, compare fat per 1,000 kcal.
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
        See <A href="/articles/how-much-protein-does-a-dog-need">how much protein a dog needs</A>{" "}and our <A href={dietPath("weight-management")}>weight management</A>{" "}diets.
      </P>

      <H2 id="seizures">Should a pit bull with seizures eat a special diet?</H2>
      <P>
        Only on your vet&apos;s advice. Seizure disorder had the highest odds in the Staffie study (OR 2.06), with 1.38% of Staffies affected in a year (<Ext href={VC_SBT}>Pegram et al., 2020</Ext>). Seizures are managed with medication; diet is an add-on your vet sets, so don&apos;t switch foods on your own while treatment is being adjusted. See <A href={dietPath("seizures")}>dogs with seizures</A>.
      </P>

      <H2 id="cost">How much does fresh food cost for a pit bull?</H2>
      <P>
        Where a brand publishes enough to calculate it, cost per day is price per 1,000 kcal times your dog&apos;s calories:
      </P>
      <Table
        caption="Cost per day for a neutered adult pit bull"
        head={["Brand", "Price per 1,000 kcal", `${LO} lb`, "50 lb", "Per 30 days (50 lb)"]}
        rows={WITH_PRICE.map((x) => [
          <A key={x.slug} href={`/brands/${x.slug}`}>{x.name}</A>,
          fmtUsd(x.price!.usdPer1000kcal),
          fmtUsd(costPerDay(x.price!, LO)),
          fmtUsd(costPerDay(x.price!, 50)),
          fmtUsd(costPerDay(x.price!, 50) * 30),
        ])}
        note="From the price bases in our brand data (We Feed Raw plan starting price; Redbarn 5 lb bag one-time price). Other brands quote per meal without calories, so we can't compute a comparable figure."
      />
      <P>
        To cut cost, a <A href="/articles/fresh-dog-food-topper-vs-full-meal">fresh topper</A>{" "}keeps some fresh food in the bowl. See <A href="/articles/how-much-does-the-farmers-dog-cost">The Farmer&apos;s Dog</A>{" "}and <A href="/articles/how-much-does-ollie-cost">Ollie</A>{" "}cost breakdowns, or <A href={comparePath("the-farmers-dog-vs-ollie")}>The Farmer&apos;s Dog vs Ollie</A>.
      </P>

      <H2 id="switch">How do you switch a pit bull to fresh food?</H2>
      <P>
        Gradually, over about 10 days, mixing by calories rather than cups. If your dog has itchy skin, switch to one new protein only, so you can tell what changed. Follow our <A href="/articles/how-to-switch-dog-to-fresh-food">10-day plan</A>.
      </P>

      <ArticleBrandCard slug="ollie" />

      <P>
        See every brand compared on our <A href={bestForPath("american-pit-bull-terrier")}>Pit Bull hub</A>, the <A href={bestForPath("american-staffordshire-terrier")}>AmStaff</A>{" "}and <A href={bestForPath("staffordshire-bull-terrier")}>Staffie</A>{" "}hubs, our <A href="/">2026 ranking</A>, and our <A href="/articles/best-fresh-dog-food-for-labs">Lab guide</A>{" "}for another breed that gains weight easily.
      </P>
    </>
  );
}
