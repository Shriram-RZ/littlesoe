import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaCheck } from "react-icons/fa";
import { getCategory, categories } from "../data/products.js";
import CategoryIcon from "../components/CategoryIcon.jsx";
import Media from "../components/Media.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";

function ProductCard({ name }) {
  return (
    <div className="product-card">
      <span className="product-card__icon">
        <FaCheck />
      </span>
      <span className="product-card__name">{name}</span>
    </div>
  );
}

export default function CategoryDetail() {
  const { slug } = useParams();
  const category = getCategory(slug);

  if (!category) {
    return (
      <section className="section">
        <div className="container center">
          <h1 className="section-title">Category not found</h1>
          <Link to="/categories" className="btn btn--primary">
            Back to Categories
          </Link>
        </div>
      </section>
    );
  }

  const others = categories.filter((c) => c.slug !== slug).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="Category"
        title={category.name}
        lead={category.description}
        crumbs={[
          { label: "Categories", to: "/categories" },
          { label: category.name },
        ]}
      />

      <section className="section">
        <div className="container catdetail">
          <div className="catdetail__banner">
            <Media src={category.image} alt={category.name} icon={category.icon} />
            <div className="catdetail__banner-text">
              <h2>{category.name}</h2>
            </div>
          </div>
          <div className="catdetail__head">
            <span className="catdetail__icon">
              <CategoryIcon name={category.icon} />
            </span>
            <div>
              <span className="eyebrow">Explore the range</span>
              <p className="section-lead" style={{ margin: 0 }}>
                {category.tagline}
              </p>
            </div>
          </div>

          {category.groups ? (
            category.groups.map((group) => (
              <div key={group.title} className="prod-group">
                <h3 className="prod-group__title">{group.title}</h3>
                <div className="product-grid">
                  {group.items.map((p, i) => (
                    <Reveal key={p} style={{ transitionDelay: `${(i % 6) * 0.04}s` }}>
                      <ProductCard name={p} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="product-grid">
              {category.products.map((p, i) => (
                <Reveal key={p} style={{ transitionDelay: `${(i % 6) * 0.04}s` }}>
                  <ProductCard name={p} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="catdetail__cta">
            <p>
              Need pricing, specifications or bulk quantities for{" "}
              <strong>{category.name}</strong>?
            </p>
            <Link to="/contact" className="btn btn--primary">
              Request a Quote <FaArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* Other categories */}
      <section className="section section--alt section--tight">
        <div className="container">
          <div className="catdetail__others-head">
            <h3 className="section-title" style={{ fontSize: "1.6rem" }}>
              Explore other categories
            </h3>
            <Link to="/categories" className="btn btn--ghost">
              <FaArrowLeft size={12} /> All Categories
            </Link>
          </div>
          <div className="cat-grid">
            {others.map((c) => (
              <Link key={c.slug} to={`/categories/${c.slug}`} className="cat-card">
                <span className="cat-card__link">
                  <span className="cat-card__icon">
                    <CategoryIcon name={c.icon} />
                  </span>
                  <h3 className="cat-card__title">{c.name}</h3>
                  <p className="cat-card__text">{c.tagline}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
