import { Trash2 } from "lucide-react";
import type { Question, QuestionType } from "@/utils/storage";

const QUESTION_TYPES: { value: QuestionType; label: string }[] = [
  { value: "likert", label: "Likert Scale" },
  { value: "single", label: "Single Choice" },
  { value: "multi", label: "Multi Select" },
  { value: "text", label: "Free Text" },
  { value: "scale", label: "Numeric Scale (1–10)" },
  { value: "yesno", label: "Yes / No" },
];

type Props = {
  question: Question;
  index: number;
  onChange: (patch: Partial<Question>) => void;
  onRemove: () => void;
};

export function QuestionEditor({ question, index, onChange, onRemove }: Props) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/3 p-4 space-y-3">
      <div className="flex items-start gap-3">
        <span className="text-xs font-mono text-white/20 mt-1 shrink-0">{index + 1}.</span>
        <div className="flex-1 space-y-2">
          <input
            value={question.text}
            onChange={(e) => onChange({ text: e.target.value })}
            placeholder="Question text"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 transition-all"
          />
          <div className="flex items-center gap-2">
            <select
              value={question.type}
              onChange={(e) => onChange({ type: e.target.value as QuestionType })}
              className="rounded-lg border border-white/10 bg-[#0e1018] px-3 py-1.5 text-xs text-white/70 focus:outline-none"
            >
              {QUESTION_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            <label className="flex items-center gap-1.5 text-xs text-white/30 cursor-pointer">
              <input
                type="checkbox"
                checked={question.required}
                onChange={(e) => onChange({ required: e.target.checked })}
              />
              Required
            </label>
          </div>
          {(question.type === "single" || question.type === "multi") && (
            <textarea
              rows={3}
              value={(question.options ?? []).join("\n")}
              onChange={(e) =>
                onChange({ options: e.target.value.split("\n").filter(Boolean) })
              }
              placeholder="Option 1&#10;Option 2&#10;Option 3"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none resize-none"
            />
          )}
        </div>
        <button
          onClick={onRemove}
          className="text-white/15 hover:text-red-400 transition-colors shrink-0"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
