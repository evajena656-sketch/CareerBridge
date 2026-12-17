import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <h2>
            CareerBridge<span>.</span>
          </h2>

          <p>
            Building connections between students
            and meaningful career opportunities.
          </p>
        </div>

        <div className="footer-contact">
          <span>HAVE A QUESTION?</span>

          <a href="mailto:support@careerbridge.com">
            Get in touch <span>↗</span>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 CareerBridge. All rights reserved.</p>
        <span>Designed for the next generation.</span>
      </div>
    </footer>
  );
}

export default Footer;