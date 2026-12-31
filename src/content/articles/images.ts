// Hero images for articles (generated illustrations, not product photos).
// Files: public/articles/<slug>.webp (1536x1024) and public/articles/og/<slug>.jpg (1200x630).
// Add one line per new article; articles without an entry fall back to the default OG image.

const ALT: Record<string, string> = {
  "fresh-dog-food-guide": "A golden retriever sniffing a bowl of gently cooked fresh dog food with turkey, peas, carrots and rice on a wooden counter",
  "fresh-food-for-puppies": "A golden retriever puppy sitting on a kitchen floor beside a small bowl of fresh dog food and a chew toy",
  "grain-free-dog-food-and-dcm": "A veterinarian listening to a calm beagle's heart with a stethoscope, with bowls of peas, lentils and rice in the background",
  "how-to-switch-dog-to-fresh-food": "Two dog bowls side by side, kibble and fresh food, with a spoon mixing fresh food into the kibble",
  "is-raw-dog-food-safe": "A clean kitchen counter with frozen raw dog food patties in a glass container, a steel dog bowl, hand soap and a towel by the sink, a border collie watching",
  "fresh-vs-kibble": "Top-down view of a bowl of dry kibble next to a bowl of colourful gently cooked fresh dog food",
  "is-fresh-dog-food-worth-it": "A smiling owner setting down a bowl of fresh dog food for an excited mixed-breed dog in a sunny kitchen",
  "how-to-read-a-dog-food-label": "Hands holding a plain dog food pouch to read the back label while a labrador rests its chin on the table",
  "how-much-fresh-food-to-feed-a-dog": "A bowl of fresh dog food on a kitchen scale with a measuring scoop, a spaniel watching in the background",
  "fresh-dog-food-topper-vs-full-meal": "A hand spooning fresh dog food with turkey, carrots and peas onto a bowl of kibble beside a bowl of fresh food, a corgi watching",
  "unkibble-fresh-dry-dog-food": "A shiba inu peeking over a light wooden pantry shelf at a bowl of small dry dog food nuggets with carrot, green bean and cranberry pieces, beside glass storage jars",
  "freeze-dried-vs-air-dried-vs-fresh-frozen-dog-food": "Three white bowls of freeze-dried, air-dried and fresh dog food on a wooden table beside a frosty glass dish, a dachshund resting its chin on the table",
  "how-much-protein-does-a-dog-need": "A vizsla watching a kitchen scale holding a dish of shredded chicken and a halved egg, with small bowls of beef and salmon on a wooden counter",
  "how-much-does-the-farmers-dog-cost": "A row of small white bowls of fresh dog food along a wooden kitchen counter beside a ceramic piggy bank, a beagle resting its chin on the counter",
  "how-much-does-ollie-cost": "Four small white bowls of fresh dog food in a row on a wooden table beside a woven basket, a goldendoodle sitting by the table looking up",
  "best-fresh-dog-food-for-french-bulldogs": "A fawn French Bulldog sitting on a light wood kitchen floor beside a white bowl of fresh dog food with turkey, carrots and green beans",
  "dog-food-allergy-elimination-diet": "A Labrador scratching behind its ear beside a white bowl of plain cooked protein and rice on a wooden table, with an open notebook and pencil for a symptom diary",
  "dog-food-for-weight-loss": "A white bowl of fresh dog food with turkey, green beans and carrots on a digital kitchen scale on a wooden counter, a beagle sitting below looking up hopefully",
  "body-condition-score-dog": "An owner's hands resting on the ribcage and side of a lean tan mixed-breed dog in a bright kitchen, checking its body condition by touch, with a tape measure and white bowl on a wooden bench",
  "senior-dog-nutrition": "An elderly golden retriever with a grey muzzle resting on a cream dog bed by a sunny window, looking at a raised white bowl of fresh dog food with turkey, carrots and green beans",
  "best-fresh-dog-food-for-pitbulls": "A brindle pit bull-type dog sitting on a light wood kitchen floor beside a white bowl of fresh dog food with beef, carrots and green beans",
  "best-fresh-dog-food-for-german-shepherds": "A black-and-tan German Shepherd lying on a light wood kitchen floor beside a large white bowl of fresh dog food with turkey, brown rice, carrots and green beans",
  "best-fresh-dog-food-for-labs": "A yellow Labrador retriever sitting on a light wood kitchen floor beside a white bowl of fresh dog food with chicken, carrots and green beans, a kitchen scale on the counter behind",
  "aafco-statement-feeding-trials-vs-formulated": "Hands holding a plain fresh dog food pouch to read the back label at a wooden table beside a bowl of fresh food, a border collie resting its chin on the table",
  "omega-3-for-dogs": "A small glass bottle of golden fish oil and a few soft capsules beside a white bowl of fresh dog food with salmon and green beans on a light wood counter, a border collie resting its chin on the counter",
  "calcium-phosphorus-ratio-dog-food": "A yellow Labrador puppy sitting beside a white ceramic bowl of fresh puppy food on a light wood floor, with a glass dish of eggshells and a kitchen scale on the counter behind",
  "best-fresh-dog-food-for-golden-retrievers": "A lean adult golden retriever sitting beside a white ceramic bowl of fresh dog food with meat, carrots and peas on a light wood kitchen floor in soft morning light",
  "fat-in-dog-food": "A bowl of fresh dog food beside a small glass jug of golden oil and a teaspoon on a wooden counter, a border collie resting its chin on the counter",
};

export interface ArticleImage {
  src: string; // hero, 1536x1024 WebP
  og: string; // social card, 1200x630 JPG
  alt: string;
  width: number;
  height: number;
}

export function articleImage(slug: string): ArticleImage | null {
  const alt = ALT[slug];
  if (!alt) return null;
  return { src: `/articles/${slug}.webp`, og: `/articles/og/${slug}.jpg`, alt, width: 1536, height: 1024 };
}
