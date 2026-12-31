import {
  BellRing,
  CalendarClock,
  Globe,
  MapPin,
  MessageSquareReply,
  QrCode,
  Star,
  type LucideIcon,
} from "lucide-react";
import type { SolutionSlug } from "@/content/site/types";

/** One icon per system, one set, one stroke. */
const ICONS: Record<SolutionSlug, LucideIcon> = {
  website: Globe,
  "google-maps": MapPin,
  "missed-call-text-back": MessageSquareReply,
  "google-reviews": Star,
  "repeat-client-reminders": BellRing,
  "slow-day-promos": CalendarClock,
  "qr-loyalty-rewards": QrCode,
};

export function SystemIcon({ slug, size = 22 }: { slug: SolutionSlug; size?: number }) {
  const I = ICONS[slug];
  return <I aria-hidden="true" size={size} strokeWidth={1.5} />;
}
