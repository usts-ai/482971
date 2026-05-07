import React, { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const links = [
  { id: "catalogue", label: "Catalogue" },
  { id: "boutiques", label: "Boutiques" },
] as const;

function cx(...v: Array<string | false | undefined | null>) {
  return v.filter(Boolean).join(" ");
}

export function Header() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 120], ["rgba(5,7,13,0.20)", "rgba(5,7,13,0.78)"]);
  const border = useTransform(scrollY, [0, 120], ["rgba(255,255,255,0.06)", "rgba(255,255,255,0.14)"]);
  const blur = useTransform(scrollY, [0, 120], ["blur(6px)", "blur(14px)"]);

  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navItems = useMemo(() => links, []);

  return (
    <motion.header
      style={{ backgroundColor: bg, borderColor: border, backdropFilter: blur as any }}
      className="fixed left-0 top-0 z-50 w-full border-b"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-7">
        <a href="#contenu" className="group inline-flex items-center gap-2">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#00C9FF,#92FE9D)] shadow-[0_14px_40px_rgba(0,201,255,0.18)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 14c3.5-7 11.2-9 16-9-2 2-3.3 4.3-3.8 6.3C15.6 16 12.2 20 6.8 20 5.2 20 4 18.8 4 17.2V14Z"
                stroke="rgba(0,0,0,0.85)"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9.2 12.8c1.7-1.4 3.8-2.2 6.3-2.5"
                stroke="rgba(0,0,0,0.75)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-[-0.02em] text-white">Rivage</div>
            <div className="text-[11px] font-semibold text-white/55">Location d’équipements de pêche</div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="group relative rounded-full px-4 py-2 text-sm font-semibold text-white/75 transition hover:text-white"
            >
              <span className="absolute inset-0 rounded-full bg-white/0 transition group-hover:bg-white/6" />
              <span className="relative">{l.label}</span>
              <span className="absolute bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] transition-all duration-300 group-hover:w-2/3" />
            </a>
          ))}

          <div className="mx-2 h-6 w-px bg-white/10" />

          <a
            href="#catalogue"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--r)] px-4 py-2 text-sm font-semibold text-white shadow-[0_16px_50px_rgba(230,0,35,0.22)] ring-1 ring-white/10"
          >
            Louer maintenant
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-2xl border border-white/12 bg-white/5 p-3 text-white/90 backdrop-blur transition hover:bg-white/8"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M5 7h14M5 12h14M5 17h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={cx("overflow-hidden md:hidden", open && "border-t border-white/10")}
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-4 sm:px-7">
          <div className="flex flex-col gap-2">
            {navItems.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm font-semibold text-white/85 backdrop-blur transition hover:bg-black/30"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#catalogue"
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] px-4 py-3 text-sm font-semibold text-black shadow-[0_18px_70px_rgba(0,201,255,0.16)]"
            >
              Louer maintenant
            </a>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}

