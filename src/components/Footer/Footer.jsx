import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          <h2 className="footer-logo">Project Scout</h2>

          <p className="footer-description">
            AI-powered drone intelligence platform for monitoring,
            inspection, surveillance, and data-driven decision making.
          </p>

          <div className="footer-socials">
            <a href="#">📧</a>
            <a href="#">💼</a>
            <a href="#">🐦</a>
            <a href="#">📷</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Alerts</a></li>
            <li><a href="#">Dashboard</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Project Scout. All rights reserved.</p>

        <div className="footer-policy">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;