
export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow" />

      {/* Real necklace image */}
      <div className="contact-necklace">
        <img
          src="/images/necklace-img.png"
          alt="Traditional gold necklace"
          loading="lazy"
        />
      </div>

      {/* Contact content */}
      <div className="contact-content">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          EXPERIENCE AURUM
        </div>

        <h2>
          Ready to redefine
          <br />
          <span>gold verification?</span>
        </h2>

        <p>
          Discover a smarter way to analyze gold.
          Connect with Gayathri Enterprises to learn more
          about AURUM and explore how it can transform
          your business.
        </p>

        <a href="tel:+919656153029" className="primary-button">
          Call us <i className="fas fa-phone" />
        </a>
        <div className="social-links">
          <a
            href="https://www.youtube.com/@gayathrienterprisesg.ggrou5930"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="social-button"
          >
            <i className="fab fa-youtube" />
          </a>

          <a
            href="https://www.instagram.com/gayathrienterprisespkd"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="social-button"
          >
            <i className="fab fa-instagram" />
          </a>

          <a
            href="https://wa.me/919656153029"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="social-button"
          >
            <i className="fab fa-whatsapp" />
          </a>

          <a
            href="mailto:gayathrienterprisespkd@gmail.com"
            aria-label="Email us"
            className="social-button"
          >
            <i className="fas fa-envelope" />
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=10.635392539284723,76.6202478053722"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Location"
            className="social-button"
          >
            <i className="fas fa-location-dot" />
          </a>
          <a
            href="https://www.facebook.com/people/Gayathri-Enterprises-Pallavur-Palakkad/100063889368773/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="social-button"
          >
            <i className="fab fa-facebook-f" />
          </a>
        </div>

        <span className="social-caption">
          CONNECT WITH GAYATHRI ENTERPRISES
        </span>
      </div>
    </section>
  );
}
