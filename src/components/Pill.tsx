import React from "react";

type Tone = "fresh" | "warm" | "neutral";

const toneToClass: Record<Tone, string> = {
  fresh: "border-[rgba(146,254,157,0.28)] bg-[rgba(146,254,157,0.10)] text-[rgba(200,255,218,0.92)]",
  warm: "border-[rgba(255,111,0,0.26)] bg-[rgba(255,111,0,0.10)] text-[rgba(255,210,170,0.92)]",
  neutral: "border-white/12 bg-white/5 text-white/80",
};

export function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur",
        toneToClass[tone],
      ].join(" ")}
    >
      {children}
    </span>
  );
}

