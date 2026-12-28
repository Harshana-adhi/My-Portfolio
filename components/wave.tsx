/** Wavy edge for a full-width coloured band. It drifts sideways as the page scrolls. */
export function Wave({ flip }: { flip?: boolean }) {
  return (
    <span className={`wave${flip ? " flip" : ""}`} aria-hidden>
      <svg viewBox="0 0 1800 90" preserveAspectRatio="none">
        <path d="M0 91V48C150 4 300 4 450 40s300 52 450 14S1200-6 1350 30s300 50 450 12V91Z" />
      </svg>
    </span>
  );
}
