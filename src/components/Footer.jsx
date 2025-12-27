import React from "react";
import "../styles/footer.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  //Translation
  const [t, i18n] = useTranslation("global");

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section about">
          <h3>{t("footer.tittle1")}</h3>
          <p>{t("footer.text1")}</p>
        </div>
        <div className="footer-section quick-links">
          <h3>{t("footer.tittle2")}</h3>
          <ul>
            <li>
              <Link to="/" className="footer-item">
                {t("footer.subt1")}
              </Link>
            </li>
            <li>
              <Link to="/product" className="footer-item">
                {t("footer.subt2")}
              </Link>
            </li>
            <li>
              <Link to="/tips" className="footer-item">
                {t("footer.subt3")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="footer-item">
                {t("footer.subt4")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer-item">
                {t("footer.subt5")}
              </Link>
            </li>
          </ul>
        </div>
        <div className="footer-section customer-support">
          <h3>{t("footer.tittle3")}</h3>
          <ul>
            <li>
              <Link to="/contact" className="footer-item">
                {t("footer.subt6")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="social-icon">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-youtube"></i>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
        </div>
        <p>&copy; 2025 Sioux Inka</p>
      </div>
    </footer>
  );
};

export default Footer;
