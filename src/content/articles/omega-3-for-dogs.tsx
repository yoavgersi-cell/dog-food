import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { bestForPath, dietPath, ingredientPath } from "@/lib/dogfood/taxonomy";
import { kcalPerDayForLb, lbToKg } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table, fmt } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read in full on 2026-12-24, via NCBI PMC or the brand's own page).
const FOX = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13561521/"; // Fox, Imai et al. 2026, J Anim Sci: EPA+DHA doses in healthy adult dogs
const CARLISLE = "https://pmc.ncbi.nlm.nih.gov/articles/PMC11545626/"; // Carlisle, Metzger et al. 2024, Animals: Omega-3 Index, pain and QoL
const HIELM = "https://pmc.ncbi.nlm.nih.gov/articles/PMC3514349/"; // Hielm-Björkman et al. 2012, BMC Vet Res: fish oil RCT in osteoarthritis
const WONG = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13011119/"; // Wong, Govendir et al. 2022, Veterinary Evidence: n-3 FAs + NSAIDs
const ICADA = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4537558/"; // Olivry, DeBoer et al. 2015, BMC Vet Res: atopic dermatitis guidelines
const RANKOVIC = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13652139/"; // Rankovic, Shoveller et al. 2026, J Anim Sci: oxidation in coated kibble
const ST_RECIPE = "https://www.spotandtango.com/recipes/beef-and-barley";
const MB_RECIPE = "https://maxbone.com/products/freeze-dried-raw-beef-recipe";
const RB_RECIPE = "https://redbarn.com/products/air-dried-beef-recipe-dog-food";

// NRC (2006) for healthy adult dogs, as quoted by Fox et al. 2026: EPA+DHA in g per kg body weight^0.75.
const RA = 0.03; // recommended allowance
const SUL = 0.37; // safe upper limit
// Fox et al. 2026 dose groups (g/kg BW^0.75), 8 weeks.
const MOD = 0.45;
const HIGH = 0.71;
// Carlisle et al. 2024 dose: about 70 mg EPA+DHA per kg body weight per day for 16 weeks.
const CARLISLE_MG_KG = 70;
// FEDIAF minimum for growth and reproduction, as quoted by Fox et al. 2026.
const FEDIAF_GROWTH = 125; // mg per 1,000 kcal ME

const mbw = (lb: number) => Math.pow(lbToKg(lb), 0.75);
const mgDay = (gPerMbw: number, lb: number) => gPerMbw * 1000 * mbw(lb);
const per1000 = (gPerMbw: number, lb: number) => mgDay(gPerMbw, lb) / (kcalPerDayForLb(lb) / 1000);
const WEIGHTS = [10, 25, 50, 75, 100];
const CAPSULE_MG = 300; // illustrative capsule: EPA+DHA combined, assumption for the worked example
const FAT_KCAL_PER_G = 8.5; // modified Atwater factor for fat, used on pet food labels

