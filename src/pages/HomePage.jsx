import React from "react";
import NavBar from "../components/NavBar";
import Carousel from "../components/Carousel";
import Product from "../components/ProductCard";
import ClientLogo from "../components/ClientLogosCarousel";
import { useTranslation } from "react-i18next";

import "../styles/homePage.css";
import logo from "../img/logo.jpg";
import tip1 from "../img/CREMAS.png";
import logopaño from "../img/LOGOPM.png";
import logobrillo from "../img/LOGOBM.png";
import logocrema from "../img/LOGOCM.png";

// import embalaje from "../img"

const HomePage = () => {
  //Translation
  const [t, i18n] = useTranslation("global");

  return (
    <div className="homePage">
      <div className="section_1">
        <Carousel />
      </div>

      <div>
        <Product />
      </div>

      {/* SECCIÓN 3 */}
      <div className="jewelry-cardgrande">
        <h2>{t("seccion3.tittleh2")}</h2>
        <div className="jewelry-card">
          <div className="jcard">
            <div className="content">
              <h2>{t("seccion3.subtittle")}</h2>
              <img src={logopaño} alt="logopaño" />
              <a href="/" className="explore-btn">
                {t("seccion3.boton")}
              </a>
            </div>
            <div className="image">
              <img src={tip1} alt="Jewelry" />
            </div>
          </div>
          <div className="jcard">
            <div className="content">
              <h2>{t("seccion3.subtittle")}</h2>
              <img src={logobrillo} alt="logobrillo" />
              <a href="/" className="explore-btn">
                {t("seccion3.boton")}
              </a>
            </div>
            <div className="image">
              <img src={tip1} alt="Jewelry" />
            </div>
          </div>
          <div className="jcard">
            <div className="content">
              <h2>{t("seccion3.subtittle")}</h2>
              <img src={logocrema} alt="logocrema" />
              <a href="/" className="explore-btn">
                {t("seccion3.boton")}
              </a>
            </div>
            <div className="image">
              <img src={tip1} alt="Jewelry" />
            </div>
          </div>
        </div>
      </div>

      <div>
        <ClientLogo />
      </div>

      <div className="section_4">
        <div className="services-container">
          <h2>{t("seccion5.tittleh4")}</h2>
          <div className="services-content">
            <div className="service-item">
              <div className="service-image">
                <img src="path/to/your-image1.jpg" alt="Solicitar Cita" />
              </div>
              <div className="service-description">
                <h3>{t("seccion5.subtittle1")}</h3>
                <p>{t("seccion5.text1")}</p>
                <a href="#" className="service-link">
                  Reservar
                </a>
              </div>
            </div>
            <div className="service-item">
              <div className="service-image">
                <img src="path/to/your-image2.jpg" alt="Embalaje" />
              </div>
              <div className="service-description">
                <h3>{t("seccion5.subtittle2")}</h3>
                <p>{t("seccion5.text2")}</p>
                <a href="#" className="service-link">
                  Descubrir los embalajes
                </a>
              </div>
            </div>
            <div className="service-item">
              <div className="service-image">
                <img src="path/to/your-image3.jpg" alt="Recoge en Tienda" />
              </div>
              <div className="service-description">
                <h3>{t("seccion5.subtittle3")}</h3>
                <p>{t("seccion5.text3")}</p>
                <a href="#" className="service-link">
                  Descubrir cómo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
