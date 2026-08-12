import { techStack } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { TechIcon } from "./TechIcon";
import { InView } from "./motion-primitives/in-view";
import { DecryptedText } from "./react-bits/decrypted-text";

const categories = Object.entries(techStack);

export function TechStack() {
  return (
    <section id="skills" className="border-t border-border px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="05" label="Stack" />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="Tools I reach for." />
        </h2>

        <div className="mt-14 space-y-10">
          {categories.map(([category, items]) => (
            <InView key={category} className="space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-accent">
                {category}
              </div>
              <div className="flex flex-wrap gap-3">
                {items.map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 transition-colors hover:border-accent/60 hover:bg-surface-hover"
                  >
                    <TechIcon
                      iconKey={item.icon}
                      size={16}
                      className="text-foreground/70 transition-colors group-hover:text-accent"
                    />
                    <span className="text-xs text-muted">{item.name}</span>
                  </div>
                ))}
              </div>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
