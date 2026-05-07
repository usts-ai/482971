import React from "react";
import { motion } from "framer-motion";

function SocialLink({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/85 backdrop-blur transition hover:bg-white/8"
    >
      <span className="transition-transform duration-300 group-hover:scale-[1.06]">{children}</span>
    </motion.a>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-black/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-7">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#00C9FF,#92FE9D)] shadow-[0_14px_40px_rgba(0,201,255,0.14)]">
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
                <div className="text-[11px] font-semibold text-white/55">Prototype e-commerce</div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
              Démo visuelle pour une plateforme de location d’équipements de pêche, inspirée des
              interfaces modernes et primées.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
                Mentions légales (mock)
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
                Confidentialité (mock)
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
                Cookies (mock)
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              <div>
                <div className="text-sm font-semibold text-white/80">Découvrir</div>
                <div className="mt-3 flex flex-col gap-2 text-sm text-white/65">
                  <a className="transition hover:text-white" href="#catalogue">
                    Catalogue
                  </a>
                  <a className="transition hover:text-white" href="#boutiques">
                    Boutiques
                  </a>
                  <a className="transition hover:text-white" href="#contenu">
                    Retour en haut
                  </a>
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold text-white/80">Pour les boutiques</div>
                <div className="mt-3 flex flex-col gap-2 text-sm text-white/65">
                  <span className="cursor-default">Onboarding (mock)</span>
                  <span className="cursor-default">Gestion annonces (mock)</span>
                  <span className="cursor-default">Paiements (mock)</span>
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-sm font-semibold text-white/80">Réseaux</div>
                <div className="mt-3 flex items-center gap-2">
                  <SocialLink label="Instagram" href="#reseaux">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M17.5 6.6h.01"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </SocialLink>
                  <SocialLink label="X" href="#reseaux">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M6 18L18 6M9 6h9v9"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </SocialLink>
                  <SocialLink label="YouTube" href="#reseaux">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M10 15V9l6 3-6 3Z"
                        fill="currentColor"
                        opacity="0.9"
                      />
                      <path
                        d="M21 12c0 4-1 6-9 6S3 16 3 12s1-6 9-6 9 2 9 6Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </SocialLink>
                </div>
                <div className="mt-4 text-xs text-white/55">
                  Liens visuels uniquement, sans navigation externe.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row sm:items-center">
          <div className="text-xs font-semibold text-white/55">
            © {new Date().getFullYear()} Rivage — Démo frontend.
          </div>
          <div className="text-xs text-white/45">
            Images&nbsp;: Unsplash, usage HTTPS. Contenu&nbsp;: mock.
          </div>
        </div>
      </div>
    </footer>
  );
}

