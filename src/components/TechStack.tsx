"use client";

import { techStack } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { TechIcon } from "./TechIcon";
import { InView } from "./motion-primitives/in-view";
import { InfiniteMenu } from "./react-bits/infinite-menu";
import { DecryptedText } from "./react-bits/decrypted-text";

const categories = Object.entries(techStack);

export function TechStack() {
  return (
    <section id="skills" className="border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="06" label="Stack" />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="Tools I reach for." />
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Drag any row, or just let it run — hover to pause.
        </p>
      </div>

      <div className="mt-14 space-y-10">
        {categories.map(([category, items], rowIndex) => (
          <InView key={category} className="space-y-3">
            <div className="mx-auto max-w-6xl px-6 font-mono text-xs uppercase tracking-widest text-accent">
              {category}
            </div>
            <InfiniteMenu
              speed={rowIndex % 2 === 0 ? 34 : 26}
              className="mask-fade-x"
              itemClassName="shrink-0"
              items={items.map((item) => ({
                id: item.name,
                content: (
                  <div className="group flex w-[128px] flex-col items-center gap-3 rounded-xl border border-border bg-surface px-4 py-5 transition-colors hover:border-accent/60 hover:bg-surface-hover">
                    <div className="flex h-9 items-center justify-center text-foreground/80 transition-colors group-hover:text-accent">
                      <TechIcon iconKey={item.icon} size={28} />
                    </div>
                    <span className="text-center text-xs leading-tight text-muted">
                      {item.name}
                    </span>
                  </div>
                ),
              }))}
            />
          </InView>
        ))}
      </div>
    </section>
  );
}
