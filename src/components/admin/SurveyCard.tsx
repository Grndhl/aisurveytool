import { useNavigate } from "react-router-dom";
import { DOMAINS } from "@/config/domains";
import type { Survey } from "@/utils/storage";

const COLOR_MAP: Record<string, string> = {
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  sky: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

export function SurveyCard({ survey }: { survey: Survey }) {
  const navigate = useNavigate();
  const domain = DOMAINS.find((d) => d.id === survey.domain);
  const responses = survey.codes.reduce((n, c) => n + c.responses.length, 0);
  const colorClass = COLOR_MAP[domain?.color ?? "violet"];

  return (
    <button
      onClick={() => navigate(`/admin/surveys/${survey.id}`)}
      className="w-full flex items-center justify-between rounded-xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/15 px-4 py-3.5 text-left transition-all group"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${colorClass}`}>
          {domain?.label ?? survey.domain}
        </span>
        <span className="text-sm font-medium text-white truncate">{survey.title}</span>
      </div>
      <div className="flex items-center gap-4 shrink-0 ml-4">
        <span className="text-xs text-white/30">{responses} resp.</span>
        <span className="text-xs text-white/20 group-hover:text-white/40 transition-colors">→</span>
      </div>
    </button>
  );
}
