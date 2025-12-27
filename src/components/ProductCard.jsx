import React from "react";
import "../styles/productCard.css";
import { useTranslation } from "react-i18next";

import paño from "../img/PAÑOS.png";
import brillo from "../img/BRILLOS.png";
import crema from "../img/CREMAS.png";

const categories = [
  {
    title: "Gold Ring",
    image: paño,
    hasButton: true,
  },
  {
    title: "Diamond",
    image: brillo,
    hasButton: true,
  },
  {
    title: "Earrings",
    image: crema,
    hasButton: true,
  },
];

const ProductCard = () => {
  //Translation
  const [t, i18n] = useTranslation("global");

  return (
    <section className="product-section">
      <h2 className="section-title">{t("home.tittleh")}</h2>
      <div className="category-container">
        {categories.map((item, index) => (
          <div
            key={index}
            className="category-card"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <div className="text-overlay">
              <h3>{item.title}</h3>
              <div className="underline" />
              {item.hasButton && (
                <button className="shop-button">SHOP NOW</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCard;
