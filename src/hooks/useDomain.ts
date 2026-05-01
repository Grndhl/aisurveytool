import { getDomain, domainGradient, domainGlow, domainBorder, domainText, domainBg } from "@/config/domains";
import type { Domain } from "@/config/domains";

export function useDomain(domainId: string) {
  const domain: Domain = getDomain(domainId) ?? {
    id: domainId,
    label: "Survey",
    description: "",
    color: "violet",
    icon: "ClipboardList",
  };

  return {
    domain,
    gradient: domainGradient[domain.color] ?? "from-violet-500 to-purple-600",
    glow: domainGlow[domain.color] ?? "shadow-violet-500/25",
    border: domainBorder[domain.color] ?? "border-violet-500/30",
    text: domainText[domain.color] ?? "text-violet-400",
    bg: domainBg[domain.color] ?? "bg-violet-500/10",
  };
}
