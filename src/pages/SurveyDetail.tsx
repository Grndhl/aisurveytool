import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, KeyRound, Users, PlusCircle, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useSurveys } from "@/context/SurveyContext";
import { generateCode } from "@/utils/codeGen";
import { useDomain } from "@/hooks/useDomain";
import type { SurveyCode } from "@/utils/storage";

export default function SurveyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { surveys, saveSurvey } = useSurveys();
  const survey = surveys.find((s) => s.id === id);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const domainInfo = useDomain(survey?.domain ?? "pre-audit");

  if (!survey) {
    return (
      <div className="p-6">
        <p className="text-white/40">Survey not found.</p>
      </div>
    );
  }

  function addCode() {
    if (!survey) return;
    const newCode: SurveyCode = {
      code: generateCode(survey.domain),
      label: `New Code ${survey.codes.length + 1}`,
      createdAt: new Date().toISOString(),
      responses: [],
    };
    saveSurvey({ ...survey, codes: [...survey.codes, newCode] });
  }

  function copyToClipboard(code: string) {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  }

  const totalResponses = survey.codes.reduce((n, c) => n + c.responses.length, 0);

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <button
        onClick={() => navigate("/admin/surveys")}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All surveys
      </button>

      {/* Header */}
      <div>
        <span className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium mb-2 ${domainInfo.text} ${domainInfo.bg} ${domainInfo.border}`}>
          {domainInfo.domain.label}
        </span>
        <h1 className="text-2xl font-bold text-white">{survey.title}</h1>
        <p className="text-sm text-white/40 mt-1">{survey.description}</p>
      </div>

      {/* Stats row */}
      <div className="flex gap-4">
        {[
          { icon: KeyRound, label: "Codes", value: survey.codes.length },
          { icon: Users, label: "Responses", value: totalResponses },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-white/8 bg-white/3 px-4 py-3 flex items-center gap-3">
            <stat.icon className="h-4 w-4 text-white/30" />
            <div>
              <p className="text-xs text-white/30">{stat.label}</p>
              <p className="text-lg font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Survey codes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Access Codes</h2>
          <button
            onClick={addCode}
            className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Generate code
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

      {/* Questions list */}
      <div>
        <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">
          Questions ({survey.questions.length})
        </h2>
        <div className="space-y-2">
          {survey.questions.map((q, i) => (
            <div key={q.id} className="flex gap-3 rounded-xl border border-white/8 bg-white/3 px-4 py-3">
              <span className="text-xs font-mono text-white/20 mt-0.5 shrink-0">{i + 1}.</span>
              <div>
                <p className="text-sm text-white/80">{q.text}</p>
                <span className="text-xs text-white/30 font-mono mt-0.5 inline-block">{q.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
