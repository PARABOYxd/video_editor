import { BarChart3, Clapperboard, Globe, Megaphone, Palette, Sparkles, type LucideIcon } from "lucide-react";

// One icon per catalogue group (src/config/services.ts); anything else gets sparkles.
const ICONS: Record<string, LucideIcon> = {
  "digital-marketing": Megaphone,
  "website-and-it-development": Globe,
  "branding-and-creative-design": Palette,
  "video-production-and-content": Clapperboard,
  "business-and-technology-solutions": BarChart3,
};

export default function ServiceIcon({ group, className }: { group: string; className?: string }) {
  const Icon = ICONS[group] ?? Sparkles;
  return <Icon aria-hidden className={className} strokeWidth={1.5} />;
}
