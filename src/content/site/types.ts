import type { L10n } from "@/i18n/types";
import type { Tier } from "@/data/pricing";

/** One line of a phone conversation. Every conversation on the site is an example and is labelled so. */
export type PhoneLine =
  /** A call the business could not answer. */
  | { kind: "missed"; text: L10n }
  /** Text the customer receives. `auto` marks the ones Serma sends without the owner doing anything. */
  | { kind: "in"; text: L10n; auto?: boolean }
  /** Text the customer writes. */
  | { kind: "out"; text: L10n };

export type PhoneScene = {
  /** Business shown at the top of the thread. All fictional. */
  business: string;
  time: string;
  lines: PhoneLine[];
  /** What the owner got out of it, shown once the thread ends. */
  result: L10n;
};

export type SolutionSlug =
  | "website"
  | "google-maps"
  | "missed-call-text-back"
  | "google-reviews"
  | "repeat-client-reminders"
  | "slow-day-promos"
  | "qr-loyalty-rewards";

export type IndustrySlug =
  | "barbershops-salons"
  | "restaurants-food-trucks"
  | "contractors-construction"
  | "home-services"
  | "auto-shops"
  | "coffee-shops-bakeries";

export type Picture = {
  /** File stem under /media/site/, without version or width. */
  name: string;
  widths: number[];
  /** Width / height. */
  ratio: number;
  alt: L10n;
  /** CSS object-position when the picture is cropped. */
  focus?: string;
};

export type Faq = { q: L10n; a: L10n };

export type Solution = {
  slug: SolutionSlug;
  /** The lowest plan that includes it. */
  plan: Tier["id"];
  name: L10n;
  /** One line for menus and lists. */
  line: L10n;
  title: L10n;
  lead: L10n;
  /** Direct answer: what it is, who it is for, what it costs. */
  answer: L10n;
  description: L10n;
  scene: PhoneScene;
  steps: { title: L10n; body: L10n }[];
  /** What Serma does. */
  we: L10n[];
  /** What the owner does. */
  you: L10n;
  industries: IndustrySlug[];
  faq: Faq[];
  next: SolutionSlug[];
};

export type Industry = {
  slug: IndustrySlug;
  name: L10n;
  line: L10n;
  title: L10n;
  lead: L10n;
  /** Direct answer: what Serma does for this trade, and what it costs. */
  answer: L10n;
  description: L10n;
  picture: Picture;
  /** Where this trade loses customers, and the system that covers it. */
  leaks: { title: L10n; body: L10n; system: SolutionSlug }[];
  scene: PhoneScene;
  payback: L10n;
  /** Example site ids under /work/. */
  examples: string[];
  /** Industry id in the live demo, when there is one. */
  demo?: string;
  /** Value for the form's industry list (label.en in data/niches). */
  niche: string;
  faq: Faq[];
};
