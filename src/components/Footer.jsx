import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import { categories } from "../data/products.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <Link to="/" className="brand brand--footer">
            <img src="/logo.jpeg" alt="Little Soe" className="brand__logo" />
            <span className="brand__text">
              <strong>Little Soe</strong>
              <small>Revolution Product</small>
            </span>
          </Link>
          <p className="footer__about">
            Your dependable partner for professional cleaning, hygiene and
            housekeeping solutions — built on trust, consistency and a passion
            for service.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Company</h4>
          <ul className="footer__links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Categories</h4>
          <ul className="footer__links">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/categories/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Get in Touch</h4>
          <ul className="footer__contact">
            <li>
              <FaMapMarkerAlt />
              <span>Coimbatore, Tamil Nadu, India</span>
            </li>
            <li>
              <FaPhoneAlt />
              <a href="tel:+910000000000">+91 00000 00000</a>
            </li>
            <li>
              <FaEnvelope />
              <a href="mailto:info@littlesoe.com">info@littlesoe.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} Little Soe Revolution Product. All rights reserved.</span>
          <span>Where every partnership is valued.</span>
        </div>
      </div>
    </footer>
  );
}
