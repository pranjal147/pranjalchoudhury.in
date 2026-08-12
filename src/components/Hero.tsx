"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { heroStats, profile } from "@/lib/data";
import { NeuralBackground } from "./NeuralBackground";
import { TextPressure } from "./react-bits/text-pressure";
import { Lanyard } from "./react-bits/lanyard";
import { Magnetic } from "./motion-primitives/magnetic";
import { GlowEffect } from "./motion-primitives/glow-effect";
import { AnimatedGroup } from "./motion-primitives/animated-group";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.7 } });
      tl.from(".hero-badge", { opacity: 0, y: -10 })
        .from(".hero-name span", { opacity: 0, y: 28, stagger: 0.018 }, "-=0.4")
        .from(".hero-role", { opacity: 0, y: 14 }, "-=0.35")
        .from(".hero-tagline", { opacity: 0, y: 14 }, "-=0.4")
        .from(".hero-cta", { opacity: 0, y: 14 }, "-=0.4");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24"
    >
      <NeuralBackground />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent)]" />

      <div className="absolute right-6 top-16 hidden sm:right-10 sm:top-20 md:block">
        <Lanyard label="PC" role="Open to work" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="hero-badge mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Open to forward-deployed & AI engineering roles · {profile.location}
        </div>

        <h1 className="hero-name text-balance">
          <TextPressure
            text={profile.name}
            className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          />
        </h1>

        <div className="hero-role relative mt-4 h-8 overflow-hidden sm:h-10 md:h-12">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-0 flex items-center whitespace-nowrap font-mono text-lg leading-none font-medium text-accent sm:text-2xl md:text-3xl"
            >
              {profile.roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="hero-tagline mt-6 max-w-2xl text-balance text-lg text-muted sm:text-xl">
          {profile.tagline}
        </p>

        <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
          <Magnetic strength={0.35} range={70}>
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-sm uppercase tracking-wider text-background transition-opacity hover:opacity-90"
            >
              <span className="absolute -inset-1 -z-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-60">
                <GlowEffect className="inset-0 rounded-full" duration={4} />
              </span>
              See my work
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Magnetic>
          <Magnetic strength={0.3} range={60}>
            <a
              href="#contact"
              className="rounded-full border border-border px-6 py-3 font-mono text-sm uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Contact
            </a>
          </Magnetic>
        </div>

        <AnimatedGroup className="mt-20 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3">
          {heroStats.map((s) => (
            <div key={s.label}>
              <div className="font-mono text-3xl font-semibold text-foreground sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
