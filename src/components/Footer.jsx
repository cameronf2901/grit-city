import '../styles/footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <strong>GRIT//CITY</strong>
          <span>DUBLIN / 2026</span>
        </div>

        <nav className="footer-nav">
          <a href="#drop">DROP</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </nav>

        <div className="footer-meta">
          <span>FICTIONAL STREETWEAR CONCEPT</span>
          <span>PORTFOLIO DEMONSTRATION</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;