import React from "react";
import NavBar from "../components/NavBar";
import CatalogPage from "../components/CatalogPage";
import "../styles/product.css";
import catalogo from "../img/catalogo1.png";

const Product = () => {
  return (
    <div className="Product">
      <div className="catalog-banner">
        <div className="banner-overlay">
          <h2 className="banner-title">Descubre Nuestra Colección</h2>
          <p className="banner-subtitle">
            Joyas exclusivas que cuentan historias
          </p>
          <img src={catalogo} alt="catalogo" />
        </div>
      </div>
      <CatalogPage />
    </div>
  );
};

export default Product;
