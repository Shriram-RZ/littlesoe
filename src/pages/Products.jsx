import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaArrowRight,
  FaSlidersH,
  FaTimes,
  FaThLarge,
  FaThList,
  FaChevronDown,
} from "react-icons/fa";
import { categories } from "../data/products.js";
import CategoryIcon from "../components/CategoryIcon.jsx";
import Media from "../components/Media.jsx";
import PageHero from "../components/PageHero.jsx";

// Flatten all products with their owning category, plus a placeholder image.
const allProducts = categories.flatMap((c, ci) =>
  c.products.map((name, pi) => ({
    id: `${c.slug}-${pi}`,
    name,
    category: c,
    order: ci * 100 + pi,
    image: `https://picsum.photos/seed/littlesoe-${c.slug}-${pi}/500/380`,
  }))
);

// Images for the infinite-scroll banner.
const bannerImages = categories.map((c) => ({ src: c.image, icon: c.icon, name: c.name }));

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
  { value: "category", label: "Category" },
];

export default function Products() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]); // multi-select category slugs
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleCat = (slug) =>
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );

  const clearAll = () => {
    setSelected([]);
    setQuery("");
    setSort("featured");
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = allProducts.filter((p) => {
      const matchCat = selected.length === 0 || selected.includes(p.category.slug);
      const matchQ = !q || p.name.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    list = [...list];
    if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "name-desc") list.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === "category")
      list.sort(
        (a, b) =>
          a.category.name.localeCompare(b.category.name) ||
          a.name.localeCompare(b.name)
      );
    else list.sort((a, b) => a.order - b.order);
    return list;
  }, [query, selected, sort]);

  const activeCount = selected.length + (query ? 1 : 0);

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title="Our Products"
        lead="Browse our complete range across all categories. Filter, sort and search to find exactly what you need."
        crumbs={[{ label: "Products" }]}
      />

      {/* Infinite-scroll image banner */}
      <section className="pbanner" aria-label="Product showcase">
        <div className="pbanner__track">
          {[...bannerImages, ...bannerImages].map((b, i) => (
            <div className="pbanner__tile" key={i}>
              <Media src={b.src} alt={b.name} icon={b.icon} />
              <span className="pbanner__caption">{b.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="shop">
            {/* Sidebar filters */}
            <aside className={`shop__sidebar ${filtersOpen ? "is-open" : ""}`}>
              <div className="shop__sidebar-head">
                <h3>Filters</h3>
                <button
                  className="shop__sidebar-close"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="filter-group">
                <span className="filter-group__title">Search</span>
                <div className="search search--side">
                  <FaSearch className="search__icon" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search products"
                  />
                </div>
              </div>

              <div className="filter-group">
                <span className="filter-group__title">Category</span>
                <ul className="facets">
                  {categories.map((c) => {
                    const count = c.products.length;
                    const checked = selected.includes(c.slug);
                    return (
                      <li key={c.slug}>
                        <label className={`facet ${checked ? "checked" : ""}`}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCat(c.slug)}
                          />
                          <span className="facet__box" />
                          <span className="facet__label">{c.name}</span>
                          <span className="facet__count">{count}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button className="btn btn--ghost shop__clear" onClick={clearAll}>
                Clear all filters
              </button>
            </aside>

            {/* Main */}
            <div className="shop__main">
              <div className="shop__toolbar">
                <button
                  className="filter-toggle"
                  onClick={() => setFiltersOpen(true)}
                >
                  <FaSlidersH /> Filters
                  {activeCount > 0 && <span className="filter-toggle__badge">{activeCount}</span>}
                </button>

                <p className="shop__count">
                  <strong>{results.length}</strong> result
                  {results.length === 1 ? "" : "s"}
                  {selected.length > 0 && (
                    <span className="shop__count-sub">
                      {" "}in {selected.length} categor{selected.length === 1 ? "y" : "ies"}
                    </span>
                  )}
                </p>

                <div className="shop__tools">
                  <div className="select">
                    <span className="select__label">Sort by</span>
                    <div className="select__field">
                      <select value={sort} onChange={(e) => setSort(e.target.value)}>
                        {SORTS.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="select__chev" />
                    </div>
                  </div>
                  <div className="viewtoggle">
                    <button
                      className={view === "grid" ? "active" : ""}
                      onClick={() => setView("grid")}
                      aria-label="Grid view"
                    >
                      <FaThLarge />
                    </button>
                    <button
                      className={view === "list" ? "active" : ""}
                      onClick={() => setView("list")}
                      aria-label="List view"
                    >
                      <FaThList />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active filter chips */}
              {activeCount > 0 && (
                <div className="activechips">
                  {query && (
                    <button className="activechip" onClick={() => setQuery("")}>
                      “{query}” <FaTimes size={10} />
                    </button>
                  )}
                  {selected.map((slug) => {
                    const c = categories.find((x) => x.slug === slug);
                    return (
                      <button
                        key={slug}
                        className="activechip"
                        onClick={() => toggleCat(slug)}
                      >
                        {c.name} <FaTimes size={10} />
                      </button>
                    );
                  })}
                  <button className="activechips__clear" onClick={clearAll}>
                    Clear all
                  </button>
                </div>
              )}

              {/* Products */}
              {results.length ? (
                <div className={`shop-grid ${view === "list" ? "shop-grid--list" : ""}`}>
                  {results.map((p) => (
                    <article className="pcard" key={p.id}>
                      <Link to={`/categories/${p.category.slug}`} className="pcard__media">
                        <Media src={p.image} alt={p.name} icon={p.category.icon} />
                        <span className="pcard__tag">
                          <CategoryIcon name={p.category.icon} /> {p.category.name}
                        </span>
                      </Link>
                      <div className="pcard__body">
                        <h3 className="pcard__name">{p.name}</h3>
                        <p className="pcard__desc">{p.category.tagline}</p>
                        <div className="pcard__foot">
                          <span className="pcard__price">Enquire for price</span>
                          <Link to="/contact" className="pcard__btn">
                            Get Quote <FaArrowRight size={11} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <p>No products match your filters.</p>
                  <button className="btn btn--ghost" onClick={clearAll}>
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {filtersOpen && (
        <div className="shop__scrim" onClick={() => setFiltersOpen(false)} />
      )}

      <section className="cta grain">
        <div className="container cta__inner">
          <div>
            <h2 className="cta__title">Can't find what you're looking for?</h2>
            <p className="cta__text">
              Tell us your requirement — we'll help you source the right product.
            </p>
          </div>
          <Link to="/contact" className="btn btn--gold cta__btn">
            Contact Us <FaArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
