import { useNavigate } from "react-router-dom";
import { BarChart3, ClipboardList, KeyRound, Plus } from "lucide-react";
import { useSurveys } from "@/context/SurveyContext";
import { DOMAINS } from "@/config/domains";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { surveys } = useSurveys();

  const totalResponses = surveys.reduce(
    (sum, s) => sum + s.codes.reduce((cs, c) => cs + c.responses.length, 0),
    0
  );
  const activeCodes = surveys.reduce((sum, s) => sum + s.codes.length, 0);

  const stats = [
    { label: "Total Surveys", value: surveys.length, icon: ClipboardList, color: "violet" },
    { label: "Total Responses", value: totalResponses, icon: BarChart3, color: "sky" },
    { label: "Active Codes", value: activeCodes, icon: KeyRound, color: "emerald" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-white/40 mt-0.5">Overview of your survey activity</p>
        </div>
        <button
          onClick={() => navigate("/admin/surveys/new")}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all"
        >
          <Plus className="h-4 w-4" />
          New Survey
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorMap: Record<string, string> = {
            violet: "from-violet-500/20 to-violet-500/5 border-violet-500/20 text-violet-400",
            sky: "from-sky-500/20 to-sky-500/5 border-sky-500/20 text-sky-400",
            emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400",
          };
          return (
            <div
              key={stat.label}
              className={`rounded-xl border bg-gradient-to-br p-5 ${colorMap[stat.color]}`}
            >
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs font-medium text-white/40 uppercase tracking-wider">{stat.label}</p>
                <Icon className="h-4 w-4 opacity-60" />
              </div>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Recent surveys */}
      <div>
        <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">Surveys</h2>
        <div className="space-y-2">
          {surveys.length === 0 ? (
            <div className="rounded-xl border border-white/8 bg-white/3 p-8 text-center text-white/30 text-sm">
              No surveys yet.{" "}
              <button
                onClick={() => navigate("/admin/surveys/new")}
                className="text-violet-400 hover:text-violet-300 underline"
              >
                Create one.
              </button>
            </div>
          ) : (
            surveys.map((s) => {
              const domain = DOMAINS.find((d) => d.id === s.domain);
              const responses = s.codes.reduce((n, c) => n + c.responses.length, 0);
              const colorMap: Record<string, string> = {
                violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
                sky: "text-sky-400 bg-sky-500/10 border-sky-500/20",
                emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
              };
              const colorClass = colorMap[domain?.color ?? "violet"];
              return (
                <button
                  key={s.id}
                  onClick={() => navigate(`/admin/surveys/${s.id}`)}
                  className="w-full flex items-center justify-between rounded-xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/15 px-4 py-3.5 text-left transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${colorClass}`}>
                      {domain?.label ?? s.domain}
                    </span>
                    <span className="text-sm font-medium text-white truncate">{s.title}</span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 ml-4">
                    <span className="text-xs text-white/30">{responses} resp.</span>
                    <span className="text-xs text-white/20 group-hover:text-white/40 transition-colors">→</span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
