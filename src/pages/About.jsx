import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBullseye,
  FaEye,
  FaHeart,
  FaUsers,
  FaSyncAlt,
  FaAward,
} from "react-icons/fa";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";

const values = [
  { icon: <FaHeart />, title: "Trust", text: "Earned through consistency and dependable service." },
  { icon: <FaAward />, title: "Excellence", text: "A commitment that goes beyond every transaction." },
  { icon: <FaSyncAlt />, title: "Innovation", text: "Adapting to changing demands and evolving needs." },
  { icon: <FaUsers />, title: "Partnership", text: "Becoming a trusted part of our customers' growth." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="The Little Soe Story"
        lead="Every great transformation begins with a simple idea."
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section">
        <div className="container about">
          <Reveal className="about__story">
            <p className="about__lead">
              What if everyday business solutions could be delivered with greater
              reliability, stronger relationships, and a commitment to excellence
              that goes beyond a transaction?
            </p>
            <p>
              That idea became <strong>Little Soe Revolution Product</strong>.
            </p>
            <p>
              Built on the belief that trust is earned through consistency and
              service, our journey began with a vision to create meaningful value
              for businesses seeking dependable partners for their everyday
              operational needs. From the very beginning, our focus has been on
              understanding customer expectations, adapting to changing demands,
              and delivering solutions that help businesses move forward with
              confidence.
            </p>
            <p>
              We believe that business is not just about supplying products — it
              is about building relationships, creating opportunities, and
              becoming a trusted part of our customers' growth journey. Every
              interaction, every order, and every commitment reflects our
              dedication to quality service and long-term partnerships.
            </p>
            <p>
              As we continue to grow, we remain driven by innovation,
              responsibility, and a passion for serving organizations that strive
              for excellence in everything they do. Our success is measured not
              only by the business we conduct, but by the trust we build and the
              connections we create along the way.
            </p>
            <p>
              At Little Soe Revolution Product, we are more than a company. We are
              a team of passionate individuals who believe in progress,
              reliability, and the power of working together. Every customer who
              chooses us becomes a valued part of our journey, inspiring us to
              improve, evolve, and achieve greater milestones.
            </p>
            <blockquote className="about__quote">
              Welcome to the Little Soe Family — where every partnership is
              valued, every relationship matters, and every step forward is a
              journey we take together.
            </blockquote>
          </Reveal>

          <Reveal className="about__aside" style={{ transitionDelay: "0.08s" }}>
            <div className="about__card">
              <img src="/logo.jpeg" alt="Little Soe Revolution Product" />
            </div>
            <div className="mv">
              <div className="mv__item">
                <span className="mv__icon"><FaEye /></span>
                <div>
                  <h4>Our Vision</h4>
                  <p>
                    To be the most trusted partner for businesses seeking
                    dependable, everyday operational solutions.
                  </p>
                </div>
              </div>
              <div className="mv__item">
                <span className="mv__icon"><FaBullseye /></span>
                <div>
                  <h4>Our Mission</h4>
                  <p>
                    Deliver reliable products and quality service that help our
                    customers grow with confidence.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section section--alt">
        <div className="container">
          <div className="center" style={{ marginBottom: 48 }}>
            <span className="eyebrow">What Drives Us</span>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="feature-grid">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                className="feature"
                style={{ transitionDelay: `${(i % 4) * 0.06}s` }}
              >
                <span className="feature__icon">{v.icon}</span>
                <h3 className="feature__title">{v.title}</h3>
                <p className="feature__text">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2 className="cta__title">Let's build something lasting.</h2>
            <p className="cta__text">
              Discover our complete range of cleaning and hygiene solutions.
            </p>
          </div>
          <Link to="/categories" className="btn btn--gold cta__btn">
            Explore Categories <FaArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
