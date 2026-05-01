import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useSurveys } from "@/context/SurveyContext";
import { DOMAINS } from "@/config/domains";

export default function SurveyList() {
  const navigate = useNavigate();
  const { surveys } = useSurveys();

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">All Surveys</h1>
        <button
          onClick={() => navigate("/admin/surveys/new")}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all"
        >
          <Plus className="h-4 w-4" />
          New Survey
        </button>
      </div>

      <div className="space-y-2">
        {surveys.map((s) => {
          const domain = DOMAINS.find((d) => d.id === s.domain);
          const responses = s.codes.reduce((n, c) => n + c.responses.length, 0);
          const colorMap: Record<string, string> = {
            violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
            sky: "text-sky-400 bg-sky-500/10 border-sky-500/20",
            emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
          };
          return (
            <button
              key={s.id}
              onClick={() => navigate(`/admin/surveys/${s.id}`)}
              className="w-full flex items-center justify-between rounded-xl border border-white/8 bg-white/3 hover:bg-white/6 px-4 py-4 text-left transition-all group"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${colorMap[domain?.color ?? "violet"]}`}>
                    {domain?.label ?? s.domain}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white truncate">{s.title}</p>
                <p className="text-xs text-white/30 mt-0.5">{s.questions.length} questions · {s.codes.length} codes · {responses} responses</p>
              </div>
              <span className="text-white/20 group-hover:text-white/50 transition-colors ml-4">→</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
