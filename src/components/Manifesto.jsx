import '../styles/manifesto.css';

function Manifesto() {
  return (
    <section className="manifesto">
      <div className="manifesto-tape" aria-hidden="true">
        <div className="tape tape-one">
          <div className="tape-track tape-track-one">
            <div className="tape-group">
              GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp;
              DUBLIN UNDERGROUND&nbsp;&nbsp;&nbsp; LIMITED RUN&nbsp;&nbsp;&nbsp;
              GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp;
              DUBLIN UNDERGROUND&nbsp;&nbsp;&nbsp; LIMITED RUN&nbsp;&nbsp;&nbsp;
              GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp;
              DUBLIN UNDERGROUND&nbsp;&nbsp;&nbsp; LIMITED RUN&nbsp;&nbsp;&nbsp;
            </div>

            <div className="tape-group">
              GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp;
              DUBLIN UNDERGROUND&nbsp;&nbsp;&nbsp; LIMITED RUN&nbsp;&nbsp;&nbsp;
              GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp;
              DUBLIN UNDERGROUND&nbsp;&nbsp;&nbsp; LIMITED RUN&nbsp;&nbsp;&nbsp;
              GRIT//CITY&nbsp;&nbsp;&nbsp; NEW DROP&nbsp;&nbsp;&nbsp;
              DUBLIN UNDERGROUND&nbsp;&nbsp;&nbsp; LIMITED RUN&nbsp;&nbsp;&nbsp;
            </div>
          </div>
        </div>

        <div className="tape tape-two">
          <div className="tape-track tape-track-two">
            <div className="tape-group">
              BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp; NO RESTOCK&nbsp;&nbsp;&nbsp;
              WEAR IT HARD&nbsp;&nbsp;&nbsp; DROP 001&nbsp;&nbsp;&nbsp;
              BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp; NO RESTOCK&nbsp;&nbsp;&nbsp;
              WEAR IT HARD&nbsp;&nbsp;&nbsp; DROP 001&nbsp;&nbsp;&nbsp;
              BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp; NO RESTOCK&nbsp;&nbsp;&nbsp;
              WEAR IT HARD&nbsp;&nbsp;&nbsp; DROP 001&nbsp;&nbsp;&nbsp;
            </div>

            <div className="tape-group">
              BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp; NO RESTOCK&nbsp;&nbsp;&nbsp;
              WEAR IT HARD&nbsp;&nbsp;&nbsp; DROP 001&nbsp;&nbsp;&nbsp;
              BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp; NO RESTOCK&nbsp;&nbsp;&nbsp;
              WEAR IT HARD&nbsp;&nbsp;&nbsp; DROP 001&nbsp;&nbsp;&nbsp;
              BUILT FOR CONCRETE&nbsp;&nbsp;&nbsp; NO RESTOCK&nbsp;&nbsp;&nbsp;
              WEAR IT HARD&nbsp;&nbsp;&nbsp; DROP 001&nbsp;&nbsp;&nbsp;
            </div>
          </div>
        </div>
      </div>

      <div className="container manifesto-content">
        <div className="manifesto-heading reveal reveal-up">
          <span className="manifesto-label">OUR APPROACH / 002</span>

          <h2>
            Designed to be worn.
            <br />
            Not looked after.
          </h2>
        </div>

        <div className="manifesto-grid">
          <div className="manifesto-statement reveal reveal-left">
            <span>01</span>

            <p>
              Clean silhouettes shaped around movement, wear and everyday city
              life.
            </p>
          </div>

          <div className="manifesto-statement reveal reveal-up">
            <span>02</span>

            <p>
              Limited runs instead of endless restocks. When it&apos;s gone, it
              moves on.
            </p>
          </div>

          <div className="manifesto-statement reveal reveal-right">
            <span>03</span>

            <p>
              Designed in Dublin with a darker, quieter take on modern
              streetwear.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Manifesto;