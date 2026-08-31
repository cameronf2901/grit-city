import '../styles/brand-section.css';
import streetImage from '../assets/images/street-look.jpg';

function BrandSection() {
  return (
    <section className="brand-section" id="about">
      <div className="container brand-grid">
        <div className="brand-image reveal reveal-left">
          <img
            src={streetImage}
            alt="Urban GRIT City streetwear campaign"
            className="brand-photo"
          />
        </div>

        <div className="brand-copy reveal reveal-right">
          <span className="brand-label">GRIT//CITY</span>

          <h2>
            Made for movement.
            <br />
            Built around the city.
          </h2>

          <p>
            GRIT//CITY is a fictional footwear concept focused on clean
            silhouettes, dark tones and everyday streetwear.
          </p>

          <div className="brand-details">
            <span>Independent design</span>
            <span>Limited releases</span>
            <span>Dublin / 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandSection;