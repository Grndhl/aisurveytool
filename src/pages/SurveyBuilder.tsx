import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, GripVertical } from "lucide-react";
import { useSurveys } from "@/context/SurveyContext";
import { DOMAINS } from "@/config/domains";
import { generateCode } from "@/utils/codeGen";
import type { Survey, Question, QuestionType } from "@/utils/storage";

function uuid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

const QUESTION_TYPES: { value: QuestionType; label: string }[] = [
  { value: "likert", label: "Likert Scale" },
  { value: "single", label: "Single Choice" },
  { value: "multi", label: "Multi Select" },
  { value: "text", label: "Free Text" },
  { value: "scale", label: "Numeric Scale (1–10)" },
  { value: "yesno", label: "Yes / No" },
];

export default function SurveyBuilderPage() {
  const navigate = useNavigate();
  const { saveSurvey } = useSurveys();

  const [title, setTitle] = useState("");
  const [domain, setDomain] = useState(DOMAINS[0].id);
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);

  function addQuestion() {
    setQuestions((prev) => [
      ...prev,
      { id: uuid(), text: "", type: "likert", required: true },
    ]);
  }

  function updateQuestion(id: string, patch: Partial<Question>) {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }

  function removeQuestion(id: string) {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  function handleSave() {
    if (!title.trim() || questions.length === 0) return;
    const survey: Survey = {
      id: uuid(),
      title: title.trim(),
      domain,
      description: description.trim(),
      questions,
      createdAt: new Date().toISOString(),
      codes: [
        {
          code: generateCode(domain),
          label: "Initial Code",
          createdAt: new Date().toISOString(),
          responses: [],
        },
      ],
    };
    saveSurvey(survey);
    navigate(`/admin/surveys/${survey.id}`);
  }

  const activeDomain = DOMAINS.find((d) => d.id === domain);
  const colorMap: Record<string, string> = {
    violet: "from-violet-600 to-violet-500 shadow-violet-500/25",
    sky: "from-sky-600 to-sky-500 shadow-sky-500/25",
    emerald: "from-emerald-600 to-emerald-500 shadow-emerald-500/25",
  };

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <button
        onClick={() => navigate("/admin/surveys")}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All surveys
      </button>

      <h1 className="text-2xl font-bold text-white">New Survey</h1>

      {/* Metadata */}
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Pre-Audit Readiness Check"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Domain</label>
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#0e1018] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500/50 transition-all"
          >
            {DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>{d.label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description shown to respondents"
            rows={2}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 resize-none transition-all"
          />
        </div>
      </div>

      {/* Questions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Questions</h2>
          <button
            onClick={addQuestion}
            className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add question
          </button>
        </div>

        <div className="space-y-3">
          {questions.map((q, i) => (
            <div key={q.id} className="rounded-xl border border-white/8 bg-white/3 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <GripVertical className="h-4 w-4 text-white/15 mt-1 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/30 font-mono">{i + 1}.</span>
                    <input
                      value={q.text}
                      onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                      placeholder="Question text"
                      className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 transition-all"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={q.type}
                      onChange={(e) => updateQuestion(q.id, { type: e.target.value as QuestionType })}
                      className="rounded-lg border border-white/10 bg-[#0e1018] px-3 py-1.5 text-xs text-white/70 focus:outline-none"
                    >
                      {QUESTION_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                    <label className="flex items-center gap-1.5 text-xs text-white/30 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={q.required}
                        onChange={(e) => updateQuestion(q.id, { required: e.target.checked })}
                        className="rounded"
                      />
                      Required
                    </label>
                  </div>
                  {(q.type === "single" || q.type === "multi") && (
                    <div className="flex flex-col gap-1.5">
                      <p className="text-xs text-white/30">Options (one per line)</p>
                      <textarea
                        rows={3}
                        value={(q.options ?? []).join("\n")}
                        onChange={(e) =>
                          updateQuestion(q.id, {
                            options: e.target.value.split("\n").filter(Boolean),
                          })
                        }
                        placeholder="Option 1&#10;Option 2&#10;Option 3"
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none resize-none"
                      />
                    </div>
                  )}
                </div>
                <button
                  onClick={() => removeQuestion(q.id)}
                  className="text-white/15 hover:text-red-400 transition-colors shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          {questions.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/10 p-8 text-center text-white/20 text-sm">
              No questions yet. Add your first question above.
            </div>
          )}
        </div>
      </div>

      {/* Save */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={handleSave}
          disabled={!title.trim() || questions.length === 0}
          className={`flex-1 rounded-xl bg-gradient-to-r ${colorMap[activeDomain?.color ?? "violet"]} px-4 py-3 text-sm font-semibold text-white shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all`}
        >
          Create Survey
        </button>
        <button
          onClick={() => navigate("/admin/surveys")}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/50 hover:text-white/80 hover:bg-white/8 transition-all"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
