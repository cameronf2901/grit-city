import '../styles/drop.css';
import shoeImage from '../assets/images/shoe-image.jpg';

const products = [
  {
    name: 'CITY RUNNER 01',
    code: 'GC-001',
    price: '€145',
  },
  {
    name: 'NIGHTSHIFT 02',
    code: 'GC-002',
    price: '€160',
  },
  {
    name: 'CONCRETE LOW',
    code: 'GC-003',
    price: '€135',
  },
];

function Drop() {
  return (
    <section className="drop" id="drop">
      <div className="container">
        <div className="drop-heading">
          <div>
            <span className="drop-kicker">DROP 001</span>
            <h2>BUILT FOR THE STREET.</h2>
          </div>

          <p>
            Limited-run footwear designed around hard lines, dark nights and
            concrete underfoot.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.code}>
              <div className="product-image-wrap">
                <img
                  src={shoeImage}
                  alt={product.name}
                  className="product-image"
                />

                <span className="product-index">
                  0{index + 1}
                </span>
              </div>

              <div className="product-info">
                <div>
                  <span className="product-code">{product.code}</span>
                  <h3>{product.name}</h3>
                </div>

                <span className="product-price">{product.price}</span>
              </div>

              <button className="product-button">
                VIEW PRODUCT →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Drop;