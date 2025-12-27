import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";
import Logo from "../img/LOGO_SI.png";
import { useTranslation } from "react-i18next";

//Idiomas
import español from "../img/es.png";
import ingles from "../img/en.png";

const Navbar = () => {
  //Translation
  const [t, i18n] = useTranslation("global");

  //Menu responsive
  const [menu, setMenu] = useState(false);

  const handleMenu = () => {
    setMenu(!menu);
  };

  const closeMenu = () => {
    setMenu(false);
  };

  return (
    <>
      {/* Barra superior */}
      <div className="top-bar">
        <div className="social-icons">
          <a href="#" className="social-link">
            <i className="fab fa-facebook-f"></i> {/* Facebook */}
          </a>
          <a href="#" className="social-link">
            <i className="fab fa-instagram"></i> {/* Instagram */}
          </a>
          <a href="#" className="social-link">
            <i className="fab fa-whatsapp"></i> {/* WhatsApp */}
          </a>
        </div>
        <div className="right-icons">
          <div>
            <ul className="language-selector">
              <li onClick={closeMenu}>
                <img
                  onClick={() => i18n.changeLanguage("es")}
                  className="flag"
                  src={español}
                  alt="español"
                />
                <h3 onClick={closeMenu}>{t("navBar.nb6")}</h3>
              </li>
              <li onClick={closeMenu}>
                <img
                  onClick={() => i18n.changeLanguage("en")}
                  className="flag"
                  src={ingles}
                  alt="ingles"
                />
                <h3 onClick={closeMenu}>{t("navBar.nb7")}</h3>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <div className="navbar">
        <div className="logo">
          <img src={Logo} alt="Logo" className="logo-icon" />
        </div>
        <div className="menu">
          <Link to="/" className="navbar-item" onClick={closeMenu}>
            {t("navBar.nb1")}
          </Link>
          <Link to="/product" className="navbar-item" onClick={closeMenu}>
            {t("navBar.nb2")}
          </Link>
          <Link to="/tips" className="navbar-item" onClick={closeMenu}>
            {t("navBar.nb3")}
          </Link>
          <Link to="/about" className="navbar-item" onClick={closeMenu}>
            {t("navBar.nb4")}
          </Link>
          <Link to="/contact" className="navbar-item" onClick={closeMenu}>
            {t("navBar.nb5")}
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