export const meta: ArticleMeta = {
  slug: "omega-3-for-dogs",
  title: "Omega-3 for Dogs (2026): EPA, DHA and Fish Oil Dosage Explained",
  seoTitle: "Omega-3 for Dogs: EPA, DHA & Fish Oil Dosage (2026)",
  description:
    "Omega-3 for dogs: EPA and DHA doses by weight vs the NRC safe upper limit, what studies show for skin and joints, and which fresh dog foods add fish oil.",
  publishedAt: "2026-12-24",
  updatedAt: "2026-12-24",
  readMinutes: 10,
  category: "Nutrition",
  answer: {
    question: "How much omega-3 does a dog need?",
    text: `For a healthy adult dog, the NRC recommends ${RA * 1000} mg of EPA+DHA per kg of metabolic body weight a day, with a safe upper limit of ${SUL * 1000} mg. For a 50 lb dog that is about ${fmt(mgDay(RA, 50))} mg and ${fmt(mgDay(SUL, 50))} mg a day. AAFCO sets no EPA+DHA minimum or maximum for adult dog food.`,
  },
  keyTakeaways: [
    `NRC (2006): EPA+DHA allowance ${RA * 1000} mg and safe upper limit ${SUL * 1000} mg per kg body weight^0.75 a day; for a 50 lb dog, about ${fmt(mgDay(RA, 50))}-${fmt(mgDay(SUL, 50))} mg.`,
    "AAFCO sets no EPA+DHA minimum or maximum for adult dog food; FEDIAF recommends at least 125 mg per 1,000 kcal for growth and reproduction.",
    "In a 2026 study, dogs tolerated up to 0.71 g/kg^0.75 for 8 weeks, but blood vitamin E fell (3.52 vs 5.82 µg/mL).",
    "In coated kibble stored 15 months, EPA fell 98.7% and DHA 77.9%; fresh-frozen storage and added antioxidants matter.",
  ],
  faqs: [
    {
      question: "How much fish oil can I give my dog?",
      answer: `Count EPA+DHA, not total fish oil or total omega-3. The NRC safe upper limit for a healthy adult is ${SUL * 1000} mg per kg body weight^0.75 a day: about ${fmt(mgDay(SUL, 25))} mg for a 25 lb dog and ${fmt(mgDay(SUL, 75))} mg for a 75 lb dog, including what's already in the food. Ask your vet before going higher.`,
    },
    {
      question: "Is fish oil good for dogs with itchy skin?",
      answer: "It can support skin and coat over time, but not quickly. The ICADA guidelines say oral fatty acids don't help acute flares of atopic dermatitis and any benefit may take two months; they're unlikely to work as the only treatment.",
    },
    {
      question: "Does fish oil help dogs with arthritis?",
      answer: "The benefit is small. In a 16-week randomized trial of 77 dogs, fish oil didn't beat placebo on the main measures, though treated dogs improved from baseline. A 2022 evidence review found no added benefit when fish oil was given alongside NSAIDs.",
    },
    {
      question: "Can dogs have too much omega-3?",
      answer: "Yes. Intakes above the NRC safe upper limit have been linked to lipid peroxidation, lower vitamin E, altered platelet function and longer bleeding time. Dogs facing surgery or on blood-thinning drugs need a vet's dose.",
    },
  ],
  sources: [
    { label: "Revisiting EPA and DHA recommendations for healthy Siberian Huskies at maintenance", publisher: "Journal of Animal Science (Fox, Imai et al.)", year: 2026, href: FOX },
    { label: "The effects of omega-3 supplementation on the Omega-3 Index and quality of life and pain scores in dogs", publisher: "Animals (Carlisle, Metzger et al.)", year: 2024, href: CARLISLE },
    { label: "A randomized, placebo-controlled double-blind study of deep sea fish oil as a pain reliever for dogs with OA", publisher: "BMC Veterinary Research (Hielm-Björkman et al.)", year: 2012, href: HIELM },
    { label: "Marine-derived omega-3 fatty acids as an adjunct to NSAIDs for canine osteoarthritis", publisher: "Veterinary Evidence (Wong, Govendir et al.)", year: 2022, href: WONG },
    { label: "Treatment of canine atopic dermatitis: 2015 updated guidelines (ICADA)", publisher: "BMC Veterinary Research (Olivry, DeBoer et al.)", year: 2015, href: ICADA },
    { label: "Lipid source and kibble matrix determine oxidative stability and n-3 fatty acid loss in coated extruded dog food", publisher: "Journal of Animal Science (Rankovic, Shoveller et al.)", year: 2026, href: RANKOVIC },
  ],
  relatedPaths: [ingredientPath("fish-oil"), ingredientPath("omega-3-epa-and-dha"), dietPath("skin-and-coat"), dietPath("joint-health")],
};

