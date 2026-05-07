import React from "react";
import { motion } from "framer-motion";

export function StatChip({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur"
    >
      <div className="text-[11px] font-semibold text-white/60">{label}</div>
      <div className="mt-1 text-lg font-semibold tracking-[-0.02em] text-white">{value}</div>
      <div className="mt-1 text-[11px] text-white/50">{hint}</div>
    </motion.div>
  );
}

