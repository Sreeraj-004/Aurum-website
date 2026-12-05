
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand-section">
          <a href="/" className="brand">
            <span className="brand-mark">A</span>

            <span className="brand-text">
              AURUM®
              <small>GOLD PURITY ANALYZER</small>
            </span>
          </a>

          <p>
            Precision engineered. Confidence delivered.
          </p>
        </div>

        <div className="footer-contact">
          <div className="footer-contact-item">
            <span className="footer-label">MAIN ADDRESS</span>
            <p>
              Gayathri Tower,<br />
              Near Chinmaya Vidyalaya,<br />
              Pallavur, Palakkad - 678688,<br />
              Kerala, India.
            </p>
          </div>

          <div className="footer-contact-item">
            <span className="footer-label">CONTACT</span>
            <a href="tel:+919656153029">+91 96561 53029</a>
            <a href="tel:+914912572209">0491 2572209</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="copyright">
          © {new Date().getFullYear()} Gayathri Enterprises.
          All rights reserved.
        </span>

        <span className="footer-tagline">
          AURUM — PRECISION IN EVERY TEST.
        </span>
      </div>
    </footer>
  );
}
