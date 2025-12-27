import React from "react";
import NavBar from "../components/NavBar";
import "../styles/about.css";
import brillo from "../img/BRILLO_ORO.png";

const About = () => {
  return (
    <div className="container">
      <div className="card">
        <img src={brillo} alt="CLA Shooting Brake EQ" className="card-image" />
        <div className="card-content">
          <h3>Der neue CLA Shooting Brake mit EQ Technologie</h3>
          <p>
            Das Beste aus den Welten der Sportlichkeit und Vielseitigkeit. Bald
            verfügbar.
          </p>
          <div className="buttons">
            <button className="btn">Mehr erfahren</button>
          </div>
        </div>
      </div>

      <div className="card">
        <img
          src={brillo}
          alt="Neuer CLA Shooting Brake"
          className="card-image"
        />
        <div className="card-content">
          <h3>Der brandneue CLA Shooting Brake</h3>
          <p>
            Genießen Sie Sportlichkeit und Vielseitigkeit ohne Kompromisse. Bald
            verfügbar.
          </p>
          <div className="buttons">
            <button className="btn">Mehr erfahren</button>
          </div>
        </div>
      </div>

      <div className="card">
        <img
          src={brillo}
          alt="Sommerort Mercedes-Benz"
          className="card-image"
        />
        <div className="card-content">
          <h3>Der Sommerort von Mercedes-Benz auf Sylt</h3>
          <p>
            Vom 4. Juli bis zum 31. August öffnet Mercedes-Benz seinen
            einzigartigen Treffpunkt in Kampen.
          </p>
          <div className="buttons">
            <button className="btn">Mehr erfahren</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
