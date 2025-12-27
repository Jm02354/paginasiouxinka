import React, { useState } from "react";
import "../styles/CatalogPage.css";

import pañogrande from "../img/PAÑOS.png";
import brillo from "../img/BRILLOS.png";
import crema from "../img/CREMAS.png";

// PAÑOS MÁGICOS GRANDES
import PGAZUL from "../img/PG-AZUL.png";
import PGBEIGE from "../img/PG-BEIGE.png";
import PGBLANCO from "../img/PG-BLANCO.png";
import PGROSADO from "../img/PG-ROSADO.png";
import PGVERDE from "../img/PG-VERDE.png";
import PGPLOMO from "../img/PG-PLOMO.png";

// PAÑOS MÁGICOS GRANDES ABIERTOS
import PGAAZUL from "../img/PGA-AZUL.png";
import PGABEIGE from "../img/PGA-BEIGE.png";
import PGABLANCO from "../img/PGA-BLANCO.png";
import PGAROSADO from "../img/PGA-ROSADO.png";
import PGAVERDE from "../img/PGA-VERDE.png";
import PGAPLOMO from "../img/PGA-PLOMO.png";

// PAÑOS MÁGICOS GRANDES CON LOGO
import PGLAZUL from "../img/PGL-AZUL.png";
import PGLBEIGE from "../img/PGL-BEIGE.png";
import PGLBLANCO from "../img/PGL-BLANCO.png";
import PGLROSADO from "../img/PGL-ROSADO.png";
import PGLVERDE from "../img/PGL-VERDE.png";
import PGLPLOMO from "../img/PGL-PLOMO.png";

// PAÑOS MÁGICOS CHICOS
import PCAZUL from "../img/PC-AZUL.png";
import PCBEIGE from "../img/PC-BEIGE.png";
import PCBLANCO from "../img/PC-BLANCO.png";
import PCROSADO from "../img/PC-ROSADO.png";
import PCVERDE from "../img/PC-VERDE.png";
import PCPLOMO from "../img/PC-PLOMO.png";

// PAÑOS MÁGICOS CHICOS ABIERTOS
import PCAAZUL from "../img/PCA-AZUL.png";
import PCABEIGE from "../img/PCA-BEIGE.png";
import PCABLANCO from "../img/PCA-BLANCO.png";
import PCAROSADO from "../img/PCA-ROSADO.png";
import PCAVERDE from "../img/PCA-VERDE.png";
import PCAPLOMO from "../img/PCA-PLOMO.png";

// PAÑOS MÁGICOS CHICOS CON LOGO
import PCLAZUL from "../img/PCL-AZUL.png";
import PCLBEIGE from "../img/PCL-BEIGE.png";
import PCLBLANCO from "../img/PCL-BLANCO.png";
import PCLROSADO from "../img/PCL-ROSADO.png";
import PCLVERDE from "../img/PCL-VERDE.png";
import PCLPLOMO from "../img/PCL-PLOMO.png";

// PAÑO MÁGICO UNA HOJA
import PC1HOJA from "../img/PC1HOJA.png";

// Brillos
import brilloplata from "../img/BRILLO_PLATA.png";
import brillooro from "../img/BRILLO_ORO.png";
import brillobijoux from "../img/BRILLO_BIJOUX.png";

// Crema
import crema1 from "../img/CREMA_MÁGICA.png";

