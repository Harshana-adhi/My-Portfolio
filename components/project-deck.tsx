"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Pointer } from "lucide-react";
import { glideTo } from "@/components/smooth-scroll";

// Must match the deck media query in globals.css. Everyone else gets a plain list.
const deckQuery = "(scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-width: 360px) and (min-height: 640px)";

/** Each card rests for a while, then turns quickly to the next. */
const settle = (p: number) => {
  const k = Math.floor(p);
  const t = Math.min(Math.max((p - k - 0.2) / 0.6, 0), 1);
  return k + t * t * (3 - 2 * t);
};

/** A pinned wheel of cards turned by page scroll. Children are the <li> cards. */
export function ProjectDeck({ titles, children }: { titles: string[]; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const goTo = useRef<(i: number) => void>(() => {});
  const count = titles.length;

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const stage = root.querySelector<HTMLElement>(".deck-stage")!;
    const cards = [...root.querySelectorAll<HTMLElement>(".project")];
    const dots = [...root.querySelectorAll<HTMLElement>(".deck-rail button")];
    const media = matchMedia(deckQuery);
    let shown = -1;
    let front = -1;
    let frame = 0;

    const travel = () => root.offsetHeight - stage.offsetHeight;
    const target = () => Math.min(Math.max(-root.getBoundingClientRect().top / travel(), 0), 1) * (count - 1);

    const draw = () => {
      const position = settle(shown);
      const height = cards[0].offsetHeight;
      const peek = innerWidth < 700 ? 26 : 52;
      cards.forEach((card, i) => {
        const d = i - position;
        const a = Math.abs(d);
        // Neighbours swing clear of each other mid-turn, so they never cut through.
        const swing = a < 1 ? Math.sin(Math.PI * a) : 0;
        const y = d * (height * 0.09 + peek) + Math.sign(d) * swing * height * 0.52;
        card.style.transform = `translateY(${y}px) rotateX(${-d * 7 - Math.sign(d) * swing * 16}deg) rotateZ(${Math.sign(d) * swing * 5}deg) scale(${Math.max(1 - a * 0.18, 0.4)})`;
        // Dimmed rather than see-through, so cards never show through each other.
        card.style.filter = a < 0.01 ? "" : `brightness(${1 - Math.min(a, 2) * 0.28})`;
        card.style.opacity = String(Math.min(Math.max(2.6 - a, 0) / 0.6, 1));
        card.style.visibility = a > 2.6 ? "hidden" : "visible";
        card.style.zIndex = String(100 - Math.round(a * 10));
      });
      root.style.setProperty("--progress", String(position / (count - 1)));
      const next = Math.round(position);
      if (next === front) return;
      front = next;
      root.style.setProperty("--front", String(front));
      root.toggleAttribute("data-moved", front > 0);
      cards.forEach((card, i) => {
        card.toggleAttribute("data-front", i === front);
        if (i !== front) card.querySelector("details")?.removeAttribute("open");
      });
      dots.forEach((dot, i) => (i === front ? dot.setAttribute("aria-current", "true") : dot.removeAttribute("aria-current")));
    };

    const tick = () => {
      const gap = target() - shown;
      // Ease towards the scroll position, so mouse-wheel steps look smooth.
      shown = Math.abs(gap) < 0.001 ? target() : shown + gap * 0.16;
      draw();
      frame = shown === target() ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (media.matches && !frame) frame = requestAnimationFrame(tick);
    };
    const setup = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      front = -1;
      if (media.matches) {
        shown = target();
        draw();
      } else {
        cards.forEach((card) => card.removeAttribute("style"));
      }
    };

    goTo.current = (i) => {
      if (!media.matches) return;
      glideTo(root.getBoundingClientRect().top + scrollY + (travel() * i) / (count - 1));
    };
    const cardIndex = (event: Event) => cards.indexOf((event.target as HTMLElement).closest<HTMLElement>(".project")!);
    // A click on the front card turns to the next one, starting over after the last.
    // A click on a card waiting behind brings it forward instead of opening its links.
    const onClick = (event: MouseEvent) => {
      const i = cardIndex(event);
      if (!media.matches || i < 0 || event.detail === 0) return;
      if (i === front) {
        const busy = (event.target as HTMLElement).closest("a, details") || getSelection()?.toString();
        if (!busy) goTo.current((front + 1) % count);
        return;
      }
      event.preventDefault();
      goTo.current(i);
    };
    const onFocus = (event: FocusEvent) => {
      const i = cardIndex(event);
      if (i >= 0 && i !== front && (event.target as HTMLElement).matches(":focus-visible")) goTo.current(i);
    };

    setup();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", setup);
    media.addEventListener("change", setup);
    root.addEventListener("click", onClick);
    root.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", wake);
      removeEventListener("resize", setup);
      media.removeEventListener("change", setup);
      root.removeEventListener("click", onClick);
      root.removeEventListener("focusin", onFocus);
    };
  }, [count]);

  return (
    <div ref={track} className="deck" style={{ "--count": count } as CSSProperties}>
      <div className="deck-stage">
        <svg className="deck-ribbon" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path pathLength={1} d="M-80 640C140 760 420 700 400 480S120 240 250 130s420 40 560 250 260 380 420 260 40-420 160-520 160-40 220 20" />
        </svg>
        <div className="wrap deck-layout">
          <div className="deck-head">
            <h2>Projects</h2>
            <p className="deck-count" aria-hidden>
              <span className="deck-digits"><span>{titles.map((title, i) => <span key={title}>{String(i + 1).padStart(2, "0")}</span>)}</span></span>
              <span className="muted">/{String(count).padStart(2, "0")}</span>
            </p>
            <ol className="deck-rail">
              {titles.map((title, i) => (
                <li key={title}><button type="button" aria-label={`Show ${title}`} onClick={() => goTo.current(i)}><span>{title}</span></button></li>
              ))}
            </ol>
          </div>
          <ul className="projects">{children}</ul>
          <p className="deck-hint">
            <Pointer size={16} aria-hidden />
            <span className="for-mouse">Scroll or click a card to explore</span>
            <span className="for-touch">Swipe or tap a card to explore</span>
          </p>
        </div>
        <svg width="0" height="0" className="absolute" aria-hidden>
          <clipPath id="wave-side" clipPathUnits="objectBoundingBox"><path d="M.1 0C-.03 .16 .15 .3 .07 .5S.14 .82 .02 1H1V0Z" /></clipPath>
          <clipPath id="wave-under" clipPathUnits="objectBoundingBox"><path d="M0 0H1V.9C.82 1.04 .66 .82 .46 .92S.16 .86 0 .97Z" /></clipPath>
        </svg>
      </div>
    </div>
  );
}
