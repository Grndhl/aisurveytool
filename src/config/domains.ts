export type Domain = {
  id: string;
  label: string;
  description: string;
  color: string;
  icon: string;
};

export const DOMAINS: Domain[] = [
  {
    id: "pre-audit",
    label: "Pre-Audit Assessment",
    description: "Collect readiness information before an audit engagement.",
    color: "violet",
    icon: "ClipboardCheck",
  },
  {
    id: "digital-maturity",
    label: "Digital Maturity — Manufacturing",
    description: "Assess digital transformation maturity across manufacturing operations.",
    color: "sky",
    icon: "Factory",
  },
  {
    id: "ai-readiness",
    label: "AI Readiness",
    description: "Evaluate organizational readiness to adopt and scale AI initiatives.",
    color: "emerald",
    icon: "BrainCircuit",
  },
];

export const getDomain = (id: string): Domain | undefined =>
  DOMAINS.find((d) => d.id === id);

export const domainGradient: Record<string, string> = {
  violet: "from-violet-500 to-purple-600",
  sky: "from-sky-500 to-blue-600",
  emerald: "from-emerald-500 to-teal-600",
};

export const domainGlow: Record<string, string> = {
  violet: "shadow-violet-500/25",
  sky: "shadow-sky-500/25",
  emerald: "shadow-emerald-500/25",
};

export const domainBorder: Record<string, string> = {
  violet: "border-violet-500/30",
  sky: "border-sky-500/30",
  emerald: "border-emerald-500/30",
};

export const domainText: Record<string, string> = {
  violet: "text-violet-400",
  sky: "text-sky-400",
  emerald: "text-emerald-400",
};

export const domainBg: Record<string, string> = {
  violet: "bg-violet-500/10",
  sky: "bg-sky-500/10",
  emerald: "bg-emerald-500/10",
};
