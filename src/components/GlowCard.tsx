import React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function GlowCard({
  title,
  desc,
  badge,
}: {
  title: string;
  desc: string;
  badge?: string;
}) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 160, damping: 18, mass: 0.2 });
  const smy = useSpring(my, { stiffness: 160, damping: 18, mass: 0.2 });
  const x = useTransform(smx, (v) => `${v * 100}%`);
  const y = useTransform(smy, (v) => `${v * 100}%`);

  const onMove = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = clamp((e.clientX - r.left) / r.width, 0, 1);
    const y = clamp((e.clientY - r.top) / r.height, 0, 1);
    mx.set(x);
    my.set(y);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 240, damping: 18 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(260px circle at ${x} ${y}, rgba(0,201,255,0.18), transparent 60%)`,
        }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white/85">{title}</div>
          <div className="mt-1 text-xs leading-relaxed text-white/65">{desc}</div>
        </div>
        {badge ? (
          <div className="shrink-0 rounded-xl border border-white/10 bg-white/5 px-2 py-1 text-xs font-semibold text-white/80">
            {badge}
          </div>
        ) : null}
      </div>
      <div className="relative mt-3 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)] opacity-60" />
    </motion.div>
  );
}

