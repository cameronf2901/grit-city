import '../styles/navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#" className="brand">
          GRIT//CITY
        </a>

        <nav>
          <a href="#drop">DROP</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </nav>

        <span className="nav-tag">DUBLIN / 2026</span>
      </div>
    </header>
  );
}

export default Navbar;