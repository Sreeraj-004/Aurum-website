
export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="brand">
        <img
          src="/images/navbar-logo.png"
          alt="AURUM Gold Purity Analyzer"
          className="brand-logo"
        />
      </a>

      <div className="nav-links">
        <a href="#technology">Technology</a>
        <a href="#features">Features</a>
        <a href="#about">About us</a>
      </div>

      <a href="#contact" className="nav-cta">
        Request a Demo <span>↗</span>
      </a>
    </nav>
  );
}
