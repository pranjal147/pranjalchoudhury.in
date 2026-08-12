import { capabilities } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { AnimatedGroup } from "./motion-primitives/animated-group";
import { DecryptedText } from "./react-bits/decrypted-text";

export function Capabilities() {
  return (
    <section id="work" className="border-t border-border px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02" label="Capabilities" />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="What I build." />
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Systems that don&apos;t need a human watching them — from code delivery to
          model serving to data migration.
        </p>

        <AnimatedGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {capabilities.map((c) => (
            <div
              key={c.index}
              className="group bg-background p-8 transition-colors hover:bg-surface-hover sm:p-10"
            >
              <div className="font-mono text-xs text-muted">{c.index}</div>
              <h3 className="mt-4 text-2xl font-medium tracking-tight">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.description}</p>
              <div className="mt-6 flex items-baseline gap-2 border-t border-border pt-4">
                <span className="font-mono text-2xl font-semibold text-accent transition-transform group-hover:scale-110">
                  {c.stat.value}
                </span>
                <span className="text-xs text-muted">{c.stat.label}</span>
              </div>
            </div>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