export function Body() {
  return (
    <>
      <H2 id="what">What are omega-3 fatty acids for dogs?</H2>
      <P>
        Omega-3s are a family of fats; for dogs the two that matter most are EPA and DHA, found in marine oils. Flaxseed supplies a different omega-3, ALA. Every study in this guide measured EPA and DHA, so count those on a label, not &quot;total omega-3&quot;.
      </P>
      <Table
        caption="The omega-3s you'll see on dog food labels"
        head={["Fatty acid", "Typical source in dog food", "What the studies here measured"]}
        rows={[
          ["EPA (eicosapentaenoic acid)", <A key="f" href={ingredientPath("fish-oil")}>Fish oil</A>, "Yes: dosed as EPA+DHA"],
          ["DHA (docosahexaenoic acid)", <A key="s" href={ingredientPath("salmon")}>Salmon</A>, "Yes: dosed as EPA+DHA"],
          ["ALA (alpha-linolenic acid)", "Flaxseed, plant oils", "No: the 2012 trial's corn-oil placebo supplied mostly ALA"],
        ]}
        note="Sources: Fox et al. (2026); Hielm-Björkman et al. (2012). Green-lipped mussel is another marine source."
      />
      <P>
        Fat is calorie-dense: at the 8.5 kcal per gram used on pet food labels, 5 g of any oil adds about {fmt(5 * FAT_KCAL_PER_G)} kcal. See <A href="/articles/fat-in-dog-food">fat in dog food</A>{" "}for how that fits a daily budget.
      </P>

      <H2 id="need">Do dogs need omega-3 in their food?</H2>
      <P>
        Not by a legal minimum for adults. AAFCO sets no EPA+DHA minimum or maximum for adult dog food, while the NRC (2006) recommends an allowance of {RA * 1000} mg per kg body weight^0.75 a day (<Ext href={FOX}>Fox et al., 2026</Ext>).
      </P>
      <Table
        caption="EPA+DHA benchmarks for dogs"
        head={["Benchmark", "Value", "Applies to"]}
        rows={[
          ["NRC recommended allowance", `${RA} g/kg BW^0.75 a day`, "Healthy adults"],
          ["NRC safe upper limit", `${SUL} g/kg BW^0.75 a day`, "Healthy adults"],
          ["FEDIAF minimum", `${FEDIAF_GROWTH} mg per 1,000 kcal`, "Growth and reproduction"],
          ["AAFCO", "No minimum or maximum", "Adult dog food"],
        ]}
        note="All as quoted by Fox, Imai et al. (2026). BW^0.75 is metabolic body weight: kg raised to the power 0.75."
      />
      <P>
        Puppies are different: DHA matters during development, which is why FEDIAF sets a growth minimum. See <A href="/articles/fresh-food-for-puppies">fresh food for puppies</A>{" "}and the <A href={bestForPath("large-breed-puppy")}>large-breed puppy hub</A>.
      </P>

      <H2 id="dose">How much fish oil can a dog safely have?</H2>
      <P>
        Up to the NRC safe upper limit of {SUL * 1000} mg EPA+DHA per kg body weight^0.75 a day for a healthy adult, counting what&apos;s already in the food. Because the limit scales with metabolic weight, small dogs get more per pound.
      </P>
      <Table
        caption="Daily EPA+DHA by body weight: NRC allowance, safe upper limit and a studied dose"
        head={["Body weight", "NRC allowance", "NRC safe upper limit", "Carlisle 2024 dose (70 mg/kg)"]}
        rows={WEIGHTS.map((lb) => [
          `${lb} lb (${lbToKg(lb).toFixed(1)} kg)`,
          `${fmt(mgDay(RA, lb))} mg`,
          `${fmt(mgDay(SUL, lb))} mg`,
          `${fmt(CARLISLE_MG_KG * lbToKg(lb))} mg`,
        ])}
        note="NRC figures as quoted by Fox et al. (2026); calculated as g/kg^0.75 x metabolic body weight. Carlisle et al. (2024) gave about 70 mg EPA+DHA per kg body weight a day for 16 weeks. Not a prescription: ask your vet for a dose, especially for a dog with a medical condition."
      />
      <Callout>
        <strong>Read the capsule, not the bottle front:</strong>{" "}a &quot;1,000 mg fish oil&quot; capsule doesn&apos;t contain 1,000 mg of EPA+DHA. Use the EPA and DHA figures in the supplement facts and add them together.
      </Callout>

      <H2 id="per-1000">How much EPA+DHA is that per 1,000 kcal of food?</H2>
      <P>
        For a neutered adult, the NRC safe upper limit works out to about {fmt(per1000(SUL, 50))} mg per 1,000 kcal, whatever the dog&apos;s size, because calorie needs also scale with metabolic weight. Per-1,000-kcal figures let you compare foods of different calorie density.
      </P>
      <Table
        caption="EPA+DHA per 1,000 kcal for a neutered adult dog"
        head={["Level", "g/kg BW^0.75 a day", "mg per 1,000 kcal"]}
        rows={[
          ["NRC allowance", `${RA}`, `${fmt(per1000(RA, 50))} mg`],
          ["FEDIAF growth minimum", "-", `${FEDIAF_GROWTH} mg`],
          ["NRC safe upper limit", `${SUL}`, `${fmt(per1000(SUL, 50))} mg`],
          ["Fox 2026 moderate dose", `${MOD}`, `${fmt(per1000(MOD, 50))} mg`],
          ["Fox 2026 high dose", `${HIGH}`, `${fmt(per1000(HIGH, 50))} mg`],
        ]}
        note="Our calculation: daily mg divided by calories from our calculator (1.6 x resting energy for a neutered adult). An active dog eats more food, so the same mg/kg^0.75 is fewer mg per 1,000 kcal."
      />
      <P>
        Our <A href="/articles/how-much-protein-does-a-dog-need">protein per 1,000 kcal guide</A>{" "}uses the same method for protein.
      </P>

      <H2 id="skin">Does fish oil help dogs with itchy skin?</H2>
      <P>
        Slowly and modestly. The international atopic dermatitis guidelines say oral fatty acids don&apos;t help acute flares, any benefit may take two months, and they&apos;re unlikely to work alone (<Ext href={ICADA}>Olivry et al., 2015</Ext>).
      </P>
      <List
        items={[
          <><strong>Coat quality:</strong>{" "}fatty acids in supplements or enriched diets can improve coat gloss and skin lipids, according to the same guidelines.</>,
          <><strong>No best formula:</strong>{" "}the guidelines found no evidence that any one combination, dose or ratio works better; enriched diets usually supply more than supplements.</>,
          <><strong>Rule out food allergy properly:</strong>{" "}follow our <A key="e" href="/articles/dog-food-allergy-elimination-diet">elimination diet guide</A>, and see <A key="s" href={dietPath("skin-and-coat")}>skin and coat diets</A>.</>,
        ]}
      />

      <ArticleBrandCard slug="spot-and-tango" />

      <H2 id="joints">Does fish oil help dogs with arthritis?</H2>
      <P>
        A little, and the evidence is mixed. Three studies show where things stand:
      </P>
      <Table
        caption="What omega-3 studies in dogs found"
        head={["Study", "Dogs and dose", "Finding"]}
        rows={[
          [<Ext key="h" href={HIELM}>Hielm-Björkman 2012 (RCT)</Ext>, "77 dogs with OA; about 110 mg omega-3 (mostly EPA+DHA)/kg, 16 weeks", "No difference vs placebo on main measures; within-group improvement"],
          [<Ext key="c" href={CARLISLE}>Carlisle 2024</Ext>, "29 dogs; 68 mg EPA+DHA/kg/day, 16 weeks", "Omega-3 Index 1.4% to 3.3%; pain scores 7.4 to 6.2"],
          [<Ext key="w" href={WONG}>Wong 2022 (evidence review)</Ext>, "2 trials; fish oil plus an NSAID, 4 weeks", "No added benefit over the NSAID alone"],
        ]}
        note="Carlisle et al. was open-label with no placebo group and was funded by the supplement maker; pain gains were mainly in small and medium dogs."
      />
      <P>
        The 2012 authors suggest fish oil as one part of multimodal pain relief, especially for dogs that can&apos;t take anti-inflammatory drugs. Keeping a dog lean has better support; see <A href={dietPath("joint-health")}>joint health diets</A>{" "}and our <A href="/articles/body-condition-score-dog">body condition guide</A>.
      </P>

      <H2 id="too-much">Can a dog get too much omega-3?</H2>
      <P>
        Yes. Intakes above the NRC limit have been linked to lipid peroxidation, lower vitamin E, altered platelet function and longer bleeding time (<Ext href={FOX}>Fox et al., 2026</Ext>). That study tested higher doses for 8 weeks in 27 healthy dogs:
      </P>
      <Table
        caption="Blood vitamin E after 8 weeks at three EPA+DHA doses"
        head={["Dose group", "g/kg BW^0.75 a day", "Whole-blood α-tocopherol, week 8"]}
        rows={[
          ["Low", `${RA}`, "5.82 µg/mL"],
          ["Moderate", `${MOD}`, "5.00 µg/mL"],
          ["High", `${HIGH}`, "3.52 µg/mL"],
        ]}
        note="Fox, Imai et al. (2026). Oxidation and inflammation markers didn't rise, and the authors call for re-evaluating the NRC limit, but vitamin E fell at the high dose. Funded in part by a pet food maker."
      />
      <P>
        Dogs on blood thinners, facing surgery, or on a fat-restricted diet need a vet-set dose; see <A href={dietPath("low-fat")}>low-fat diets</A>.
      </P>

      <H2 id="storage">Does omega-3 survive in dog food?</H2>
      <P>
        Not always. In coated kibble stored for 15 months at room temperature, EPA fell 98.7% and DHA 77.9% on average across oils, and the most unsaturated oils oxidised fastest (<Ext href={RANKOVIC}>Rankovic et al., 2026</Ext>).
      </P>
      <List
        items={[
          <><strong>Format matters, but data is thin.</strong>{" "}The study tested room-temperature kibble, not frozen or freeze-dried food; ask brands how they protect added oils. See <A key="z" href="/articles/freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food">freeze-dried vs air-dried vs fresh-frozen</A>.</>,
          <><strong>Antioxidants matter.</strong>{" "}Look for mixed tocopherols (<A key="v" href={ingredientPath("vitamin-e")}>vitamin E</A>) near the oil on the ingredient list.</>,
          <><strong>Supplements are oils too.</strong>{" "}The same oxidation applies once a bottle is opened, so keep it closed and cool.</>,
        ]}
      />

      <H2 id="brands">Which fresh dog foods contain fish oil?</H2>
      <P>
        Three of the seven brands we rank list a marine oil in the recipe we checked. None publishes an EPA+DHA value on the public page.
      </P>
      <Table
        caption="Marine oil in the recipes we checked"
        head={["Brand and recipe", "Omega-3 ingredients listed", "EPA+DHA published?"]}
        rows={[
          [<Ext key="st" href={ST_RECIPE}>Spot &amp; Tango UnKibble Beef + Barley</Ext>, "Fish oil", "No"],
          [<Ext key="mb" href={MB_RECIPE}>Maxbone Freeze-Dried Raw Beef</Ext>, "Fish oil", "No"],
          [<Ext key="rb" href={RB_RECIPE}>Redbarn Air Dried Beef</Ext>, "Salmon oil (mixed tocopherols), flaxseed", "No"],
          [<A key="w" href="/reviews/we-feed-raw">We Feed Raw Beef</A>, "Full list not shown in page text we could read", "No"],
          [<A key="t" href="/reviews/the-farmers-dog">The Farmer&apos;s Dog</A>, "Not verified on a public recipe page", "Not verified"],
          [<A key="o" href="/reviews/ollie">Ollie</A>, "Not verified on a public recipe page", "Not verified"],
          [<A key="p" href="/reviews/the-pets-table">The Pets Table</A>, "Recipe page blocked our check", "Not verified"],
        ]}
        note="Checked on each brand's own recipe page on 2026-12-24. Ask a brand for EPA+DHA per 1,000 kcal before relying on its food for a target dose."
      />
      <P>
        Compare all seven in our <A href="/">2026 ranking</A>, or see <A href={ingredientPath("omega-3-epa-and-dha")}>omega-3 dog foods</A>{" "}and <A href={ingredientPath("green-lipped-mussel")}>green-lipped mussel</A>.
      </P>

      <H2 id="capsules">How many fish oil capsules is that for my dog?</H2>
      <P>
        Divide the target EPA+DHA dose by the EPA+DHA per capsule. The example below assumes a capsule with {CAPSULE_MG} mg of EPA+DHA combined; it&apos;s illustrative, not a product, so use the figure on your own label.
      </P>
      <Table
        caption="Illustrative example: capsules a day for a 70 mg/kg dose, against the NRC safe upper limit"
        head={["Dog", "Dose at 70 mg/kg", `Capsules (${CAPSULE_MG} mg each)`, "Share of NRC safe upper limit"]}
        rows={[15, 50, 90].map((lb) => {
          const dose = CARLISLE_MG_KG * lbToKg(lb);
          return [`${lb} lb`, `${fmt(dose)} mg`, `${(dose / CAPSULE_MG).toFixed(1)}`, `${Math.round((dose / mgDay(SUL, lb)) * 100)}%`];
        })}
        note={`Illustrative: the ${CAPSULE_MG} mg capsule is an assumption for the arithmetic. 70 mg/kg is the dose Carlisle et al. (2024) used, not a recommendation. Omega-3 already in the food counts toward the limit.`}
      />
      <P>
        The share of the limit rises with size: a dose set per kg of body weight grows faster than a limit set per kg^0.75. At 70 mg/kg, a {90} lb dog sits at {Math.round(((CARLISLE_MG_KG * lbToKg(90)) / mgDay(SUL, 90)) * 100)}% of the NRC limit before counting its food, against {Math.round(((CARLISLE_MG_KG * lbToKg(15)) / mgDay(SUL, 15)) * 100)}% for a 15 lb dog. Large dogs on a food that already adds fish oil are the ones most likely to pass it.
      </P>
      <List
        items={[
          <><strong>Round down, not up,</strong>{" "}when a dose falls between capsules, and give it with a meal.</>,
          <><strong>Liquid oils</strong>{" "}make small doses easier to measure than capsules for small dogs; check the EPA+DHA per ml.</>,
          <><strong>Tell your vet</strong>{" "}the total, food plus supplement, before any procedure.</>,
        ]}
      />

      <H2 id="add">How do you add fish oil to a fresh diet?</H2>
      <P>
        Start from what the food already supplies, add a measured EPA+DHA dose, and take the oil&apos;s calories off the food. A 50 lb neutered dog eats about {fmt(kcalPerDayForLb(50))} kcal a day, so 5 g of oil (about {fmt(5 * FAT_KCAL_PER_G)} kcal) is roughly {Math.round(((5 * FAT_KCAL_PER_G) / kcalPerDayForLb(50)) * 100)}% of the day&apos;s calories.
      </P>
      <List
        items={[
          <><strong>Ask the brand</strong>{" "}for EPA+DHA per 1,000 kcal, so you know the starting point.</>,
          <><strong>Introduce slowly</strong>{" "}over about a week, like any diet change; see our <A key="sw" href="/articles/how-to-switch-dog-to-fresh-food">10-day switch plan</A>.</>,
          <><strong>Re-weigh every 2 weeks</strong>{" "}and adjust portions; see <A key="hm" href="/articles/how-much-fresh-food-to-feed-a-dog">how much fresh food to feed</A>.</>,
        ]}
      />

      <ArticleBrandCard slug="maxbone" />

      <P>
        For breeds with skin-related risks, see our <A href="/articles/best-fresh-dog-food-for-golden-retrievers">Golden Retriever guide</A>, <A href="/articles/best-fresh-dog-food-for-pitbulls">pit bull guide</A>{" "}and <A href="/articles/best-fresh-dog-food-for-french-bulldogs">French Bulldog guide</A>; for older dogs, <A href="/articles/senior-dog-nutrition">senior dog nutrition</A>.
      </P>
    </>
  );
}
