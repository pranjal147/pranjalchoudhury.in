import { process } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { AnimatedGroup } from "./motion-primitives/animated-group";
import { DecryptedText } from "./react-bits/decrypted-text";

export function Process() {
  return (
    <section className="border-t border-border px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02" label="Process" />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="Understand. Build. Ship." />
        </h2>

        <AnimatedGroup className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          {process.map((p, i) => (
            <div key={p.index} className="relative">
              <div className="font-mono text-6xl font-semibold text-border">{p.index}</div>
              <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
              {i < process.length - 1 && (
                <div className="mt-8 hidden h-px w-full bg-border md:block" />
              )}
            </div>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
