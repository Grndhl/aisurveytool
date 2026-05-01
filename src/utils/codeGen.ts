const DOMAIN_PREFIXES: Record<string, string> = {
  "pre-audit": "AUD",
  "digital-maturity": "DIG",
  "ai-readiness": "AIR",
};

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomSuffix(length = 4): string {
  return Array.from({ length }, () =>
    CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join("");
}

export function generateCode(domainId: string): string {
  const prefix = DOMAIN_PREFIXES[domainId] ?? "SRV";
  return `${prefix}-${randomSuffix()}`;
}
