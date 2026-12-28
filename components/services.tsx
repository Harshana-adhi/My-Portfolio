"use client";

import { useState } from "react";
import { ArrowRight, Layers, PenTool, Smartphone, Zap } from "lucide-react";

// One per service, in the order of the data file.
const icons = [PenTool, Layers, Smartphone, Zap];

/** Panels side by side: the one being pointed at, tapped or focused opens. Phones get a stack instead. */
export function Services({ services }: { services: { title: string; detail: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="services">
      {services.map((service, i) => {
        const Art = icons[i % icons.length];
        return (
          <li
            key={service.title}
            className="service tone"
            data-open={i === open || undefined}
            onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(i)}
            onClick={() => setOpen(i)}
            onFocus={() => setOpen(i)}
          >
            <span className="service-fx" aria-hidden />
            <Art className="service-art" aria-hidden />
            <span className="service-spine" aria-hidden>{service.title}</span>
            <div className="service-body">
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
              <a className="btn" href="#contact" aria-label={`Ask about ${service.title}`}>Ask about this<ArrowRight className="arrow" size={18} aria-hidden /></a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
