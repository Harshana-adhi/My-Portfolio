"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { Download, FolderGit2, Github, Layers, Linkedin, Mail, Menu, Send, Sparkles, User, X } from "lucide-react";
import { certifications, site } from "@/data/site";

const links = ["About", "Services", "Skills", "Projects", ...(certifications.length ? ["Certifications"] : []), "Beyond coding", "Education", "Contact"];
const toId = (label: string) => label.toLowerCase().replace(" ", "-");
const dock = [
  { label: "About", id: "about", Icon: User },
  { label: "Skills", id: "skills", Icon: Layers },
  { label: "Projects", id: "projects", Icon: FolderGit2 },
  { label: "Journey", id: "beyond-coding", Icon: Sparkles },
  { label: "Contact", id: "contact", Icon: Send },
];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      let current = "";
      let top = -Infinity;
      for (const link of links) {
        const el = document.getElementById(toId(link));
        if (!el) continue;
        const y = el.getBoundingClientRect().top;
        // Beyond coding and Education can sit side by side; the hash breaks the tie.
        const tie = Math.abs(y - top) < 2;
        if (y <= innerHeight * 0.4 && (!tie || location.hash === `#${el.id}`)) {
          current = el.id;
          top = y;
        }
      }
      if (innerHeight + scrollY >= document.body.scrollHeight - 2) current = "contact";
      setActive(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    addEventListener("hashchange", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      removeEventListener("hashchange", update);
    };
  }, []);
  return active;
}

/** Closed while reading down the page; open at the top, on scrolling up, and whenever it is pointed at or focused. */
function useReading(bar: RefObject<HTMLElement | null>) {
  const [reading, setReading] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current?.style.setProperty("--read", String(max > 0 ? Math.min(scrollY / max, 1) : 0));
      if (scrollY < innerHeight * 0.4) setReading(false);
      else if (Math.abs(scrollY - last) > 6) setReading(scrollY > last);
      else return;
      last = scrollY;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [bar]);
  return reading;
}

export function Nav() {
  const active = useActiveSection();
  const menu = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLElement>(null);
  const full = useRef<HTMLDivElement>(null);
  const now = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const reading = useReading(bar);
  const [held, setHeld] = useState(false);
  const [pointed, setPointed] = useState<number | null>(null);
  const [marker, setMarker] = useState({ from: 0, to: 0, back: false });

  const activeLink = links.findIndex((label) => toId(label) === active);
  const lit = pointed ?? activeLink;
  const small = reading && !held && activeLink >= 0;
  const docked = dock.findIndex(({ id }) => id === active || (id === "beyond-coding" && ["certifications", "education"].includes(active)));

  // The bar animates between two measured widths.
  useEffect(() => {
    const measure = () => {
      const width = (small ? now : full).current?.offsetWidth;
      if (width) bar.current?.style.setProperty("--width", `${width}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (full.current) observer.observe(full.current);
    if (now.current) observer.observe(now.current);
    return () => observer.disconnect();
  }, [small]);

  // Moves the lime highlight to the link that is pointed at, or back to the section being read.
  useEffect(() => {
    const el = list.current;
    if (!el || lit < 0) return;
    const move = () => {
      const item = el.children[lit] as HTMLElement;
      const from = item.offsetLeft;
      const to = from + item.offsetWidth;
      setMarker((old) => (old.from === from && old.to === to ? old : { from, to, back: from < old.from }));
    };
    move();
    const observer = new ResizeObserver(move);
    observer.observe(el);
    return () => observer.disconnect();
  }, [lit]);

  const close = () => menu.current?.close();
  const current = (on: boolean) => (on ? ("location" as const) : undefined);

  return (
    <header>
      <nav
        ref={bar}
        className="topbar"
        aria-label="Main"
        data-small={small || undefined}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setHeld(false)}
      >
        <a className="logo" href="#top" aria-label="Back to top"><span>HP</span></a>
        <div className="nav-body">
          <div ref={full} className="nav-full">
            <div className="relative" onPointerLeave={() => setPointed(null)} onBlur={() => setPointed(null)}>
              <ul ref={list} className="links">
                {links.map((label, i) => (
                  <li key={label} onPointerEnter={(event) => event.pointerType === "mouse" && setPointed(i)} onFocus={(event) => event.target.matches(":focus-visible") && setPointed(i)}>
                    <a href={`#${toId(label)}`} aria-current={current(i === activeLink)}>{label}</a>
                  </li>
                ))}
              </ul>
              <ul
                className="links links-lit"
                aria-hidden
                data-back={marker.back || undefined}
                data-off={lit < 0 || undefined}
                style={{ "--from": `${marker.from}px`, "--to": `${marker.to}px` } as CSSProperties}
              >
                {links.map((label) => <li key={label}><span>{label}</span></li>)}
              </ul>
            </div>
            <a className="cta" href="#contact">Get in touch</a>
          </div>
          <div ref={now} className="nav-now" aria-hidden>
            <span key={activeLink}>{links[activeLink] ?? ""}</span>
            <span className="nav-ring" />
          </div>
        </div>
        <button className="icon-btn menu-btn" type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <Menu size={20} aria-hidden />
        </button>
      </nav>

      <nav className="dock" aria-label="Sections">
        <span className="dock-marker" aria-hidden data-off={docked < 0 || undefined} style={{ "--at": Math.max(docked, 0) } as CSSProperties} />
        {dock.map(({ label, id, Icon }, i) => (
          <a key={id} href={`#${id}`} aria-current={current(i === docked)}>
            <Icon size={20} aria-hidden />
            {label}
          </a>
        ))}
      </nav>

      {/* A modal dialog traps focus and closes on Escape. */}
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button className="icon-btn menu-close" type="button" aria-label="Close menu" onClick={close}>
          <X size={20} aria-hidden />
        </button>
        <a className="btn primary" href={site.resume} download="Harshana Praveen CV.pdf" onClick={close}><Download size={20} aria-hidden />Download CV</a>
        <a className="btn secondary" href={site.github} target="_blank" rel="noopener noreferrer" onClick={close}><Github size={20} aria-hidden />GitHub</a>
        <a className="btn secondary" href={site.linkedin} target="_blank" rel="noopener noreferrer" onClick={close}><Linkedin size={20} aria-hidden />LinkedIn</a>
        <a className="btn secondary" href={`mailto:${site.email}`} onClick={close}><Mail size={20} aria-hidden />Email me</a>
      </dialog>
    </header>
  );
}
