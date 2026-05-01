const LIKERT_OPTIONS = ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"];

type Props = {
  value: string;
  onChange: (v: string) => void;
  gradient: string;
};

export function LikertScale({ value, onChange, gradient }: Props) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {LIKERT_OPTIONS.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`w-full rounded-xl border px-4 py-3 text-sm text-left transition-all duration-150
            ${value === opt
              ? `bg-gradient-to-r ${gradient} border-transparent text-white shadow-lg`
              : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8 hover:text-white/80 hover:border-white/15"
            }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
