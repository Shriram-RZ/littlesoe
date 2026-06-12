import PeacockMark from "./PeacockMark.jsx";

// Reusable peacock loading spinner for inline/section loading states.
export default function Spinner({ label = "Loading…" }) {
  return (
    <div className="spinner" role="status" aria-live="polite">
      <PeacockMark className="peacock--spin" />
      {label && <span className="spinner__label">{label}</span>}
    </div>
  );
}
