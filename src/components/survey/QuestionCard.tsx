import type { Question } from "@/utils/storage";

const LIKERT_OPTIONS = ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"];

type Props = {
  question: Question;
  answer: unknown;
  onAnswer: (v: unknown) => void;
  gradient: string;
};

export function QuestionCard({ question, answer, onAnswer, gradient }: Props) {
  if (question.type === "likert") {
    return (
      <div className="flex flex-col gap-2 w-full">
        {LIKERT_OPTIONS.map((opt) => (
          <button
            key={opt}
            onClick={() => onAnswer(opt)}
            className={`w-full rounded-xl border px-4 py-3 text-sm text-left transition-all
              ${answer === opt
                ? `bg-gradient-to-r ${gradient} border-transparent text-white shadow-lg`
                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8 hover:text-white/80"
              }`}
          >
            {opt}
          </button>
        ))}
      </div>
    );
  }

  if (question.type === "yesno") {
    return (
      <div className="flex gap-3 w-full">
        {["Yes", "No"].map((opt) => (
          <button
            key={opt}
            onClick={() => onAnswer(opt)}
            className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-all
              ${answer === opt
                ? `bg-gradient-to-r ${gradient} border-transparent text-white shadow-lg`
                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8"
              }`}
          >
            {opt}
          </button>
        ))}
      </div>
    );
  }

  if (question.type === "single") {
    return (
      <div className="flex flex-col gap-2 w-full">
        {(question.options ?? []).map((opt) => (
          <button
            key={opt}
            onClick={() => onAnswer(opt)}
            className={`w-full rounded-xl border px-4 py-3 text-sm text-left transition-all
              ${answer === opt
                ? `bg-gradient-to-r ${gradient} border-transparent text-white shadow-lg`
                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8"
              }`}
          >
            {opt}
          </button>
        ))}
      </div>
    );
  }

  if (question.type === "multi") {
    const selected = (answer as string[]) ?? [];
    return (
      <div className="flex flex-col gap-2 w-full">
        {(question.options ?? []).map((opt) => {
          const checked = selected.includes(opt);
          return (
            <button
              key={opt}
              onClick={() =>
                onAnswer(checked ? selected.filter((v) => v !== opt) : [...selected, opt])
              }
              className={`w-full rounded-xl border px-4 py-3 text-sm text-left transition-all flex items-center gap-3
                ${checked
                  ? `bg-gradient-to-r ${gradient} border-transparent text-white`
                  : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8"
                }`}
            >
              <span className={`w-4 h-4 rounded border shrink-0 flex items-center justify-center ${checked ? "border-white bg-white/20" : "border-white/20"}`}>
                {checked && <span className="w-2 h-2 rounded-sm bg-white" />}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
    );
  }

  if (question.type === "scale") {
    const val = (answer as number) ?? 0;
    return (
      <div className="w-full">
        <div className="flex justify-between text-xs text-white/30 mb-2"><span>1</span><span>10</span></div>
        <div className="flex gap-2">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => onAnswer(n)}
              className={`flex-1 rounded-lg border py-2.5 text-sm font-medium transition-all
                ${val === n
                  ? `bg-gradient-to-b ${gradient} border-transparent text-white shadow`
                  : "border-white/10 bg-white/5 text-white/40 hover:text-white/70"
                }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (question.type === "text") {
    return (
      <textarea
        value={(answer as string) ?? ""}
        onChange={(e) => onAnswer(e.target.value)}
        rows={4}
        placeholder="Your answer…"
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/25 resize-none transition-all"
      />
    );
  }

  return null;
}
