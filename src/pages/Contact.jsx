import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";
import { categories } from "../data/products.js";
import PageHero from "../components/PageHero.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Work Together"
        lead="Request a quote, ask a question, or start a partnership — we'd love to hear from you."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section">
        <div className="container contact">
          {/* Info */}
          <div className="contact__info">
            <h2 className="section-title" style={{ fontSize: "1.8rem" }}>
              Contact Information
            </h2>
            <p className="section-lead">
              Reach out through any channel below. Our team is ready to help with
              products, pricing and partnerships.
            </p>

            <ul className="contact__list">
              <li>
                <span className="contact__ic"><FaMapMarkerAlt /></span>
                <div>
                  <strong>Address</strong>
                  <p>Coimbatore, Tamil Nadu, India</p>
                </div>
              </li>
              <li>
                <span className="contact__ic"><FaPhoneAlt /></span>
                <div>
                  <strong>Phone</strong>
                  <p><a href="tel:+910000000000">+91 00000 00000</a></p>
                </div>
              </li>
              <li>
                <span className="contact__ic"><FaEnvelope /></span>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:info@littlesoe.com">info@littlesoe.com</a></p>
                </div>
              </li>
              <li>
                <span className="contact__ic"><FaWhatsapp /></span>
                <div>
                  <strong>WhatsApp</strong>
                  <p><a href="https://wa.me/910000000000">Chat with us</a></p>
                </div>
              </li>
            </ul>
          </div>

          {/* Form */}
          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <FaCheckCircle />
                <h3>Thank you!</h3>
                <p>
                  Your enquiry has been received. Our team will get back to you
                  shortly.
                </p>
                <button className="btn btn--ghost" onClick={() => setSent(false)}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <h3 className="contact__form-title">Request a Quote</h3>
                <div className="field-row">
                  <label className="field">
                    <span>Full Name</span>
                    <input type="text" required placeholder="Your name" />
                  </label>
                  <label className="field">
                    <span>Company</span>
                    <input type="text" placeholder="Company name" />
                  </label>
                </div>
                <div className="field-row">
                  <label className="field">
                    <span>Email</span>
                    <input type="email" required placeholder="you@company.com" />
                  </label>
                  <label className="field">
                    <span>Phone</span>
                    <input type="tel" placeholder="+91 00000 00000" />
                  </label>
                </div>
                <label className="field">
                  <span>Category of Interest</span>
                  <select defaultValue="">
                    <option value="" disabled>
                      Select a category
                    </option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Message</span>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us what you need..."
                  />
                </label>
                <button type="submit" className="btn btn--primary contact__submit">
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
