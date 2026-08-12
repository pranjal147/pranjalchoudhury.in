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

        <AnimatedGroup className="mt-10 flex flex-wrap gap-2">
          {depthLadder.map((step) => {
            const isLoopOrHarness =
              step.layer === "Loop engineering" || step.layer === "Harness engineering";
            return (
              <span
                key={step.layer}
                className={
                  "rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest " +
                  (isLoopOrHarness
                    ? "border-accent text-accent"
                    : "border-border text-muted")
                }
              >
                {step.layer}
              </span>
            );
          })}
        </AnimatedGroup>
      </div>
    </section>
  );
}
