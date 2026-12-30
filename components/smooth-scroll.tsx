"use client";

import { useEffect } from "react";

/** Mouse wheel speed: 1 is the browser's own, lower is slower. */
const WHEEL_SPEED = 0.6;
/** How softly the page follows the wheel, in ms. Higher is softer. */
const WHEEL_EASE = 130;
/** How long a glide to a section or project card takes, in ms: short hops use the first, long ones the second. */
const GLIDE_MS = [1100, 2200];

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
const clamp = (y: number) => Math.min(Math.max(y, 0), maxScroll());

let frame = 0;
let position = 0;
let target = 0;
/** Whether the page is following the wheel, rather than gliding to a place. */
let wheeling = false;

const moveTo = (y: number) => {
  position = y;
  scrollTo({ top: y, behavior: "instant" });
};
const stop = () => {
  cancelAnimationFrame(frame);
  frame = 0;
  wheeling = false;
};
// The scrollbar or another script has moved the page, so let go of it.
const takenOver = () => Math.abs(scrollY - position) > 3;

/** Scrolls to a position at an even, unhurried pace. */
export function glideTo(top: number) {
  stop();
  const to = clamp(top);
  if (reducedMotion()) return scrollTo({ top: to, behavior: "instant" });
  const from = scrollY;
  const screens = Math.abs(to - from) / innerHeight;
  const ms = Math.min(GLIDE_MS[0] + screens * 220, GLIDE_MS[1]);
  position = from;
  let start = 0;
  const step = (now: number) => {
    start ||= now;
    if (takenOver()) return stop();
    const t = Math.min((now - start) / ms, 1);
    moveTo(from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2));
    frame = t < 1 ? requestAnimationFrame(step) : 0;
  };
  frame = requestAnimationFrame(step);
}

/** True when something under the pointer can still scroll by itself, such as a long message in the form. */
function scrollsInside(from: EventTarget | null, delta: number) {
  for (let el = from as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (delta < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
  }
  return false;
}

/** Slows the mouse wheel and the jumps made by links on the page. Touch and keyboard scrolling are left alone. */
export function SmoothScroll() {
  useEffect(() => {
    let last = 0;

    const follow = (now: number) => {
      if (takenOver()) return stop();
      const gap = target - position;
      if (Math.abs(gap) < 0.5) {
        moveTo(target);
        return stop();
      }
      // A frame can be stamped slightly before the wheel event that asked for it.
      const passed = Math.min(Math.max(now - last, 0), 50);
      moveTo(position + gap * (1 - Math.exp(-passed / WHEEL_EASE)));
      last = now;
      frame = requestAnimationFrame(follow);
    };

    const onWheel = (event: WheelEvent) => {
      // Ctrl + wheel is zoom, and Shift + wheel is sideways.
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (reducedMotion() || document.querySelector("dialog[open]") || scrollsInside(event.target, event.deltaY)) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? innerHeight : 1;
      if (!wheeling || takenOver()) {
        stop();
        position = target = scrollY;
        last = performance.now();
        frame = requestAnimationFrame(follow);
        wheeling = true;
      }
      target = clamp(target + event.deltaY * unit * WHEEL_SPEED);
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      // Keyboard clicks (detail 0) keep the browser's own jump, which also moves the focus.
      if (!link || event.defaultPrevented || event.detail === 0 || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || reducedMotion()) return;
      const id = link.hash.slice(1);
      const section = document.getElementById(id);
      if (!section && id !== "top") return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      dispatchEvent(new HashChangeEvent("hashchange"));
      const gap = section ? parseFloat(getComputedStyle(section).scrollMarginTop) + parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) : 0;
      glideTo(section ? section.getBoundingClientRect().top + scrollY - gap : 0);
    };

    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("click", onClick);
    // Touching the page or pressing a key always wins over a glide.
    addEventListener("touchstart", stop, { passive: true });
    addEventListener("keydown", stop);
    return () => {
      stop();
      removeEventListener("wheel", onWheel);
      removeEventListener("click", onClick);
      removeEventListener("touchstart", stop);
      removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
