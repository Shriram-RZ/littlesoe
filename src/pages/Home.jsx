import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaHandshake,
  FaShieldAlt,
  FaShippingFast,
  FaLeaf,
  FaCheckCircle,
  FaCheck,
} from "react-icons/fa";
import { categories, industries, getCategory } from "../data/products.js";
import CategoryIcon from "../components/CategoryIcon.jsx";
import Media from "../components/Media.jsx";
import Reveal from "../components/Reveal.jsx";

const features = [
  {
    icon: <FaHandshake />,
    title: "Trusted Partnerships",
    text: "We earn trust through consistency, service and long-term relationships — not one-off transactions.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Quality You Can Rely On",
    text: "Durable, professional-grade products selected to perform day after day in demanding environments.",
  },
  {
    icon: <FaShippingFast />,
    title: "Dependable Supply",
    text: "Reliable availability and timely delivery so your operations never have to slow down.",
  },
  {
    icon: <FaLeaf />,
    title: "Complete Solutions",
    text: "From machines to amenities — a single, dependable partner for every hygiene need.",
  },
];

const stats = [
  { value: "10+", label: "Product Categories" },
  { value: "150+", label: "Products & Variants" },
  { value: "100%", label: "Commitment to Service" },
  { value: "24/7", label: "Customer Support" },
];

export default function Home() {
  const tissue = getCategory("tissue-dispenser-solutions");
  const hotel = getCategory("hotel-amenities");
  const machines = getCategory("cleaning-machines");

  return (
    <>
      {/* Hero */}
      <section className="hero grain">
        <div className="hero__bg" />
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="eyebrow eyebrow--light">
              Cleaning · Hygiene · Housekeeping
            </span>
            <h1 className="hero__title">
              Dependable Hygiene Solutions for Businesses That Strive for
              <span className="hero__accent"> Excellence</span>
            </h1>
            <p className="hero__lead">
              Little Soe Revolution Product delivers professional cleaning
              machines, housekeeping supplies, tissue &amp; dispenser solutions
              and hotel amenities — backed by reliability, strong relationships
              and a commitment that goes beyond a transaction.
            </p>
            <div className="hero__actions">
              <Link to="/categories" className="btn btn--gold">
                Explore Categories <FaArrowRight size={14} />
              </Link>
              <Link to="/contact" className="btn btn--light">
                Request a Quote
              </Link>
            </div>
            <ul className="hero__points">
              <li><FaCheckCircle /> Trusted by businesses</li>
              <li><FaCheckCircle /> Wide product range</li>
              <li><FaCheckCircle /> Service-first approach</li>
            </ul>
          </div>

          <div className="hero__collage">
            <div className="hero__tile hero__tile--tall">
              <Media src={machines.image} alt={machines.name} icon={machines.icon} />
            </div>
            <div className="hero__tile">
              <Media src={tissue.image} alt={tissue.name} icon={tissue.icon} />
            </div>
            <div className="hero__tile">
              <Media src={hotel.image} alt={hotel.name} icon={hotel.icon} />
            </div>
            <div className="hero__logo-badge">
              <img src="/logo.jpeg" alt="Little Soe Revolution Product" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="container stats__grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <div className="stat__value">{s.value}</div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Intro split */}
      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <Media
              className="split__img"
              src={getCategory("housekeeping-trolleys").image}
              alt="Professional housekeeping"
              icon="FaDolly"
            />
            <div className="split__chip">
              <span className="split__chip-ic"><FaHandshake /></span>
              <div>
                <strong>Since Day One</strong>
                <span>Trust · Service · Growth</span>
              </div>
            </div>
          </Reveal>
          <Reveal style={{ transitionDelay: "0.08s" }}>
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title">
              Every great transformation begins with a simple idea.
            </h2>
            <p className="section-lead">
              What if everyday business solutions could be delivered with greater
              reliability, stronger relationships, and a commitment to excellence
              that goes beyond a transaction? That idea became Little Soe
              Revolution Product.
            </p>
            <p>
              We believe business is not just about supplying products — it is
              about building relationships, creating opportunities and becoming a
              trusted part of our customers' growth journey.
            </p>
            <Link to="/about" className="btn btn--ghost">
              Read Our Story <FaArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Industries marquee */}
      <section className="marquee" aria-label="Industries we serve">
        <div className="marquee__track">
          {[...industries, ...industries].map((it, i) => (
            <span className="marquee__item" key={i}>
              {it}
            </span>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="section section--alt">
        <div className="container">
          <div className="center" style={{ marginBottom: 48 }}>
            <span className="eyebrow">What We Offer</span>
            <h2 className="section-title">Our Product Categories</h2>
            <p className="section-lead">
              Ten complete categories covering every cleaning, hygiene and
              housekeeping requirement for hotels, offices, hospitals and
              industries.
            </p>
          </div>
          <div className="cat-grid">
            {categories.map((c, i) => (
              <Reveal
                key={c.slug}
                className="cat-card cat-card--media"
                style={{ transitionDelay: `${(i % 4) * 0.06}s` }}
              >
                <Link to={`/categories/${c.slug}`} className="cat-card__link">
                  <div className="cat-card__media">
                    <Media src={c.image} alt={c.name} icon={c.icon} />
                    <span className="cat-card__badge">
                      <CategoryIcon name={c.icon} /> {c.products.length}
                    </span>
                  </div>
                  <div className="cat-card__body">
                    <h3 className="cat-card__title">{c.name}</h3>
                    <p className="cat-card__text">{c.tagline}</p>
                    <span className="cat-card__more">
                      View products <FaArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us — split with checklist */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Why Little Soe</span>
            <h2 className="section-title">A partner that goes beyond the transaction.</h2>
            <p className="section-lead">
              Our success is measured not only by the business we conduct, but by
              the trust we build and the connections we create along the way.
            </p>
            <ul className="checklist">
              <li><FaCheck /> One dependable source for every hygiene need</li>
              <li><FaCheck /> Professional, durable, commercial-grade products</li>
              <li><FaCheck /> Responsive service and reliable supply</li>
              <li><FaCheck /> Long-term partnerships built on consistency</li>
            </ul>
            <Link to="/contact" className="btn btn--primary">
              Partner With Us <FaArrowRight size={13} />
            </Link>
          </Reveal>
          <Reveal className="split__media" style={{ transitionDelay: "0.08s" }}>
            <Media
              className="split__img"
              src={getCategory("washroom-hygiene").image}
              alt="Hygiene solutions"
              icon="FaHandsWash"
            />
            <div className="split__chip">
              <span className="split__chip-ic"><FaShieldAlt /></span>
              <div>
                <strong>Quality</strong>
                <span>You can rely on</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="section section--alt">
        <div className="container">
          <div className="center" style={{ marginBottom: 48 }}>
            <span className="eyebrow">The Little Soe Promise</span>
            <h2 className="section-title">Built on Trust &amp; Service</h2>
          </div>
          <div className="feature-grid">
            {features.map((f, i) => (
              <Reveal
                key={f.title}
                className="feature"
                style={{ transitionDelay: `${(i % 4) * 0.06}s` }}
              >
                <span className="feature__icon">{f.icon}</span>
                <h3 className="feature__title">{f.title}</h3>
                <p className="feature__text">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta grain">
        <div className="container cta__inner">
          <div>
            <h2 className="cta__title">Become part of the Little Soe Family.</h2>
            <p className="cta__text">
              Where every partnership is valued, every relationship matters, and
              every step forward is a journey we take together.
            </p>
          </div>
          <Link to="/contact" className="btn btn--gold cta__btn">
            Partner With Us <FaArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
