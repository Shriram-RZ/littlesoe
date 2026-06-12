import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { categories } from "../data/products.js";
import CategoryIcon from "../components/CategoryIcon.jsx";
import Media from "../components/Media.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";

export default function Categories() {
  return (
    <>
      <PageHero
        eyebrow="Our Range"
        title="Product Categories"
        lead="Ten complete categories covering every cleaning, hygiene and housekeeping requirement."
        crumbs={[{ label: "Categories" }]}
      />

      <section className="section">
        <div className="container">
          <div className="cat-grid cat-grid--detailed">
            {categories.map((c, i) => (
              <Reveal
                key={c.slug}
                className="cat-card cat-card--media cat-card--lg"
                style={{ transitionDelay: `${(i % 3) * 0.06}s` }}
              >
                <Link to={`/categories/${c.slug}`} className="cat-card__link">
                  <div className="cat-card__media">
                    <Media src={c.image} alt={c.name} icon={c.icon} />
                    <span className="cat-card__badge">
                      <CategoryIcon name={c.icon} /> {c.products.length} products
                    </span>
                  </div>
                  <div className="cat-card__body">
                    <h3 className="cat-card__title">{c.name}</h3>
                    <p className="cat-card__text">{c.description}</p>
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
    </>
  );
}
