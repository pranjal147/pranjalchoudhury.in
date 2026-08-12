"use client";

import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { AnimatedGroup } from "./motion-primitives/animated-group";
import { BorderTrail } from "./motion-primitives/border-trail";
import { DecryptedText } from "./react-bits/decrypted-text";

const fields: { key: "problem" | "built" | "scale" | "impact"; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "built", label: "Built" },
  { key: "scale", label: "Scale" },
  { key: "impact", label: "Impact" },
];

export function Projects() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="projects" className="border-t border-border px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="04" label="Projects" />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="Selected work." />
        </h2>

        <AnimatedGroup className="mt-16 flex flex-col gap-6">
          {projects.map((p) => {
            const Card = (
              <div
                onMouseEnter={() => setHovered(p.name)}
                onMouseLeave={() => setHovered(null)}
                className="group relative rounded-2xl border border-border p-8 transition-colors hover:border-accent/60 sm:p-10"
              >
                {hovered === p.name && <BorderTrail size={40} duration={4} />}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      {p.category}
                    </div>
                    <h3 className="mt-2 text-2xl font-medium tracking-tight">{p.name}</h3>
                  </div>
                  {p.link ? (
                    <ArrowUpRight
                      size={22}
                      className="shrink-0 text-muted transition-colors group-hover:text-accent"
                    />
                  ) : (
                    <Sparkles size={20} className="shrink-0 text-muted/40" />
                  )}
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {fields.map(({ key, label }) => (
                    <div key={key}>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
                        {label}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p[key]}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );

            return p.link ? (
              <a key={p.name} href={p.link} target="_blank" rel="noreferrer" className="block">
                {Card}
              </a>
            ) : (
              <div key={p.name}>{Card}</div>
            );
          })}
        </AnimatedGroup>
      </div>
    </section>
  );
}
