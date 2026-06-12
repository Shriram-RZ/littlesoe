import { useEffect, useState } from "react";
import PeacockMark from "./PeacockMark.jsx";

// Full-screen intro shown on first load. Fans the peacock tail, then fades out.
export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hold = reduce ? 500 : 2100;

    const t1 = setTimeout(() => setLeaving(true), hold);
    const t2 = setTimeout(() => {
      setHidden(true);
      document.body.style.overflow = "";
    }, hold + 750);

    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`preloader ${leaving ? "is-leaving" : ""}`} aria-hidden="true">
      <div className="preloader__inner">
        <span className="preloader__ring" />
        <PeacockMark className="preloader__mark" />
        <div className="preloader__word">Little Soe</div>
        <div className="preloader__sub">Revolution Product</div>
        <div className="preloader__bar">
          <span />
        </div>
      </div>
    </div>
  );
}
