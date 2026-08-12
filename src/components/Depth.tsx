import { depthLadder, depthStatement } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { AnimatedGroup } from "./motion-primitives/animated-group";
import { DecryptedText } from "./react-bits/decrypted-text";
import { MagnetLines } from "./react-bits/magnet-lines";

export function Depth() {
  return (
    <section className="relative overflow-hidden border-t border-border px-6 py-28">
      <div className="pointer-events-none absolute -right-24 top-0 hidden h-[420px] w-[420px] opacity-[0.35] lg:block">
        <MagnetLines rows={10} cols={10} lineHeight="10px" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionLabel index="01" label={depthStatement.kicker} />
        <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text={depthStatement.heading} />
        </h2>
        <p className="mt-4 max-w-2xl text-balance text-muted">{depthStatement.body}</p>

        <div className="relative mt-16">
          <div className="absolute top-0 bottom-0 left-[15px] w-px bg-border sm:left-[19px]" />

          <AnimatedGroup className="space-y-0">
            {depthLadder.map((step, i) => {
              const isLoopOrHarness =
                step.layer === "Loop engineering" || step.layer === "Harness engineering";
              return (
                <div key={step.layer} className="relative flex gap-6 py-6 sm:gap-10">
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center sm:h-10 sm:w-10">
                    <span
                      className={
                        "flex h-3 w-3 shrink-0 rounded-full border-2 " +
                        (isLoopOrHarness
                          ? "border-accent bg-accent"
                          : "border-border bg-background")
                      }
                    />
                  </div>

                  <div className="flex-1 pb-2">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span
                        className={
                          "font-mono text-xs uppercase tracking-widest " +
                          (isLoopOrHarness ? "text-accent" : "text-muted")
                        }
                      >
                        {String(i + 1).padStart(2, "0")} · {step.layer}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </AnimatedGroup>
        </div>
      </div>
    </section>
  );
}
