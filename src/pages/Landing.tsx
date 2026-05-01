import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, LayoutDashboard, ClipboardList } from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080a12]">
      {/* Animated gradient blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[120px] animate-[drift1_12s_ease-in-out_infinite]" />
        <div className="absolute top-1/4 right-0 h-[500px] w-[500px] rounded-full bg-sky-500/15 blur-[100px] animate-[drift2_15s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-emerald-500/15 blur-[100px] animate-[drift3_10s_ease-in-out_infinite]" />
      </div>

      {/* Subtle grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        {/* Glassmorphism card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/40 p-8">
          {/* Logo / Brand */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-sky-500 shadow-lg shadow-violet-500/25">
              <ClipboardList className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-white/40 uppercase tracking-widest">NNIT</p>
              <p className="text-sm font-semibold text-white leading-tight">Survey Platform</p>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white tracking-tight leading-tight mb-2">
              Insight starts here.
            </h1>
            <p className="text-sm text-white/50 leading-relaxed">
              Configurable surveys built for audits, digital transformation,
              and AI readiness — designed to impress.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.5 }}
            className="flex flex-col gap-3"
          >
            {/* Admin Login */}
            <button
              onClick={() => navigate("/admin/login")}
              className="group relative flex items-center justify-between w-full rounded-xl bg-white/8 hover:bg-white/12 border border-white/10 hover:border-white/20 px-5 py-4 text-left transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 border border-violet-500/30">
                  <LayoutDashboard className="h-4 w-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Admin Login</p>
                  <p className="text-xs text-white/40">Manage surveys and view results</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-white/60 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* Take a Survey */}
            <button
              onClick={() => navigate("/survey")}
              className="group relative flex items-center justify-between w-full rounded-xl px-5 py-4 text-left transition-all duration-200 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(139,92,246,0.3) 0%, rgba(14,165,233,0.2) 50%, rgba(16,185,129,0.25) 100%)",
                border: "1px solid rgba(139,92,246,0.3)",
              }}
            >
              {/* Shimmer overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(14,165,233,0.12) 50%, rgba(16,185,129,0.15) 100%)",
                }}
              />
              <div className="relative flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-sky-500 shadow-md shadow-violet-500/30">
                  <ClipboardList className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Take a Survey</p>
                  <p className="text-xs text-white/50">Enter your access code to begin</p>
                </div>
              </div>
              <ArrowRight className="relative h-4 w-4 text-white/50 group-hover:text-white/80 group-hover:translate-x-0.5 transition-all" />
            </button>
          </motion.div>

          {/* Footer hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-6 text-center text-xs text-white/25"
          >
            Admin demo: <span className="text-white/40 font-mono">admin / admin123</span>
          </motion.p>
        </div>
      </motion.div>

      <style>{`
        @keyframes drift1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.97); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          40% { transform: translate(-50px, 30px) scale(1.08); }
          70% { transform: translate(20px, -40px) scale(0.95); }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          30% { transform: translate(30px, -20px) scale(1.03); }
          60% { transform: translate(-40px, 10px) scale(1.06); }
        }
      `}</style>
    </div>
  );
}
