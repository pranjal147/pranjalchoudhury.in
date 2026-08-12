import { achievements } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { AnimatedGroup } from "./motion-primitives/animated-group";
import { DecryptedText } from "./react-bits/decrypted-text";

export function Achievements() {
  return (
    <section className="border-t border-border px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="06" label="Recognition" />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="Achievements & recognition." />
        </h2>

        <AnimatedGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <div
              key={a.title}
              className="bg-background p-8 transition-colors hover:bg-surface-hover"
            >
              <h3 className="text-base font-medium tracking-tight">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">{a.detail}</p>
            </div>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
