import React from "react";
import Slider from "react-slick";
import "../styles/clienteLogos.css";
import { useTranslation } from "react-i18next";

import cliente1 from "../img/cliente1.jpg";
import cliente2 from "../img/cliente2.png";
import cliente3 from "../img/cliente3.png";
import cliente4 from "../img/cliente4.png";
import cliente5 from "../img/cliente5.png";
import cliente6 from "../img/cliente6.png";
import cliente7 from "../img/cliente7.png";
import cliente8 from "../img/cliente8.png";
import cliente9 from "../img/cliente9.png";
import cliente10 from "../img/cliente10.png";

const ClientLogosCarousel = () => {
  // Configuración de Slick Carousel
  const settings = {
    dots: false, // Quitar los puntos de navegación
    infinite: true, // Hacerlo infinito
    speed: 500, // Velocidad de transición
    slidesToShow: 5, // Cuántos logotipos mostrar a la vez
    slidesToScroll: 1, // Cuántos logotipos mover al hacer scroll
    autoplay: true, // Hacer que el carrusel avance automáticamente
    autoplaySpeed: 2000, // Velocidad del autoplay (2 segundos por cada movimiento)
    responsive: [
      {
        breakpoint: 1024, // Ajuste para pantallas medianas
        settings: {
          slidesToShow: 3, // Mostrar 3 logotipos en pantallas medianas
        },
      },
      {
        breakpoint: 768, // Ajuste para pantallas pequeñas
        settings: {
          slidesToShow: 2, // Mostrar 2 logotipos en pantallas pequeñas
        },
      },
      {
        breakpoint: 480, // Ajuste para pantallas móviles
        settings: {
          slidesToShow: 1, // Mostrar 1 logotipo en pantallas muy pequeñas
        },
      },
    ],
  };
  //Translation
  const [t, i18n] = useTranslation("global");
  return (
    <div className="carousel-containers">
      <h2>{t("seccion4.tittleh3")}</h2>
      <Slider {...settings}>
        {/* Aquí van las imágenes de los logotipos de tus clientes */}
        <div>
          <img src={cliente1} alt="Cliente 1" />
        </div>
        <div>
          <img src={cliente2} alt="Cliente 2" />
        </div>
        <div>
          <img src={cliente3} alt="Cliente 3" />
        </div>
        <div>
          <img src={cliente4} alt="Cliente 4" />
        </div>
        <div>
          <img src={cliente5} alt="Cliente 5" />
        </div>
        <div>
          <img src={cliente6} alt="Cliente 6" />
        </div>
        <div>
          <img src={cliente7} alt="Cliente 7" />
        </div>
        <div>
          <img src={cliente8} alt="Cliente 8" />
        </div>
        <div>
          <img src={cliente9} alt="Cliente 9" />
        </div>
        <div>
          <img src={cliente10} alt="Cliente 10" />
        </div>
      </Slider>
    </div>
  );
};

export default ClientLogosCarousel;
