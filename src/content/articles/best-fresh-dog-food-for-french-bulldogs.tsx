import { H2, P, Callout } from "@/components/page-shell";
import { ArticleBrandCard } from "@/components/article-brand-card";
import { TopProviders } from "@/components/top-providers";
import { getBrand, type Brand } from "@/lib/dogfood/brands";
import { comparePath } from "@/lib/dogfood/pairs";
import { bestForPath, dietPath } from "@/lib/dogfood/taxonomy";
import { AAFCO, costPerDay, fmtUsd, gramsPerDay, kcalPerDayForLb, profile } from "@/lib/nutrition";
import type { ArticleMeta } from "./types";
import { A, Ext, List, Table, fmt } from "./fresh-dog-food-guide/ui";

// Sources (each opened and read on 2026-11-30).
const VC2018 = "https://link.springer.com/article/10.1186/s40575-018-0057-9"; // O'Neill et al. 2018, Canine Genet Epidemiol 5:3
const VC2021 = "https://link.springer.com/article/10.1186/s40575-021-00112-3"; // O'Neill et al. 2021, Canine Med Genet 8:13
const CAT1 = "https://link.springer.com/article/10.1186/s12917-015-0541-3"; // elimination diet duration
const CAT2 = "https://link.springer.com/article/10.1186/s12917-016-0633-8"; // common food allergens

// VetCompass 2021: median adult bodyweight of 2,781 French Bulldogs in UK primary care.
const MEDIAN_KG = 12.45;
const MEDIAN_LB = Math.round(MEDIAN_KG * 2.20462 * 10) / 10; // 27.4 lb
const WEIGHTS = [16, 20, 24, MEDIAN_LB, 28];
const MID = 22;

const b = (slug: string) => getBrand(slug) as Brand;
const TFD = b("the-farmers-dog");
const ST = b("spot-and-tango");
// Brands with a verified guaranteed analysis + kcal in brands.ts.
const WITH_NUTRITION = ["spot-and-tango", "the-pets-table", "we-feed-raw", "maxbone", "redbarn"].map(b).filter((x) => x.nutrition);
const WITH_PRICE = ["we-feed-raw", "redbarn"].map(b).filter((x) => x.price);
const stKcal = ST.nutrition?.kcalPerKg ?? 0;

