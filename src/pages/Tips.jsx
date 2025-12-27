import React from "react";
import "../styles/tips.css"; // Archivo CSS para estilo
import bannerImage from "../img/portada1.jpg"; // Asegúrate de que la ruta sea correcta

const Tips = () => {
  return (
    <div className="tips-container">
      {/* Banner Principal */}
      <div className="banner">
        <img src={bannerImage} alt="Tips Banner" className="banner-img" />
        <div className="banner-text">
          <h1>Cómo usar tu Paño Mágico</h1>
          <p>Descubre cómo limpiar y mantener tu joyería con tu Paño Mágico.</p>
        </div>
      </div>

      {/* Sección de Consejos con Video y Lista de Pasos */}
      <div className="tip-section">
        <div className="tip-content">
          {/* Descripción y Lista de Pasos */}
          <div className="tip-text">
            <h2>Pasos para limpiar tu Paño Mágico:</h2>
            <ul className="step-list">
              <li>1. Coloca el Paño Mágico sobre la superficie de tu joya.</li>
              <li>2. Frote suavemente para remover suciedad y manchas.</li>
              <li>
                3. Usa el Paño Mágico en movimientos circulares para mejores
                resultados.
              </li>
              <li>
                4. Guarda el Paño en un lugar seco para mantener su efectividad.
              </li>
            </ul>
          </div>

          {/* Video a la derecha */}
          <div className="tip-video">
            <img
              src="https://www.youtube.com/watch?v=orHkDYNFwEg&list=RDGMEMJQXQAmqrnmK1SEjY_rKBGAVMPAAvNmoqDq0&index=12" // Cambia esto con el link o archivo de tu video
              alt="Video Paño Mágico"
              className="video-thumbnail"
            />
            <p>Ver video demostrativo</p>
          </div>
        </div>
      </div>

      {/* Aquí puedes agregar más contenido si lo necesitas */}
    </div>
  );
};

export default Tips;
