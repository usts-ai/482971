import React from "react";
import { motion } from "framer-motion";

export function Marquee({ items }: { items: string[] }) {
  const content = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-[linear-gradient(to_right,rgba(5,7,13,0.95),transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-[linear-gradient(to_left,rgba(5,7,13,0.95),transparent)]" />
      <motion.div
        aria-hidden="true"
        className="flex gap-3 py-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {content.map((t, i) => (
          <div
            key={`${t}-${i}`}
            className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70 backdrop-blur"
          >
            {t}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