export const meta: ArticleMeta = {
  slug: "best-fresh-dog-food-for-french-bulldogs",
  title: "Best Fresh Dog Food for French Bulldogs (2026): Calories, Health Data & Top Picks",
  seoTitle: "Best Fresh Dog Food for French Bulldogs (2026)",
  description:
    "The best fresh dog food for French Bulldogs: calories by weight, grams per day for real recipes, the breed's top health risks from 2 vet studies, and our top 3.",
  publishedAt: "2026-11-30",
  updatedAt: "2026-11-30",
  readMinutes: 10,
  category: "Buying guide",
  answer: {
    question: "What is the best fresh dog food for French Bulldogs?",
    text: `The Farmer's Dog is our top pick for most French Bulldogs: its packs are portioned to each dog's calorie target, and a ${MID} lb neutered adult Frenchie needs only about ${fmt(kcalPerDayForLb(MID))} kcal a day. Ollie is the pick for rotating proteins if your Frenchie's skin or stomach reacts to one, and Spot & Tango UnKibble suits owners who want fresh food without freezer space.`,
  },
  keyTakeaways: [
    `A neutered adult Frenchie needs about ${fmt(kcalPerDayForLb(16))}-${fmt(kcalPerDayForLb(28))} kcal a day at 16-28 lb; the UK median weight in vet records was ${MEDIAN_KG} kg (${MEDIAN_LB} lb).`,
    "In UK vet records, ear infections (14.0%), diarrhoea (7.5%) and skin problems (17.9% as a group) were among the most common issues in French Bulldogs.",
    "Frenchies had 30.9 times the odds of airway syndrome (BOAS) but lower odds of recorded obesity than other dogs in a young UK cohort, so portion control still matters as they age.",
    "For itchy skin or loose stools, an 8-week vet-led elimination diet is the way to find a food trigger; beef caused 34% of confirmed food allergies in dogs.",
  ],
  faqs: [
    {
      question: "How much fresh food should a French Bulldog eat a day?",
      answer: `It depends on the food's calorie density. A ${MID} lb neutered adult needs about ${fmt(kcalPerDayForLb(MID))} kcal a day: roughly ${fmt(gramsPerDay(WITH_NUTRITION.find((x) => x.slug === "the-pets-table")?.nutrition ?? ST.nutrition!, MID))} g of a 1,457 kcal/kg fresh recipe, or ${fmt(gramsPerDay(ST.nutrition!, MID))} g of a 4,792 kcal/kg dried one. Weigh food and adjust every 2 weeks.`,
    },
    {
      question: "Is fresh food good for French Bulldogs with allergies?",
      answer: "Fresh food isn't a cure for allergies. If your Frenchie itches or has frequent ear or stomach problems, ask your vet about an 8-week elimination diet to find the trigger, then choose a fresh recipe without it. Beef, dairy, chicken and wheat were the most common food allergens in a review of 297 dogs.",
    },
    {
      question: "Should French Bulldogs eat a high-protein diet?",
      answer: `They need at least the AAFCO adult minimum of ${AAFCO.adult.proteinPer1000} g of protein per 1,000 kcal; every food we checked supplies well above that. Compare foods per 1,000 kcal rather than the label's %, and keep calories matched to your dog's weight.`,
    },
    {
      question: "Are French Bulldogs prone to obesity?",
      answer: "In a 2016 UK study of 2,781 French Bulldogs, the breed had lower odds of a recorded obesity diagnosis than other dogs (adjusted odds ratio 0.30). But the Frenchies were young (median 1.5 years), so weight should still be checked with a body condition score as they age.",
    },
    {
      question: "What is the best fresh dog food for a French Bulldog puppy?",
      answer: "Choose a recipe that meets AAFCO's growth or all-life-stages profile and portion it for growth. The Farmer's Dog and Ollie both state all-life-stages formulation; see our puppy guide for calorie needs by age.",
    },
  ],
  sources: [
    { label: "Demography and disorders of the French Bulldog population under primary veterinary care in the UK in 2013", publisher: "Canine Genetics and Epidemiology (O'Neill et al.)", year: 2018, href: VC2018 },
    { label: "French Bulldogs differ to other dogs in the UK in propensity for many common disorders: a VetCompass study", publisher: "Canine Medicine and Genetics (O'Neill et al.)", year: 2021, href: VC2021 },
    { label: "Critically appraised topic on adverse food reactions (1): duration of elimination diets", publisher: "BMC Veterinary Research (Olivry, Mueller, Prélaud)", year: 2015, href: CAT1 },
    { label: "Critically appraised topic on adverse food reactions (2): common food allergen sources in dogs and cats", publisher: "BMC Veterinary Research (Mueller, Olivry, Prélaud)", year: 2016, href: CAT2 },
  ],
  relatedPaths: [bestForPath("french-bulldog"), dietPath("food-allergies"), dietPath("sensitive-stomach"), dietPath("itchy-skin")],
};

