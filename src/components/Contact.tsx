"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/data";
import { DecryptedText } from "./react-bits/decrypted-text";
import { ParticleTypography } from "./react-bits/particle-typography";
import { Magnetic } from "./motion-primitives/magnetic";
import { GlowEffect } from "./motion-primitives/glow-effect";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        opacity: 0,
        y: 24,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-border px-6 py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_100%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent)]" />

      <div className="relative mx-auto max-w-6xl text-center">
        <div className="contact-reveal mx-auto flex w-fit items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-8 bg-accent/60" />
          07 — Contact
          <span className="h-px w-8 bg-accent/60" />
        </div>

        <h2 className="contact-reveal mx-auto mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          <DecryptedText text="Building AI systems that need to work in production?" />
        </h2>
        <p className="contact-reveal mx-auto mt-4 max-w-xl text-muted">
          Open to AI engineering, ML engineering, and forward-deployed roles. Reach out
          directly or find me on GitHub / LinkedIn.
        </p>

        <ParticleTypography
          text="SHIP IT"
          fontSize={56}
          particleGap={3}
          className="contact-reveal mx-auto mt-8 max-w-md opacity-90"
        />

        <div className="contact-reveal mt-4 flex flex-wrap items-center justify-center gap-4">
          <Magnetic strength={0.3} range={80}>
            <a
              href={`mailto:${profile.email}`}
              className="group relative inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-sm uppercase tracking-wider text-background transition-opacity hover:opacity-90"
            >
              <span className="absolute -inset-1 -z-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-60">
                <GlowEffect className="inset-0 rounded-full" duration={4} />
              </span>
              <Mail size={16} />
              {profile.email}
            </a>
          </Magnetic>
        </div>

        <div className="contact-reveal mt-8 flex items-center justify-center gap-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <FaGithub size={18} /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <FaLinkedin size={18} /> LinkedIn
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            Resume <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
