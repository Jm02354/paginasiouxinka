import React from "react";
import NavBar from "../components/NavBar";
import "../styles/contact.css";
import contact from "../img/contacto.jpg";
import { useTranslation } from "react-i18next";

const Contact = () => {
  //Translation
  const [t, i18n] = useTranslation("global");

  return (
    <div className="contact-section">
      <div className="contact-header">
        <div className="contact-section-left">
          <div className="image-container">
            <img
              src="your-image-path.jpg"
              alt="Jewelry Box"
              className="contact-image"
            />
          </div>
        </div>
        <div className="contact-section-right">
          <h2>CONTACTAR CON NOSOTROS</h2>
          <p>
            Bienvenido al Servicio de Atención al Cliente de Carrera y Carrera.
            Estamos aquí para ayudarle con sus pedidos en línea, preguntas sobre
            nuestras colecciones y servicios exclusivos. ¿Necesita ayuda para
            elegir una pieza, concertar una cita o tiene alguna consulta?
            Estamos a su disposición.
          </p>
        </div>
      </div>
      <div className="contact-options">
        <div className="option">
          <i className="fas fa-phone-alt"></i>
          <h3>{t("contact.subtittle1")}</h3>
          <p>{t("contact.p")}</p>
          <p>{t("contact.p1")}</p>
          <p>{t("contact.p2")}</p>
        </div>

        <div className="option">
          <i className="fas fa-envelope"></i>
          <h3>{t("contact.subtittle2")}</h3>
          <p>{t("contact.p3")}</p>
          <p>{t("contact.p4")}</p>
          <button className="cta-button">{t("contact.btncnt")}</button>
        </div>

        <div className="option">
          <i className="fas fa-store"></i>
          <h3>{t("contact.subtittle3")}</h3>
          <p>{t("contact.p5")}</p>
          <p>{t("contact.p6")}</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
