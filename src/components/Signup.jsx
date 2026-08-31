import '../styles/signup.css';

function Signup() {
  return (
    <section className="signup" id="contact">
      <div className="container signup-grid">
        <div className="signup-copy reveal reveal-left">
          <span className="signup-label">DROP ALERTS / 003</span>

          <h2>
            Get the next
            <br />
            drop first.
          </h2>

          <p>
            Limited releases, new colourways and upcoming GRIT//CITY projects.
            No noise. Just the useful stuff.
          </p>
        </div>

        <form
          className="signup-form reveal reveal-right"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="email">EMAIL ADDRESS</label>

          <div className="signup-input-row">
            <input
              id="email"
              type="email"
              placeholder="you@email.com"
              required
            />

            <button type="submit">
              JOIN →
            </button>
          </div>

          <span className="signup-note">
            Concept form — no emails are collected.
          </span>
        </form>
      </div>
    </section>
  );
}

export default Signup;