import { useState } from "react";
import CategoryIcon from "./CategoryIcon.jsx";

// Image with a branded emerald/feather fallback when the source fails to load,
// and a shimmer while it is still loading.
export default function Media({ src, alt, icon, className = "" }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const loading = !loaded && !failed;

  return (
    <div className={`media ${loading ? "media--loading" : ""} ${className}`}>
      <div className="media__fallback">
        <span className="media__icon">
          <CategoryIcon name={icon} />
        </span>
      </div>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="media__img"
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