export function Body() {
  return (
    <>
      <H2 id="best">What is the best fresh dog food for French Bulldogs?</H2>
      <P>
        The best fresh dog food for a French Bulldog is complete and balanced, portioned to a small dog&apos;s calorie needs, and free of any protein that upsets your dog&apos;s skin or stomach. We weigh those three things more heavily for Frenchies because of their health profile, covered with data below.
      </P>
      <Table
        caption="What matters most when choosing fresh food for a French Bulldog"
        head={["Factor", "Why it matters for Frenchies", "What to check"]}
        rows={[
          ["Calorie control", `A ${MID} lb adult needs only about ${fmt(kcalPerDayForLb(MID))} kcal a day`, "Calories per kg, and portioned packs"],
          ["Skin and stomach", "Skin, gut and ear problems are among the breed's most common issues", "One clear main protein; rotation options"],
          ["Complete nutrition", "Small portions still have to supply every nutrient", "AAFCO statement for adults or all life stages"],
          ["Practicality", "Small dogs eat small packs; storage adds up", "Freezer space, delivery schedule"],
        ]}
      />
      <P>
        Our overall ranking uses the same <A href="/how-we-rank">scoring method</A>{" "}for every breed. Below we show how the numbers work out for a Frenchie.
      </P>

      <H2 id="calories">How many calories does a French Bulldog need?</H2>
      <P>
        About {fmt(kcalPerDayForLb(16))}-{fmt(kcalPerDayForLb(28))} kcal a day for a neutered adult at 16-28 lb. The median French Bulldog in a UK study of 2,781 dogs weighed {MEDIAN_KG} kg ({MEDIAN_LB} lb), near the top of that range (<Ext href={VC2021}>O&apos;Neill et al., 2021</Ext>).
      </P>
      <Table
        caption="Daily calories for a French Bulldog by weight and life stage"
        head={["Body weight", "Neutered adult", "Senior / less active", "Weight loss (at target)"]}
        rows={WEIGHTS.map((lb) => [
          lb === MEDIAN_LB ? `${lb} lb (UK median)` : `${lb} lb (${(lb / 2.20462).toFixed(1)} kg)`,
          `${fmt(kcalPerDayForLb(lb))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "senior"))} kcal`,
          `${fmt(kcalPerDayForLb(lb, "weight-loss"))} kcal`,
        ])}
        note="Resting energy = 70 x kg^0.75; factors 1.6 (neutered adult), 1.4 (senior), 1.0 at target weight (weight loss). Starting estimates: weigh your dog and adjust."
      />
      <P>
        Calories don&apos;t scale in a straight line with weight, so a 28 lb Frenchie needs about {Math.round((kcalPerDayForLb(28) / kcalPerDayForLb(16) - 1) * 100)}% more than a 16 lb one, not 75% more. Use our <A href="/articles/how-much-fresh-food-to-feed-a-dog">feeding guide</A>{" "}to turn calories into portions.
      </P>

      <H2 id="health">What health problems should a French Bulldog&apos;s diet account for?</H2>
      <P>
        Skin, gut and ear problems top the list. In 2,228 French Bulldogs under UK veterinary care in 2013, 72.4% had at least one disorder recorded (<Ext href={VC2018}>O&apos;Neill et al., 2018</Ext>).
      </P>
      <Table
        caption="Most common disorders in French Bulldogs under UK veterinary care (2013)"
        head={["Disorder", "Share of Frenchies", "Can diet play a part?"]}
        rows={[
          ["Skin disorders (all)", "17.9%", "Sometimes, if food allergy is involved"],
          ["Enteropathy (gut disorders, all)", "16.7%", "Yes: diet changes and food reactions"],
          ["Ear disorders (all)", "16.3%", "Sometimes, as part of allergy"],
          ["Ear infection (otitis externa)", "14.0%", "Sometimes, as part of allergy"],
          ["Upper respiratory tract (all)", "12.7%", "No: mostly airway anatomy"],
          ["Diarrhoea", "7.5%", "Yes: diet changes, food reactions"],
          ["Skin fold dermatitis", "3.0%", "No: skin-fold care"],
        ]}
        note="O'Neill et al. (2018), Canine Genetics and Epidemiology. 'Can diet play a part?' is our summary, not a finding of the study."
      />
      <P>
        Diet can&apos;t change a Frenchie&apos;s airway or skin folds. Where it matters is the gut and, in some dogs, allergic skin and ear disease. Our <A href={dietPath("sensitive-stomach")}>sensitive stomach</A>{" "}and <A href={dietPath("itchy-skin")}>itchy skin</A>{" "}guides cover those choices.
      </P>

      <H2 id="predispositions">Which disorders are French Bulldogs most predisposed to?</H2>
      <P>
        Mostly ones linked to their flat face and body shape. A 2021 study compared 2,781 French Bulldogs with 21,850 other dogs and adjusted for age, sex, weight and insurance (<Ext href={VC2021}>O&apos;Neill et al., 2021</Ext>).
      </P>
      <Table
        caption="French Bulldogs vs other dogs: adjusted odds of selected disorders"
        head={["Disorder", "Adjusted odds vs other dogs"]}
        rows={[
          ["Narrowed nostrils (stenotic nares)", "42.1 times higher"],
          ["Brachycephalic obstructive airway syndrome", "30.9 times higher"],
          ["Ear discharge", "14.4 times higher"],
          ["Skin fold dermatitis", "11.2 times higher"],
          ["Difficult birth (dystocia)", "9.1 times higher"],
          ["Lameness", "0.26 (lower)"],
          ["Obesity (recorded diagnosis)", "0.30 (lower)"],
        ]}
        note="O'Neill et al. (2021), Canine Medicine and Genetics: 2016 VetCompass cohort. The French Bulldogs were young (median 1.51 years vs 4.48 for other dogs)."
      />
      <P>
        The obesity figure is reassuring but comes from young dogs. Weight tends to matter more with age, so check your Frenchie&apos;s <A href="/articles/body-condition-score-dog">body condition score</A>{" "}every few weeks.
      </P>

      <TopProviders
        title="What are the best fresh dog foods for French Bulldogs?"
        notes={{
          "the-farmers-dog": `Packs are portioned to each dog's calorie target, useful when a ${MID} lb Frenchie needs only about ${fmt(kcalPerDayForLb(MID))} kcal a day. Its recipes met AAFCO feeding-trial requirements.`,
          ollie: "Chicken, beef, turkey, lamb and pork recipes give room to rotate if a Frenchie's skin or stomach reacts to one protein.",
          "spot-and-tango": `UnKibble Beef + Barley is ${fmt(stKcal)} kcal/kg, so a ${MID} lb Frenchie needs only about ${fmt(gramsPerDay(ST.nutrition!, MID))} g a day, and it needs no freezer.`,
        }}
      />

      <H2 id="grams">How much fresh food should a French Bulldog eat a day?</H2>
      <P>
        Anywhere from about 120 g to over 500 g a day, depending on the food. Calorie density varies more than three-fold between these recipes, so the right portion depends on the recipe as much as the dog.
      </P>
      <Table
        caption="Grams per day for a neutered adult French Bulldog, by recipe"
        head={["Recipe", "kcal/kg", "20 lb", `${MID} lb`, "28 lb"]}
        rows={WITH_NUTRITION.map((x) => [
          <A key={x.slug} href={`/reviews/${x.slug}`}>{`${x.name}: ${x.nutrition!.recipe}`}</A>,
          fmt(x.nutrition!.kcalPerKg),
          `${fmt(gramsPerDay(x.nutrition!, 20))} g`,
          `${fmt(gramsPerDay(x.nutrition!, MID))} g`,
          `${fmt(gramsPerDay(x.nutrition!, 28))} g`,
        ])}
        note="Calories per kg from each brand's own label (verified in our brand data). The Farmer's Dog and Ollie don't publish calories per kg on public pages, so their packs are portioned for you."
      />
      <P>
        With dense foods, small scoop errors add up fast. A 10% overpour of a {fmt(stKcal)} kcal/kg food for a {MID} lb Frenchie adds about {fmt(kcalPerDayForLb(MID) * 0.1)} kcal a day. A kitchen scale or pre-portioned packs avoid that.
      </P>

      <H2 id="protein-fat">How much protein and fat should a French Bulldog&apos;s food have?</H2>
      <P>
        At least {AAFCO.adult.proteinPer1000} g of protein and {AAFCO.adult.fatPer1000} g of fat per 1,000 kcal, the AAFCO adult minimums. Comparing per 1,000 kcal removes the effect of water, so fresh, raw and dried foods line up fairly.
      </P>
      <Table
        caption="Protein and fat per 1,000 kcal in recipes with published labels"
        head={["Recipe", "Protein / 1,000 kcal", "Fat / 1,000 kcal", "Protein vs AAFCO minimum"]}
        rows={WITH_NUTRITION.map((x) => {
          const p = profile(x.nutrition!);
          return [
            `${x.name}: ${x.nutrition!.recipe}`,
            `${p.proteinPer1000.toFixed(0)} g`,
            `${p.fatPer1000.toFixed(0)} g`,
            `${(p.proteinPer1000 / AAFCO.adult.proteinPer1000).toFixed(1)}x`,
          ];
        })}
        note={`Guaranteed-analysis minimums from each brand's label. AAFCO adult minimums: ${AAFCO.adult.proteinPer1000} g protein, ${AAFCO.adult.fatPer1000} g fat per 1,000 kcal.`}
      />
      <P>
        Every recipe clears the protein minimum comfortably, so for most Frenchies the deciding factor is fat and calories, not protein. See <A href="/articles/how-much-protein-does-a-dog-need">protein per 1,000 kcal</A>{" "}and <A href="/articles/fat-in-dog-food">fat in dog food</A>.
      </P>

      <H2 id="allergies">Can fresh food help a French Bulldog with itchy skin or loose stools?</H2>
      <P>
        Only if food is the cause, and the way to find out is an elimination diet. Food-allergic dogs on a strict trial diet were more than 85% back to normal by 5 weeks and over 95% by 8 weeks (<Ext href={CAT1}>Olivry et al., 2015</Ext>).
      </P>
      <List
        items={[
          <><strong>Ask your vet first.</strong>{" "}Ear, skin and gut problems in Frenchies have many causes besides food.</>,
          <><strong>Run the trial for 8 weeks.</strong>{" "}Feed only the vet-chosen diet; no treats or flavored chews.</>,
          <><strong>Reintroduce foods one at a time.</strong>{" "}Watch each for up to 14 days.</>,
          <><strong>Then pick a fresh recipe without the trigger.</strong>{" "}Use the protein table below.</>,
        ]}
      />
      <P>
        Our <A href="/articles/dog-food-allergy-elimination-diet">elimination diet guide</A>{" "}covers each step. For grain worries, see <A href="/articles/grain-free-dog-food-and-dcm">grain-free food and DCM</A>.
      </P>

      <H2 id="proteins">Which proteins are most likely to trigger a Frenchie&apos;s food allergy?</H2>
      <P>
        There&apos;s no Frenchie-specific ranking, but across dogs the usual suspects are common proteins. A review of 297 dogs with confirmed food allergies found these triggers (<Ext href={CAT2}>Mueller et al., 2016</Ext>):
      </P>
      <Table
        caption="Most common confirmed food allergens in dogs (297 dogs)"
        head={["Food", "Share of food-allergic dogs"]}
        rows={[["Beef", "34%"], ["Dairy", "17%"], ["Chicken", "15%"], ["Wheat", "13%"], ["Soy", "6%"], ["Lamb", "5%"]]}
        note="Mueller, Olivry & Prélaud (2016), BMC Veterinary Research. Dogs can react to more than one food."
      />
      <P>
        If your Frenchie reacts to beef or chicken, look for recipes led by turkey, pork or fish. Compare <A href={dietPath("novel-protein")}>novel-protein</A>{" "}and <A href={dietPath("single-protein")}>single-protein</A>{" "}options, and <A href={comparePath("the-farmers-dog-vs-ollie")}>The Farmer&apos;s Dog vs Ollie</A>.
      </P>

      <H2 id="cost">How much does fresh food cost for a French Bulldog?</H2>
      <P>
        Less than for most breeds, because Frenchies eat so little. Where a brand publishes enough to calculate it, cost per day is price per 1,000 kcal times your dog&apos;s calories:
      </P>
      <Table
        caption="Cost per day for a neutered adult French Bulldog"
        head={["Brand (recipe basis)", "Price per 1,000 kcal", "20 lb", `${MID} lb`, "28 lb"]}
        rows={WITH_PRICE.map((x) => [
          <A key={x.slug} href={`/brands/${x.slug}`}>{x.name}</A>,
          fmtUsd(x.price!.usdPer1000kcal),
          fmtUsd(costPerDay(x.price!, 20)),
          fmtUsd(costPerDay(x.price!, MID)),
          fmtUsd(costPerDay(x.price!, 28)),
        ])}
        note="From the price bases in our brand data (We Feed Raw plan starting price; Redbarn 5 lb bag one-time price). Other brands quote per meal without calories, so we can't compute a comparable figure."
      />
      <P>
        For the subscription brands, see our cost breakdowns for <A href="/articles/how-much-does-the-farmers-dog-cost">The Farmer&apos;s Dog</A>{" "}and <A href="/articles/how-much-does-ollie-cost">Ollie</A>, or cut cost with a <A href="/articles/fresh-dog-food-topper-vs-full-meal">fresh topper</A>.
      </P>

      <H2 id="switch">How do you switch a French Bulldog to fresh food?</H2>
      <P>
        Gradually, over about 10 days, mixing by calories rather than cups. Diarrhoea already affects 7.5% of Frenchies in vet records (<Ext href={VC2018}>O&apos;Neill et al., 2018</Ext>), so a slow switch is worth the patience. Follow our <A href="/articles/how-to-switch-dog-to-fresh-food">10-day plan</A>.
      </P>
      <Callout>
        <strong>Puppies and seniors:</strong>{" "}choose a recipe for growth or all life stages for puppies (see <A href="/articles/fresh-food-for-puppies">fresh food for puppies</A>), and recheck calories for older Frenchies (see <A href="/articles/senior-dog-nutrition">senior dog nutrition</A>).
      </Callout>

      <ArticleBrandCard slug={TFD.slug} />

      <P>
        See every brand compared on our <A href={bestForPath("french-bulldog")}>French Bulldog hub</A>{" "}and in our <A href="/">2026 ranking</A>. Have a bigger dog too? See our <A href="/articles/best-fresh-dog-food-for-german-shepherds">German Shepherd food guide</A>.
      </P>
    </>
  );
}
