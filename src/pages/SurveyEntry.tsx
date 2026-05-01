import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ClipboardList } from "lucide-react";
import { getSurveyByCode } from "@/utils/storage";

export default function SurveyEntry() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    const result = getSurveyByCode(trimmed);
    if (result) {
      navigate(`/survey/${trimmed}`);
    } else {
      setError("Code not found. Please check and try again.");
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#080a12] overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-sky-600/10 blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-sm mx-4"
      >
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-white/70 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/40 p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/20 border border-sky-500/30 mb-6">
            <ClipboardList className="h-6 w-6 text-sky-400" />
          </div>

          <h1 className="text-2xl font-bold text-white mb-1">Enter your code</h1>
          <p className="text-sm text-white/40 mb-8">Your access code was provided by the survey organiser.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              value={code}
              onChange={(e) => { setCode(e.target.value.toUpperCase()); setError(""); }}
              placeholder="e.g. AUD-4X9K"
              maxLength={10}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-center font-mono text-lg font-bold text-white tracking-widest placeholder:text-white/15 placeholder:font-normal placeholder:tracking-normal focus:outline-none focus:border-sky-500/50 transition-all"
            />

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={code.trim().length < 3}
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Start survey
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
