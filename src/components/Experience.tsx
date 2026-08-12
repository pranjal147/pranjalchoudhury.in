import { education, experience } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { AnimatedGroup } from "./motion-primitives/animated-group";
import { DecryptedText } from "./react-bits/decrypted-text";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="03" label="Experience" />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="Where I've shipped." />
        </h2>

        <AnimatedGroup className="mt-16 space-y-px overflow-hidden rounded-2xl border border-border bg-border">
          {experience.map((e) => (
            <div
              key={`${e.org}-${e.role}`}
              className="bg-background p-8 transition-colors hover:bg-surface-hover sm:p-10"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {e.status}
                  </div>
                  <h3 className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">
                    {e.role}
                  </h3>
                  <div className="mt-1 text-sm text-muted">
                    {e.org} · {e.meta}
                  </div>
                </div>
                <div className="font-mono text-sm text-muted">{e.period}</div>
              </div>

              <ul className="mt-6 space-y-3">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="bg-background p-8 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Education
                </div>
                <h3 className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">
                  {education.degree}
                </h3>
                <div className="mt-1 text-sm text-muted">
                  {education.org} · {education.meta}
                </div>
              </div>
              <div className="font-mono text-sm text-muted">{education.period}</div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </AnimatedGroup>
      </div>
    </section>
  );
}
