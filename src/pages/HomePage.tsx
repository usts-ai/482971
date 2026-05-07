import React, { useMemo, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { GlowCard } from "../components/GlowCard";
import { Pill } from "../components/Pill";
import { SectionTitle } from "../components/SectionTitle";
import { ProductCard } from "../components/ProductCard";
import { Marquee } from "../components/Marquee";
import { StatChip } from "../components/StatChip";
import { InlineSpark } from "../components/svgs/InlineSpark";
import { InlineWave } from "../components/svgs/InlineWave";

type Product = {
  id: string;
  nom: string;
  categorie: string;
  prixJour: number;
  note: number;
  tags: string[];
  imageUrl: string;
};

type Boutique = {
  id: string;
  nom: string;
  ville: string;
  delai: string;
  imageUrl: string;
};

type Avis = {
  id: string;
  auteur: string;
  role: string;
  note: number;
  texte: string;
};

const palette = {
  rouge: "#E60023",
  noir: "#000000",
  orange: "#FF6F00",
  vert: "#4CAF50",
  rose: "#FFC0CB",
};

const img = {
  hero:
    "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=2400&q=80",
  river:
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2400&q=80",
  shop:
    "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=2400&q=80",
  rods:
    "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&w=2400&q=80",
  reel:
    "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=2400&q=80",
  kayak:
    "https://images.unsplash.com/photo-1520975958221-1cba0b2f3f89?auto=format&fit=crop&w=2400&q=80",
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function HomePage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 120, damping: 22, mass: 0.4 });
  const bgX = useTransform(smx, [0, 1], ["-18%", "18%"]);
  const bgY = useTransform(smy, [0, 1], ["-10%", "10%"]);

  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.18], [1, 0.96]);
  const heroBlur = useTransform(scrollYProgress, [0, 0.18], [0, 10]);
  const heroY = useTransform(scrollYProgress, [0, 0.22], [0, 64]);
  const heroFilter = useTransform(heroBlur, (v: number) => `blur(${v}px)`);

  const produits = useMemo<Product[]>(
    () => [
      {
        id: "p1",
        nom: "Ensemble spinning premium",
        categorie: "Carnassier",
        prixJour: 12,
        note: 4.8,
        tags: ["Ultra-léger", "Livraison 24 h"],
        imageUrl: img.rods,
      },
      {
        id: "p2",
        nom: "Moulinet longue distance",
        categorie: "Carpe",
        prixJour: 10,
        note: 4.7,
        tags: ["Frein fluide", "Option dépôt"],
        imageUrl: img.reel,
      },
      {
        id: "p3",
        nom: "Kayak stable pour spots secrets",
        categorie: "Aventure",
        prixJour: 22,
        note: 4.9,
        tags: ["Gilet inclus", "Brief sécurité"],
        imageUrl: img.kayak,
      },
      {
        id: "p4",
        nom: "Combo leurres & tresses",
        categorie: "Essentiels",
        prixJour: 6,
        note: 4.6,
        tags: ["Sélection du mois", "Série limitée"],
        imageUrl: img.river,
      },
    ],
    []
  );

  const boutiques = useMemo<Boutique[]>(
    () => [
      {
        id: "b1",
        nom: "Atelier du Brochet",
        ville: "Annecy",
        delai: "Retrait express",
        imageUrl:
          "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1800&q=80",
      },
      {
        id: "b2",
        nom: "Rivage Pro Shop",
        ville: "Bordeaux",
        delai: "Livraison J+1",
        imageUrl:
          "https://images.unsplash.com/photo-1555529771-7888783a18d3?auto=format&fit=crop&w=1800&q=80",
      },
      {
        id: "b3",
        nom: "Les Appâts Modernes",
        ville: "Lyon",
        delai: "Dépôt sécurisé",
        imageUrl:
          "https://images.unsplash.com/photo-1520974735194-6e0e0b1b7985?auto=format&fit=crop&w=1800&q=80",
      },
    ],
    []
  );

  const avis = useMemo<Avis[]>(
    () => [
      {
        id: "a1",
        auteur: "Camille D.",
        role: "Pêche en rivière",
        note: 5,
        texte:
          "J’ai réservé un ensemble complet en 2 minutes. La sensation est digne d’une boutique haut de gamme, avec le côté pratique en plus.",
      },
      {
        id: "a2",
        auteur: "Nassim R.",
        role: "Spots carpe",
        note: 5,
        texte:
          "Le design est bluffant et la navigation super fluide. On a vraiment envie de scroller, découvrir, louer, repartir pêcher.",
      },
      {
        id: "a3",
        auteur: "Julie P.",
        role: "Week-ends aventure",
        note: 5,
        texte:
          "Cartes animées, micro-interactions, transitions douces… ça donne un effet waouh immédiat, même sur téléphone.",
      },
    ],
    []
  );

  const onMove = (e: React.MouseEvent) => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = clamp((e.clientX - r.left) / r.width, 0, 1);
    const y = clamp((e.clientY - r.top) / r.height, 0, 1);
    mx.set(x);
    my.set(y);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.4);
  };

  return (
    <div
      ref={rootRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="min-h-dvh bg-[#05070d] text-white selection:bg-[rgba(230,0,35,0.35)]"
      style={
        {
          ["--r" as any]: palette.rouge,
          ["--o" as any]: palette.orange,
          ["--g" as any]: palette.vert,
          ["--p" as any]: palette.rose,
        } as React.CSSProperties
      }
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Aller au contenu
      </a>

      <Header />

      <main id="contenu" className="relative">
        <section className="relative overflow-hidden pt-24 sm:pt-28">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ x: bgX, y: bgY }}
          >
            <div className="absolute -left-48 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,201,255,0.28),transparent_62%)] blur-2xl" />
            <div className="absolute -right-40 top-12 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(146,254,157,0.22),transparent_60%)] blur-2xl" />
            <div className="absolute left-1/2 top-[55%] h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(230,0,35,0.16),transparent_62%)] blur-3xl" />
          </motion.div>

          <motion.div
            className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-5 pb-14 sm:px-7 lg:grid-cols-12 lg:gap-10 lg:pb-20"
            style={{ y: heroY, scale: heroScale, filter: heroFilter }}
          >
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur"
              >
                <span className="relative inline-flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--r)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--r)]" />
                </span>
                Location d’équipements de pêche, version prototype
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
              >
                Rivage&nbsp;: louez du matériel premium, trouvez des boutiques, partez pêcher.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/75 sm:text-lg"
              >
                Une expérience inspirée des meilleures landing pages&nbsp;: transitions fluides, cartes
                vivantes, micro-interactions et parcours ultra rapide — sans friction, du choix au
                départ.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="#catalogue"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--r)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(230,0,35,0.24)] ring-1 ring-white/10"
                >
                  Explorer le catalogue
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                    <InlineSpark />
                  </span>
                </motion.a>
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="#boutiques"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/8"
                >
                  Voir les boutiques partenaires <InlineWave />
                </motion.a>
              </motion.div>

              <div className="mt-8 flex flex-wrap items-center gap-2">
                <Pill tone="fresh">Assurance incluse</Pill>
                <Pill tone="warm">Dépôt sécurisé</Pill>
                <Pill tone="neutral">Retrait express</Pill>
                <Pill tone="fresh">Support boutique</Pill>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatChip label="Réservation" value="60 s" hint="parcours simplifié" />
                <StatChip label="Disponibilité" value="24/7" hint="mise à jour instantanée" />
                <StatChip label="Boutiques" value="+120" hint="réseau en croissance" />
                <StatChip label="Note moyenne" value="4,9" hint="expérience premium" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.55)]"
              >
                <div className="absolute inset-0">
                  <img
                    src={img.hero}
                    alt="Pêche au lever du jour"
                    className="h-full w-full object-cover opacity-90"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,201,255,0.18),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(146,254,157,0.12),transparent_58%),linear-gradient(to_top,rgba(5,7,13,0.92),rgba(5,7,13,0.18))]" />
                </div>

                <div className="relative p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white/85">Suggestion du moment</div>
                      <div className="mt-1 text-2xl font-semibold tracking-[-0.02em]">
                        Pack “Rivière froide”
                      </div>
                      <div className="mt-2 text-sm text-white/70">
                        Canne + moulinet + leurres — prêt à partir, sans prise de tête.
                      </div>
                    </div>
                    <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-right backdrop-blur">
                      <div className="text-xs font-semibold text-white/70">À partir de</div>
                      <div className="text-lg font-semibold text-white">18 €</div>
                      <div className="text-xs text-white/60">par jour</div>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <GlowCard
                      title="Choisir"
                      desc="Filtres instantanés et catégories limpides."
                      badge="1"
                    />
                    <GlowCard
                      title="Réserver"
                      desc="Créneaux visuels, options claires, sécurité."
                      badge="2"
                    />
                    <GlowCard
                      title="Récupérer"
                      desc="Retrait boutique ou livraison selon l’offre."
                      badge="3"
                    />
                    <GlowCard title="Pêcher" desc="Un brief rapide, puis place au plaisir." badge="4" />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <Pill tone="warm">Zone humidité</Pill>
                    <Pill tone="fresh">Matériel contrôlé</Pill>
                    <Pill tone="neutral">Guides rapides</Pill>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <div className="relative border-y border-white/8 bg-white/3">
            <Marquee
              items={[
                "Départ express",
                "Packs prêts à pêcher",
                "Boutiques locales",
                "Matériel premium",
                "Retrait ou livraison",
                "Assurance incluse",
                "Parcours fluide",
              ]}
            />
          </div>
        </section>

        <section id="catalogue" className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-7">
          <SectionTitle
            eyebrow="Catalogue"
            title="Une sélection qui donne envie de cliquer."
            subtitle="Cartes vivantes, détails lisibles, et une hiérarchie pensée pour le mobile."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {produits.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={img.river}
              alt="Forêt et rivière"
              className="h-full w-full object-cover opacity-75"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,7,13,0.86),rgba(5,7,13,0.92))]" />
          </div>

          <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-7">
            <SectionTitle
              eyebrow="Expérience"
              title="Un prototype qui se vend tout seul."
              subtitle="Pensé pour convaincre boutiques et utilisateurs avec une sensation premium immédiate."
              align="left"
            />

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
              >
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-7">
                  <div className="absolute inset-0 opacity-80">
                    <div className="absolute -left-24 -top-28 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,111,0,0.25),transparent_65%)] blur-2xl" />
                    <div className="absolute -right-28 top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(76,175,80,0.22),transparent_62%)] blur-3xl" />
                  </div>
                  <div className="relative">
                    <div className="text-sm font-semibold text-white/80">Parcours utilisateur</div>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                      Du scroll au départ, tout est “snap” et agréable.
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                      Les sections se dévoilent avec des transitions douces, les cartes réagissent au
                      survol, et chaque élément renforce l’envie de louer — sans surcharge ni jargon.
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <GlowCard title="Recherche visuelle" desc="Packs, catégories, tags lisibles." />
                      <GlowCard title="Réassurance" desc="Dépôt, assurance, contrôle matériel." />
                      <GlowCard title="Confiance boutique" desc="Fiches partenaires et délais clairs." />
                      <GlowCard title="Mobile first" desc="Grilles et textes calibrés pour le pouce." />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5"
              >
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white/80">Ambiance</div>
                      <div className="mt-2 text-xl font-semibold tracking-[-0.02em]">
                        Une esthétique e-commerce, version outdoor.
                      </div>
                      <div className="mt-3 text-sm text-white/70">
                        Contrasté, immersif, avec des accents vifs pour guider l’œil.
                      </div>
                    </div>
                    <div className="h-11 w-11 rounded-2xl bg-[linear-gradient(135deg,#00C9FF,#92FE9D)] shadow-[0_18px_50px_rgba(0,201,255,0.20)]" />
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <div className="flex items-center justify-between text-xs text-white/60">
                        <span>Fluidité</span>
                        <span>Très élevée</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "86%" }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                          className="h-2 rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <div className="flex items-center justify-between text-xs text-white/60">
                        <span>Réassurance</span>
                        <span>Premium</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "92%" }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                          className="h-2 rounded-full bg-[linear-gradient(90deg,rgba(230,0,35,0.95),rgba(255,111,0,0.92))]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <div className="flex items-center justify-between text-xs text-white/60">
                        <span>Mobile</span>
                        <span>Optimisé</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "90%" }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                          className="h-2 rounded-full bg-[linear-gradient(90deg,rgba(76,175,80,0.95),rgba(255,192,203,0.75))]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="boutiques" className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-7">
          <SectionTitle
            eyebrow="Réseau"
            title="Des boutiques partenaires, une expérience unifiée."
            subtitle="Chaque fiche est lisible, rassurante, et met en scène le service."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {boutiques.map((b, idx) => (
              <motion.article
                key={b.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5"
              >
                <div className="relative h-44 overflow-hidden sm:h-48">
                  <img
                    src={b.imageUrl}
                    alt={`Boutique ${b.nom}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,7,13,0.95),rgba(5,7,13,0.05))]" />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-lg font-semibold tracking-[-0.02em]">{b.nom}</div>
                      <div className="mt-1 text-sm text-white/70">{b.ville}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 backdrop-blur">
                      {b.delai}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Pill tone="neutral">Matériel contrôlé</Pill>
                    <Pill tone="fresh">Conseils</Pill>
                    <Pill tone="warm">Options flex</Pill>
                  </div>

                  <motion.div
                    whileHover={{ y: -1 }}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/85"
                  >
                    Découvrir la sélection
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      <InlineSpark />
                    </span>
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="relative mx-auto w-full max-w-6xl px-5 pb-16 sm:px-7">
          <SectionTitle
            eyebrow="Avis"
            title="Une sensation premium, même en démo."
            subtitle="Tout est mocké, mais l’émotion est réelle : fluide, moderne, impactant."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {avis.map((a, idx) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-6"
              >
                <div className="absolute -left-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle_at_center,rgba(230,0,35,0.16),transparent_68%)] blur-2xl" />
                <div className="absolute -right-16 top-20 h-44 w-44 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,201,255,0.14),transparent_70%)] blur-2xl" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white/85">{a.auteur}</div>
                      <div className="mt-1 text-xs text-white/60">{a.role}</div>
                    </div>
                    <div className="inline-flex items-center gap-1 rounded-2xl border border-white/10 bg-black/25 px-3 py-2 text-xs font-semibold text-white/80">
                      <span className="text-[var(--o)]">★</span>
                      {a.note.toFixed(1)}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/72">{a.texte}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden pb-16">
          <div className="absolute inset-0">
            <img
              src={img.shop}
              alt="Boutique extérieure"
              className="h-full w-full object-cover opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(230,0,35,0.20),transparent_60%),radial-gradient(circle_at_80%_60%,rgba(146,254,157,0.16),transparent_58%),linear-gradient(to_top,rgba(5,7,13,0.94),rgba(5,7,13,0.40))]" />
          </div>

          <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-10"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="text-sm font-semibold text-white/80">Appel à l’action</div>
                  <h2 className="mt-2 text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                    Donnez envie aux boutiques de rejoindre le réseau.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/72 sm:text-base">
                    Une vitrine claire, un parcours ultra fluide et des éléments de réassurance pour
                    transformer l’intérêt en adhésion.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    href="#catalogue"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] px-5 py-3 text-sm font-semibold text-black shadow-[0_18px_60px_rgba(0,201,255,0.18)]"
                  >
                    Voir la démo du parcours
                    <InlineSpark />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    href="#boutiques"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-black/25 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-black/35"
                  >
                    Explorer le réseau <InlineWave />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