// Definir las imágenes para cada color y para los productos con logo
const imagesByColor = {
  blue: {
    grande: PGAZUL,
    chico: PCAZUL,
    grandeLogo: PGLAZUL,
    chicoLogo: PCLAZUL,
    grandeAbierto: PGAAZUL,
    chicoAbierto: PCAAZUL,
    grandeAbiertoLogo: PGAAZUL,
    chicoAbiertoLogo: PCAAZUL,
  },
  beige: {
    grande: PGBEIGE,
    chico: PCBEIGE,
    grandeLogo: PGLBEIGE,
    chicoLogo: PCLBEIGE,
    grandeAbierto: PGABEIGE,
    chicoAbierto: PCABEIGE,
    grandeAbiertoLogo: PGABEIGE,
    chicoAbiertoLogo: PCABEIGE,
  },
  white: {
    grande: PGBLANCO,
    chico: PCBLANCO,
    grandeLogo: PGLBLANCO,
    chicoLogo: PCLBLANCO,
    grandeAbierto: PGABLANCO,
    chicoAbierto: PCABLANCO,
    grandeAbiertoLogo: PGABLANCO,
    chicoAbiertoLogo: PCABLANCO,
  },
  pink: {
    grande: PGROSADO,
    chico: PCROSADO,
    grandeLogo: PGLROSADO,
    chicoLogo: PCLROSADO,
    grandeAbierto: PGAROSADO,
    chicoAbierto: PCAROSADO,
    grandeAbiertoLogo: PGAROSADO,
    chicoAbiertoLogo: PCAROSADO,
  },
  green: {
    grande: PGVERDE,
    chico: PCVERDE,
    grandeLogo: PGLVERDE,
    chicoLogo: PCLVERDE,
    grandeAbierto: PGAVERDE,
    chicoAbierto: PCAVERDE,
    grandeAbiertoLogo: PGAVERDE,
    chicoAbiertoLogo: PCAVERDE,
  },
  gray: {
    grande: PGPLOMO,
    chico: PCPLOMO,
    grandeLogo: PGLPLOMO,
    chicoLogo: PCLPLOMO,
    grandeAbierto: PGAPLOMO,
    chicoAbierto: PCAPLOMO,
    grandeAbiertoLogo: PGAPLOMO,
    chicoAbiertoLogo: PCAPLOMO,
  },
};

const collections = [
  { id: 1, title: "Paños Mágicos", image: pañogrande },
  { id: 2, title: "Brillos Mágicos", image: brillo },
  { id: 3, title: "Cremas Mágicas", image: crema },
  { id: 4, title: "Promociones" },
];

const productsByCollection = {
  1: [
    {
      name: "Paño Mágico grande - doble hoja",
      image: PGAZUL,
      hasColors: true,
      price: "S/ 3.50 por unidad",
      colors: ["blue", "beige", "white", "pink", "green", "gray"],
    },
    {
      name: "Paño Mágico chico - doble hoja",
      image: PCAZUL,
      hasColors: true,
      price: "S/ 2.50 por unidad",
      colors: ["blue", "beige", "white", "pink", "green", "gray"],
    },
    {
      name: "Paño Mágico chico - una hoja",
      image: PC1HOJA,
      hasColors: false,
      price: "S/ 2.00 por unidad",
    },
    {
      name: "Paño Mágico grande con Logo - doble hoja",
      image: PGLAZUL,
      hasColors: true,
      price: "S/ 3.50 - Solo pedidos por 50, 100 y más",
      colors: ["blue", "beige", "white", "pink", "green", "gray"],
    },
    {
      name: "Paño Mágico chico con Logo - doble hoja",
      image: PCLAZUL,
      hasColors: true,
      price: "S/ 2.50 - Solo pedidos por 50, 100 y más",
      colors: ["blue", "beige", "white", "pink", "green", "gray"],
    },
  ],
  2: [
    {
      name: "Brillo Mágico Plata - 200ml",
      image: brilloplata,
      price: "S/ 18.00 por unidad",
    },
    {
      name: "Brillo Mágico Oro - 200ml",
      image: brillooro,
      price: "S/ 18.00 por unidad",
    },
    {
      name: "Brillo Mágico Bijoux - 200ml",
      image: brillobijoux,
      price: "S/ 18.00 por unidad",
    },
  ],
  3: [
    {
      name: "Crema Mágica - 120ml",
      image: crema1,
      hasColors: false,
    },
    // {
    //   name: "Crema Mágica",
    //   image: crema1,
    //   hasColors: false,
    // },
  ],
  4: [
    {
      name: "Promoción Paños Mágicos",
      image: "/img/promocion_pano.jpg",
      hasColors: false,
    },
    {
      name: "Promoción Brillos Mágicos",
      image: "/img/promocion_brillo.jpg",
      hasColors: false,
    },
  ],
};

