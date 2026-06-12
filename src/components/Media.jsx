import { useState } from "react";
import CategoryIcon from "./CategoryIcon.jsx";

// Image with a branded emerald/feather fallback when the source fails to load.
export default function Media({ src, alt, icon, className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`media ${className}`}>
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
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
