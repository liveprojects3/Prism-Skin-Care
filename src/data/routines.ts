/**
 * Morning and evening routines shown on the homepage.
 * Each step points at a product slug in src/data/products.ts.
 */

export interface RoutineStep {
  step: number;
  label: string;
  note: string;
  productSlug: string;
}

export interface Routine {
  id: "morning" | "evening";
  title: string;
  headline: string;
  description: string;
  image: { src: string; alt: string };
  steps: RoutineStep[];
}

export const routines: Routine[] = [
  {
    id: "morning",
    title: "Morning",
    headline: "Four steps. Ready for the day ahead.",
    description:
      "Clean skin, a layer of hydration, comfortable moisture and daily protection. That is all it takes.",
    image: {
      src: "/images/products/routine-morning.webp",
      alt: "The morning routine products arranged in soft daylight.",
    },
    steps: [
      {
        step: 1,
        label: "Cleanse",
        note: "Wash off the night and prep your skin.",
        productSlug: "pure-balance-gel-cleanser",
      },
      {
        step: 2,
        label: "Hydrate",
        note: "A few drops, pressed into damp skin.",
        productSlug: "cloudburst-hydrating-serum",
      },
      {
        step: 3,
        label: "Moisturize",
        note: "Support the barrier and lock it in.",
        productSlug: "barrier-repair-moisturizer",
      },
      {
        step: 4,
        label: "Protect",
        note: "Broad-spectrum SPF 50, every morning.",
        productSlug: "daily-veil-spf-50",
      },
    ],
  },
  {
    id: "evening",
    title: "Evening",
    headline: "Four steps. Better skin days.",
    description:
      "Cleanse away the day, treat with purpose, then give your skin the comfort it needs to recover overnight.",
    image: {
      src: "/images/products/routine-evening.webp",
      alt: "The evening routine products arranged against a deep navy backdrop.",
    },
    steps: [
      {
        step: 1,
        label: "Cleanse",
        note: "Clear away the day's buildup.",
        productSlug: "pure-balance-gel-cleanser",
      },
      {
        step: 2,
        label: "Treat",
        note: "Work on tone and texture while you sleep.",
        productSlug: "clarity-renewal-serum",
      },
      {
        step: 3,
        label: "Moisturize",
        note: "Replenish the moisture barrier.",
        productSlug: "barrier-repair-moisturizer",
      },
      {
        step: 4,
        label: "Recover",
        note: "A few nights a week, in place of moisturizer.",
        productSlug: "overnight-recovery-mask",
      },
    ],
  },
];
