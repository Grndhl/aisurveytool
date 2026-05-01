import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useDomain } from "@/hooks/useDomain";
import type { Survey } from "@/utils/storage";

const LIKERT_ORDER = ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"];

type Props = { survey: Survey };

export function ResultsView({ survey }: Props) {
  const domainInfo = useDomain(survey.domain);
  const allResponses = survey.codes.flatMap((c) => c.responses);

  if (allResponses.length === 0) {
    return (
      <div className="rounded-xl border border-white/8 bg-white/3 p-8 text-center text-white/30 text-sm">
        No responses yet.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {survey.questions.map((q) => {
        const answers = allResponses.map((r) => r.answers[q.id]).filter(Boolean);
        if (answers.length === 0) return null;

        if (q.type === "likert") {
          const counts = LIKERT_ORDER.map((label) => ({
            label: label.replace("Strongly ", "S."),
            count: answers.filter((a) => a === label).length,
          }));
          return (
            <div key={q.id} className="rounded-xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-white/70 mb-4">{q.text}</p>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={counts} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="label" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ background: "#0e1018", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                    labelStyle={{ color: "rgba(255,255,255,0.6)" }}
                    itemStyle={{ color: "rgba(255,255,255,0.8)" }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {counts.map((_, i) => (
                      <Cell key={i} fill={`rgba(139,92,246,${0.4 + i * 0.12})`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          );
        }

        if (q.type === "scale") {
          const counts = Array.from({ length: 10 }, (_, i) => ({
            label: String(i + 1),
            count: answers.filter((a) => a === i + 1).length,
          }));
          return (
            <div key={q.id} className="rounded-xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-white/70 mb-4">{q.text}</p>
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={counts} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="label" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "#0e1018", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                  <Bar dataKey="count" fill={domainInfo.text.replace("text-", "rgb(").replace("-400", "")} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          );
        }

        if (q.type === "yesno" || q.type === "single") {
          const valueSet = new Set(answers as string[]);
          const counts = Array.from(valueSet).map((v) => ({
            label: v,
            count: (answers as string[]).filter((a) => a === v).length,
          }));
          return (
            <div key={q.id} className="rounded-xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-white/70 mb-3">{q.text}</p>
              <div className="space-y-2">
                {counts.map(({ label, count }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-xs text-white/40 w-28 truncate">{label}</span>
                    <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${domainInfo.gradient}`}
                        style={{ width: `${(count / answers.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-white/30 w-6 text-right">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (q.type === "text") {
          return (
            <div key={q.id} className="rounded-xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-white/70 mb-3">{q.text}</p>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {(answers as string[]).map((a, i) => (
                  <p key={i} className="text-xs text-white/50 rounded-lg bg-white/3 px-3 py-2">{a}</p>
                ))}
              </div>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
