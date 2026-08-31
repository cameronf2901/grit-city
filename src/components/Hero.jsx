import '../styles/hero.css';
import shoeImage from '../assets/images/shoe-image.jpg';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="container hero-shell">
        <div className="hero-meta hero-meta-left">
          <span>DROP 001</span>
          <span>DUBLIN / 2026</span>
        </div>

        <div className="hero-product">
          <div className="shoe-display">
            <img
              src={shoeImage}
              alt="GRIT City featured sneaker"
              className="shoe-image"
            />

            <div className="shoe-shadow"></div>
          </div>
        </div>

        <div className="hero-info">
          <div>
            <p className="eyebrow">NEW RELEASE</p>
            <h1>CITY RUNNER 01</h1>

            <p className="hero-description">
              Technical street footwear built around movement, concrete and
              late-night city light.
            </p>
          </div>

          <div className="hero-purchase">
            <span className="price">€145</span>

            <a href="#drop" className="drop-button">
              VIEW DROP →
            </a>
          </div>
        </div>

        <div className="hero-meta hero-meta-right">
          <span>LIMITED RUN</span>
          <span>NO RESTOCK</span>
        </div>
      </div>

      <div className="ticker">
        <div className="ticker-track">
          GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp; DUBLIN
          UNDERGROUND&nbsp;&nbsp;&nbsp; BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp;
          GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp; DUBLIN
          UNDERGROUND&nbsp;&nbsp;&nbsp; BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp;
        </div>
      </div>
    </section>
  );
}

export default Hero;