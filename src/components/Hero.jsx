
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-golden-light" />

      <div className="hero-content">
        <div className="eyebrow hero-manufacturer">
          <span className="eyebrow-line" />
          TRUSTED MANUFACTURER OF GOLD PURITY ANALYZERS
        </div>

        <h1>
          Know the gold.
          <br />
          <span>Trust the value.</span>
        </h1>

        <p className="hero-description">
          Advanced gold purity analysis engineered for professionals.
          Verify authenticity, protect investments, and make confident
          decisions — without damaging a single ornament.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="primary-button">
            Contact Now <span>↗</span>
          </a>

          <a href="#technology" className="secondary-button">
            Explore technology <span>↓</span>
          </a>
        </div>

        <div className="hero-trust">
          {/* Made in India */}
          <div className="trust-item">
            <img
              src="/images/make-in-india.png"
              alt="Make in India"
              className="make-in-india-logo"
            />

            <div>
              <strong>Made in India</strong>
              <span>Engineered for gold professionals</span>
            </div>
          </div>

          <div className="trust-divider" />

          {/* ISO Certification */}
          <div className="trust-item">
            <div className="iso-mark">
              ISO
              <span>9001:2015</span>
            </div>

            <div>
              <strong>ISO 9001:2015</strong>
              <span>Quality Management System</span>
            </div>
          </div>

        </div>
      </div>

      <div className="hero-image-container">
        <img
          src="/images/7700a.png"
          alt="AURUM Gold Purity Analyzer"
          className="hero-product-image"
        />

        <div className="image-label">
          <span className="label-dot" />
          AURUM® GOLD PURITY ANALYZER
        </div>
      </div>
    </section>
  );
}
