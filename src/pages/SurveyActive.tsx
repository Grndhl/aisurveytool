import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { getSurveyByCode, addResponseToCode } from "@/utils/storage";
import type { Question } from "@/utils/storage";
import { useDomain } from "@/hooks/useDomain";

function uuid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

const LIKERT_OPTIONS = ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"];

function LikertScale({
  value,
  onChange,
  gradient,
}: {
  value: string;
  onChange: (v: string) => void;
  gradient: string;
}) {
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

function QuestionCard({
  question,
  answer,
  onAnswer,
  gradient,
}: {
  question: Question;
  answer: unknown;
  onAnswer: (v: unknown) => void;
  gradient: string;
}) {
  if (question.type === "likert") {
    return (
      <LikertScale
        value={(answer as string) ?? ""}
        onChange={onAnswer}
        gradient={gradient}
      />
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
                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8 hover:text-white/80"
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
                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8 hover:text-white/80"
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
                onAnswer(
                  checked ? selected.filter((v) => v !== opt) : [...selected, opt]
                )
              }
              className={`w-full rounded-xl border px-4 py-3 text-sm text-left transition-all flex items-center gap-3
                ${checked
                  ? `bg-gradient-to-r ${gradient} border-transparent text-white`
                  : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8 hover:text-white/80"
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
        <div className="flex justify-between text-xs text-white/30 mb-2">
          <span>1</span><span>10</span>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => onAnswer(n)}
              className={`flex-1 rounded-lg border py-2.5 text-sm font-medium transition-all
                ${val === n
                  ? `bg-gradient-to-b ${gradient} border-transparent text-white shadow`
                  : "border-white/10 bg-white/5 text-white/40 hover:text-white/70 hover:bg-white/8"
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

export default function SurveyActive() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const result = code ? getSurveyByCode(code) : undefined;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [direction, setDirection] = useState(1);

  const domainInfo = useDomain(result?.survey.domain ?? "pre-audit");

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080a12]">
        <p className="text-white/40">Invalid survey code.</p>
      </div>
    );
  }

  const { survey } = result;
  const questions = survey.questions;
  const q = questions[currentIndex];
  const answer = answers[q.id];
  const isAnswered = q.required ? answer !== undefined && answer !== "" && !(Array.isArray(answer) && answer.length === 0) : true;
  const isLast = currentIndex === questions.length - 1;

  function goNext() {
    if (isLast) {
      addResponseToCode(code!, {
        id: Math.random().toString(36).slice(2),
        codeUsed: code!,
        answers,
        submittedAt: new Date().toISOString(),
      });
      navigate(`/survey/${code}/complete`);
    } else {
      setDirection(1);
      setCurrentIndex((i) => i + 1);
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((i) => i - 1);
    }
  }

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className={`min-h-screen bg-[#080a12] flex flex-col`}>
      {/* Progress bar */}
      <div className="w-full h-1 bg-white/5">
        <motion.div
          className={`h-full bg-gradient-to-r ${domainInfo.gradient}`}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium ${domainInfo.text}`}>{domainInfo.domain.label}</span>
        </div>
        <span className="text-xs text-white/30">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={q.id}
              custom={direction}
              initial={{ opacity: 0, x: 40 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 * direction }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div>
                {q.required && (
                  <span className={`text-xs font-medium ${domainInfo.text} mb-2 block`}>Required</span>
                )}
                <h2 className="text-xl font-semibold text-white leading-snug">{q.text}</h2>
              </div>

              <QuestionCard
                question={q}
                answer={answer}
                onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                gradient={domainInfo.gradient}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="text-sm text-white/30 hover:text-white/60 disabled:opacity-0 transition-all"
        >
          ← Previous
        </button>
        <button
          onClick={goNext}
          disabled={!isAnswered}
          className={`rounded-xl bg-gradient-to-r ${domainInfo.gradient} px-6 py-2.5 text-sm font-semibold text-white shadow-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all`}
        >
          {isLast ? "Submit →" : "Next →"}
        </button>
      </div>
    </div>
  );
}

export { uuid };
