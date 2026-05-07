import React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Pill } from "./Pill";

type Product = {
  id: string;
  nom: string;
  categorie: string;
  prixJour: number;
  note: number;
  tags: string[];
  imageUrl: string;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.45);
  const smx = useSpring(mx, { stiffness: 180, damping: 20, mass: 0.25 });
  const smy = useSpring(my, { stiffness: 180, damping: 20, mass: 0.25 });
  const x = useTransform(smx, (v) => `${v * 100}%`);
  const y = useTransform(smy, (v) => `${v * 100}%`);

  const onMove = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    mx.set(clamp((e.clientX - r.left) / r.width, 0, 1));
    my.set(clamp((e.clientY - r.top) / r.height, 0, 1));
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.45);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_26px_90px_rgba(0,0,0,0.45)]"
      >
        <div className="relative h-44 overflow-hidden sm:h-48">
          <img
            src={product.imageUrl}
            alt={product.nom}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,7,13,0.96),rgba(5,7,13,0.06))]" />
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`radial-gradient(340px circle at ${x} ${y}, rgba(0,201,255,0.18), transparent 60%)`,
          }}
        />

        <div className="relative p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-white/65">{product.categorie}</div>
              <div className="mt-1 text-lg font-semibold tracking-[-0.02em]">{product.nom}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/25 px-3 py-2 text-right backdrop-blur">
              <div className="text-[11px] font-semibold text-white/65">Dès</div>
              <div className="text-sm font-semibold text-white">{product.prixJour} €</div>
              <div className="text-[11px] text-white/60">/ jour</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {product.tags.slice(0, 2).map((t) => (
              <Pill key={t} tone={t.includes("Livraison") ? "fresh" : "neutral"}>
                {t}
              </Pill>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-white/75">
              <span className="text-[var(--o)]">★</span>
              {product.note.toFixed(1)} <span className="text-white/45">sur 5</span>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-white/80">
              Voir les détails
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

