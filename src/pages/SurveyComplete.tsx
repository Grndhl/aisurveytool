import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { getSurveyByCode } from "@/utils/storage";
import { useDomain } from "@/hooks/useDomain";

export default function SurveyComplete() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const result = code ? getSurveyByCode(code) : undefined;
  const domainInfo = useDomain(result?.survey.domain ?? "pre-audit");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080a12] overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full blur-[130px] opacity-20 bg-gradient-to-br ${domainInfo.gradient}`} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-sm mx-4"
      >
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/40 p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness: 200 }}
            className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${domainInfo.gradient} shadow-2xl ${domainInfo.glow} mb-6`}
          >
            <CheckCircle2 className="h-8 w-8 text-white" />
          </motion.div>

          <h1 className="text-2xl font-bold text-white mb-2">Thank you!</h1>
          <p className="text-sm text-white/40 mb-2">
            Your responses have been recorded successfully.
          </p>
          {result?.survey.title && (
            <p className="text-xs text-white/25 mb-8 font-mono">{result.survey.title}</p>
          )}

          <button
            onClick={() => navigate("/")}
            className={`w-full rounded-xl bg-gradient-to-r ${domainInfo.gradient} px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all`}
          >
            Back to home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
