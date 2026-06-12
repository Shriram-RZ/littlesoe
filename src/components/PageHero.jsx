import { Link } from "react-router-dom";

export default function PageHero({ eyebrow, title, lead, crumbs = [] }) {
  return (
    <section className="pagehero">
      <div className="container">
        <nav className="crumbs">
          <Link to="/">Home</Link>
          {crumbs.map((c, i) => (
            <span key={i}>
              <span className="crumbs__sep">/</span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
        <h1 className="pagehero__title">{title}</h1>
        {lead && <p className="pagehero__lead">{lead}</p>}
      </div>
    </section>
  );
}
