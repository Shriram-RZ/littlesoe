import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown, FaArrowRight } from "react-icons/fa";
import { categories } from "../data/products.js";
import CategoryIcon from "./CategoryIcon.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile drawer
  const [mega, setMega] = useState(false); // desktop mega menu
  const [mobileProducts, setMobileProducts] = useState(false);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Close everything on route change.
  useEffect(() => {
    setOpen(false);
    setMega(false);
    setMobileProducts(false);
  }, [pathname]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMega(false), 140);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <Link to="/" className="brand">
          <img src="/logo.jpeg" alt="Little Soe Revolution Product" className="brand__logo" />
          <span className="brand__text">
            <strong>Little Soe</strong>
            <small>Revolution Product</small>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="nav__menu nav__menu--desktop">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}

          {/* Products with mega menu */}
          <div
            className="nav__has-mega"
            onMouseEnter={openMega}
            onMouseLeave={scheduleClose}
          >
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `nav__link nav__link--mega ${isActive ? "active" : ""} ${mega ? "open" : ""}`
              }
            >
              Products
              <FaChevronDown size={11} className="nav__chev" />
            </NavLink>

            <div
              className={`mega ${mega ? "is-open" : ""}`}
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
            >
              <div className="mega__inner">
                <div className="mega__grid">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/categories/${c.slug}`}
                      className="mega__item"
                    >
                      <span className="mega__ic">
                        <CategoryIcon name={c.icon} />
                      </span>
                      <span className="mega__label">{c.menu || c.name}</span>
                    </Link>
                  ))}
                </div>
                <Link to="/products" className="mega__feature">
                  <div>
                    <span className="mega__feature-eyebrow">Full Catalogue</span>
                    <strong>Browse all products</strong>
                    <p>Search and filter across every category in one place.</p>
                  </div>
                  <span className="mega__feature-arrow">
                    <FaArrowRight />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
          >
            Contact
          </NavLink>

          <Link to="/contact" className="btn btn--primary nav__cta">
            Get a Quote <FaArrowRight size={12} />
          </Link>
        </nav>

        <button
          className="nav__toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`drawer ${open ? "is-open" : ""}`}>
        <NavLink to="/" end className="drawer__link">Home</NavLink>
        <NavLink to="/about" className="drawer__link">About Us</NavLink>

        <button
          className={`drawer__link drawer__expand ${mobileProducts ? "open" : ""}`}
          onClick={() => setMobileProducts((v) => !v)}
        >
          Products <FaChevronDown size={12} />
        </button>
        <div className={`drawer__sub ${mobileProducts ? "is-open" : ""}`}>
          <Link to="/products" className="drawer__sublink drawer__sublink--all">
            All Products
          </Link>
          {categories.map((c) => (
            <Link key={c.slug} to={`/categories/${c.slug}`} className="drawer__sublink">
              <CategoryIcon name={c.icon} />
              {c.menu || c.name}
            </Link>
          ))}
        </div>

        <NavLink to="/contact" className="drawer__link">Contact</NavLink>
        <Link to="/contact" className="btn btn--primary drawer__cta">
          Get a Quote <FaArrowRight size={12} />
        </Link>
      </div>
      {open && <div className="drawer__scrim" onClick={() => setOpen(false)} />}
    </header>
  );
}
