import { useState } from "react";
import { PlusCircle, Copy, Check } from "lucide-react";
import { generateCode } from "@/utils/codeGen";
import { useDomain } from "@/hooks/useDomain";
import type { Survey, SurveyCode } from "@/utils/storage";

type Props = {
  survey: Survey;
  onUpdate: (codes: SurveyCode[]) => void;
};

export function CodeManager({ survey, onUpdate }: Props) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const domainInfo = useDomain(survey.domain);

  function addCode() {
    const newCode: SurveyCode = {
      code: generateCode(survey.domain),
      label: `Code ${survey.codes.length + 1}`,
      createdAt: new Date().toISOString(),
      responses: [],
    };
    onUpdate([...survey.codes, newCode]);
  }

  function copyToClipboard(code: string) {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Access Codes</h3>
        <button
          onClick={addCode}
          className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          Generate
        </button>
      </div>
      <div className="space-y-2">
        {survey.codes.map((c) => (
          <div key={c.code} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/3 px-4 py-3">
            <div>
              <div className="flex items-center gap-2">
                <span className={`font-mono text-sm font-bold ${domainInfo.text}`}>{c.code}</span>
                <button onClick={() => copyToClipboard(c.code)} className="text-white/20 hover:text-white/50 transition-colors">
                  {copiedCode === c.code ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
              <p className="text-xs text-white/30 mt-0.5">{c.label}</p>
            </div>
            <span className="text-xs text-white/30">{c.responses.length} resp.</span>
          </div>
        ))}
      </div>
    </div>
  );
}
