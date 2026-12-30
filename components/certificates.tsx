"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { Certification } from "@/data/site";

const sizes = "(min-width: 900px) 740px, 100vw";
const SLATS = 10;
/** Last slat's delay plus its turn; must match .leaf in globals.css. */
const TURN_MS = 1450;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A billboard of upright slats. Each has two sides, and they turn one after another to show the next certificate. */
export function Certificates({ items }: { items: Certification[] }) {
  const root = useRef<HTMLDivElement>(null);
  // Certificate on each side of the slats; -1 is the plain cover.
  const [faces, setFaces] = useState([0, -1]);
  const [turn, setTurn] = useState(0);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(items.length > 1);
  const [changed, setChanged] = useState(false);
  const [still, setStill] = useState(true);
  const board = useRef({ turn: 0, busy: false, queued: -1 });
  const many = items.length > 1;
  const shown = faces[Math.abs(turn % 2)];

  const spin = async (by: number) => {
    board.current.turn += by;
    setStill(false);
    setTurn(board.current.turn);
    await wait(reducedMotion() ? 0 : TURN_MS);
    setStill(true);
  };

  const show = async (i: number) => {
    const state = board.current;
    setCurrent(i);
    setChanged(true);
    if (state.busy) {
      state.queued = i;
      return;
    }
    state.busy = true;
    for (let next = i; next >= 0; ) {
      state.queued = -1;
      const hidden = state.turn & 1 ? 0 : 1;
      const image = next;
      setFaces((old) => old.map((face, side) => (side === hidden ? image : face)));
      // Turn only once the new picture is ready, so no slat comes round empty.
      await wait(50);
      const img = root.current?.querySelector<HTMLImageElement>(`.face:nth-child(${hidden + 1}) img`);
      await Promise.race([img?.decode().catch(() => {}), wait(1500)]);
      await spin(1);
      next = state.queued === image ? -1 : state.queued;
    }
    state.busy = false;
  };

  const onBoardClick = async () => {
    if (many) return show((current + 1) % items.length);
    if (board.current.busy) return;
    board.current.busy = true;
    await spin(2);
    board.current.busy = false;
  };

  // The board starts on its cover and turns to the first certificate when it is reached.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reducedMotion()) {
      setPlaying(false);
      return;
    }
    const state = board.current;
    let settle = 0;
    if (el.getBoundingClientRect().top > innerHeight) {
      state.turn = -1;
      setTurn(-1);
      setStill(false);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.toggleAttribute("data-seen", entry.isIntersecting);
        if (entry.isIntersecting && state.turn < 0) {
          state.turn = 0;
          state.busy = true;
          setTurn(0);
          settle = window.setTimeout(() => {
            state.busy = false;
            setStill(true);
          }, TURN_MS);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el.querySelector(".board")!);
    return () => {
      observer.disconnect();
      clearTimeout(settle);
      state.busy = false;
    };
  }, []);

  return (
    <div ref={root} className="certs" data-playing={(many && playing) || undefined} data-changed={changed || undefined}>
      {/* Clicking is a shortcut for the mouse; the buttons below do the same for everyone. */}
      <div className="board" role="img" aria-label={`Certificate: ${items[current].title}, ${items[current].issuer}`} onClick={onBoardClick}>
        {Array.from({ length: SLATS }, (_, slat) => (
          <div key={slat} className="slat" style={{ "--i": slat } as CSSProperties}>
            <div className="leaf" style={{ transform: `rotateY(${turn * 180}deg)` }}>
              {faces.map((face, side) => (
                <div key={side} className="face">
                  {face >= 0 && <Image src={items[face].image} alt="" width={800} height={565} sizes={sizes} />}
                </div>
              ))}
            </div>
          </div>
        ))}
        {/* One uncut picture lies over the slats while they rest, so the joins never cut through the text. */}
        {still && shown >= 0 && <Image className="sheet" src={items[shown].image} alt="" width={800} height={565} sizes={sizes} />}
      </div>

      <div className="cert-info">
        {items.map((item, i) => (
          <article key={item.title} className="cert" data-on={i === current || undefined}>
            <h3>{item.title}</h3>
            <p className="cert-from"><strong>{item.issuer}</strong>{item.date && <span className="muted">{item.date}</span>}</p>
            <p className="muted">{item.detail}</p>
          </article>
        ))}
      </div>

      {many && (
        <div className="cert-nav">
          <button className="icon-btn" type="button" aria-label={playing ? "Stop changing certificates" : "Change certificates automatically"} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
          </button>
          <ul>
            {items.map((item, i) => (
              <li key={item.title}>
                <button type="button" aria-current={i === current || undefined} onClick={() => show(i)}>
                  {item.short ?? item.title}
                  {/* This line fills while the certificate is shown; the board turns when it is full. */}
                  <span className="cert-time" onAnimationEnd={() => show((i + 1) % items.length)} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
