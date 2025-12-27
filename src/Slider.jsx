

import "./Sliser.css";

function Slider() {
  return (
    <>
      {/* NAVBAR */}
      <header className="header">
        <div className="logo">PRODEVANS</div>
        <nav>
          <ul>
            <li>English</li>
            <li>Home</li>
            <li>Services</li>
            <li>Products</li>
            <li>Company</li>
            <li>Insights</li>
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="service-label">SERVICE</div>

          <h1>Intelligent IT Automation</h1>

          <p>
            Streamline operations, reduce errors, and increase efficiency through
            smart, end-to-end automation tools.
          </p>
        </div>
      </section>
    </>
  );
}

export default Slider;
