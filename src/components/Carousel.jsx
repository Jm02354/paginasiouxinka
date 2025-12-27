// src/components/Carousel.jsx
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/carousel.css";

// 👇 Importar imágenes desde src/img
import portada1 from "../img/Banner_web_paño_mágico.jpg";
import portada2 from "../img/portada2.jpg";
import portada3 from "../img/portada3.jpg";

const images = [portada1, portada2, portada3];

const Carousel = () => {
  const settings = {
    dots: true, // Activa bullets
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    fade: true,
    pauseOnHover: false,
  };

  return (
    <div className="carousel-container">
      <Slider {...settings}>
        {images.map((img, i) => (
          <div className="carousel-slide" key={i}>
            <img src={img} alt={`Slide ${i}`} />
            <div className="carousel-overlay">
              {/* <h2>HIGH JEWELRY</h2> */}
              <button>DESCUBRIR LA COLECCIÓN</button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
