"use client";

import { useEffect, useRef, useState } from "react";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function RotatingRole({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    // 2s hold plus the 500ms transition.
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2500);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <p className="role">
      <span className="sr-only">{roles.join(", ")}</span>
      {roles.map((role, i) => (
        <span key={role} aria-hidden data-on={i === index || undefined}>{role}</span>
      ))}
    </p>
  );
}

/** Server renders the final number; it counts up once on first view. */
export function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 900, 1);
        el.textContent = String(Math.round(to * t));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(to);
    };
  }, [to]);

  return <strong ref={ref}>{to}</strong>;
}

// Blocks that fade up as they are reached. None of them carry a nav anchor id, so scrolling to a section stays exact.
const revealTargets =
  "#about > h2, .about-copy, .about-tile, #services > h2, .service, #skills > h2, .skill-areas, .skill, #toolkit h2, .tool-group, #projects .all, .journey h2, .journey-intro, .entry, .moments, #certifications > h2, .cert-info, .cert-nav, .shout, .shout-note, .contact-grid > *";

export function ScrollReveal() {
  useEffect(() => {
    if (reducedMotion()) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter((entry) => entry.isIntersecting);
        arriving.forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          // Blocks arriving together follow one another.
          el.style.animationDelay = `${i * Math.min(120, 700 / arriving.length)}ms`;
          el.classList.replace("reveal-wait", "reveal-in");
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    // Only hide what is still below the screen, so nothing visible blinks.
    const waiting = [...document.querySelectorAll<HTMLElement>(revealTargets)].filter((el) => el.getBoundingClientRect().top > innerHeight);
    waiting.forEach((el) => {
      el.classList.add("reveal-wait");
      observer.observe(el);
    });
    // The looping service animations only run while they can be seen.
    const services = document.querySelector<HTMLElement>(".services");
    const seen = new IntersectionObserver(([entry]) => services?.toggleAttribute("data-seen", entry.isIntersecting));
    if (services) seen.observe(services);
    return () => {
      observer.disconnect();
      seen.disconnect();
      waiting.forEach((el) => el.classList.remove("reveal-wait"));
    };
  }, []);

  return null;
}
