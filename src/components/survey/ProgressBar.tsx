import { motion } from "framer-motion";

type Props = {
  current: number;
  total: number;
  gradient: string;
};

export function ProgressBar({ current, total, gradient }: Props) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="w-full h-1 bg-white/5">
      <motion.div
        className={`h-full bg-gradient-to-r ${gradient}`}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
    </div>
  );
}
