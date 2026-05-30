import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-brand">
        <h2>Amit Portfolio</h2>
        <p>Built with React JS</p>
      </div>

      <div className="footer-links">
        <h3>Quick Links</h3>

        <ul>
          <li>
            <a href="#home">Home</a>
          </li>

          <li>
            <a href="#work">Work</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>

      <div className="footer-social">
        <h3>Connect</h3>

        <ul>
          <li>
            <a href="https://github.com">
              GitHub
            </a>
          </li>

          <li>
            <a href="https://linkedin.com">
              LinkedIn
            </a>
          </li>

          <li>
            <a href="mailto:amit@gmail.com">
              Email
            </a>
          </li>
        </ul>
      </div>

      <div className="footer-top-btn">
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          Back To Top
        </button>
      </div>

      <hr className="footer-divider" />

      <p className="copyright">
        © {currentYear} Amit Portfolio. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;