// Component
const CatalogPage = () => {
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [selectedColor, setSelectedColor] = useState({}); // Estado para manejar el color seleccionado de cada producto
  const [hoveredProduct, setHoveredProduct] = useState(null); // Estado para manejar el hover (abierto o cerrado)

  const handleBack = () => {
    setSelectedCollection(null);
    resetColors(); // Restablecer el color a azul al regresar al catálogo
  };

  // Función para resetear los colores al valor predeterminado (azul)
  const resetColors = () => {
    setSelectedColor({}); // Esto restablece todos los colores a su valor inicial (sin color seleccionado)
  };

  // Manejo del hover
  const handleMouseEnter = (index) => {
    setHoveredProduct(index); // Mostrar la imagen abierta
  };

  const handleMouseLeave = () => {
    setHoveredProduct(null); // Volver a la imagen cerrada
  };

  // Manejo del cambio de color solo para el producto actual
  const handleColorChange = (color, index) => {
    setSelectedColor((prevState) => ({
      ...prevState,
      [index]: color, // Almacenamos el color solo para el producto actual
    }));
  };

  return (
    <div className="catalog-container">
      <h1 className="catalog-title">Catálogo Exclusivo</h1>

      {!selectedCollection ? (
        <div className="collections-grid">
          {collections.map((col) => (
            <div
              key={col.id}
              className="collection-card elegant-shadow"
              onClick={() => setSelectedCollection(col.id)}
            >
              <div className="collection-image-wrapper elegant-border">
                <img src={col.image} alt={col.title} />
              </div>
              <h3>{col.title}</h3>
            </div>
          ))}
        </div>
      ) : (
        <div className="products-section slide-up">
          <button className="back-button" onClick={handleBack}>
            ← Regresar al catálogo
          </button>
          <div className="products-grid">
            {productsByCollection[selectedCollection].map((prod, index) => (
              <div key={index} className="product-card elegant-shadow">
                <div
                  className="product-image-wrapper elegant-border"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Si es el producto de "una hoja", mostrar solo la imagen estática */}
                  {prod.name === "Paño Mágico chico - una hoja" ? (
                    <img src={prod.image} alt={prod.name} />
                  ) : (
                    <img
                      src={
                        hoveredProduct === index // Si está en hover, mostrar la imagen abierta
                          ? imagesByColor[selectedColor[index] || "blue"][
                              prod.name.includes("Logo")
                                ? `${
                                    prod.name.includes("grande")
                                      ? "grandeAbiertoLogo"
                                      : "chicoAbiertoLogo"
                                  }`
                                : prod.name.includes("grande")
                                ? "grandeAbierto"
                                : "chicoAbierto"
                            ]
                          : imagesByColor[selectedColor[index] || "blue"][
                              prod.name.includes("Logo")
                                ? `${
                                    prod.name.includes("grande")
                                      ? "grandeLogo"
                                      : "chicoLogo"
                                  }`
                                : prod.name.includes("grande")
                                ? "grande"
                                : "chico"
                            ]
                      }
                      alt={prod.name}
                    />
                  )}
                </div>
                <p className="product-name">{prod.name}</p>

                {/* Mostrar los colores solo si el producto tiene colores y no es el de una hoja */}
                {prod.hasColors &&
                  prod.name !== "Paño Mágico chico - una hoja" && (
                    <div className="color-dots">
                      {prod.colors.map((color) => (
                        <span
                          key={color}
                          className={`dot ${color}`}
                          onClick={() => handleColorChange(color, index)}
                        ></span>
                      ))}
                    </div>
                  )}

                <p className="product-price">{prod.price}</p>
                <a
                  href="https://wa.me/51941975992"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="order-button">Haz tu pedido</button>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CatalogPage;
