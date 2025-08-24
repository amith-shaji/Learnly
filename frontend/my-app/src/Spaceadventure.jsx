import React, { useState } from "react";
import { planets } from "./data";
import './Login.css';
const Spaceadventure = () => {
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  return (
    <div className="container text-center mt-3 content">
      <h1 className="text-primary mb-4 display-4 font-weight-bold">🌌 Space Adventure 🚀</h1>
      {!selectedPlanet ? (
        <div className="row">
          {planets.map((planet) => (
            <div key={planet.id} className="col-md-4 mb-4">
              <div
                className="card p-3 shadow-lg border-0 planet-card bg-light"
                onClick={() => setSelectedPlanet(planet)}
                style={{ 
                  cursor: "pointer", 
                  transition: "transform 0.3s, box-shadow 0.3s",
                  borderRadius: "20px"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
                }}
              >
                <img
                  src={planet.image}
                  className="card-img-top rounded-circle mx-auto"
                  alt={planet.name}
                  style={{ 
                    height: "150px", 
                    width: "150px", 
                    objectFit: "cover", 
                    border: "4px solid #fff",
                    boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title text-primary font-weight-bold">{planet.name}</h5>
                  <p className="card-text text-muted">{planet.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-4 shadow-lg border-0 bg-light" style={{ borderRadius: "20px" }}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="text-primary display-4 font-weight-bold">{selectedPlanet.name}</h2>
            <button 
              className="btn btn-danger btn-lg" 
              onClick={() => setSelectedPlanet(null)}
              style={{ borderRadius: "10px" }}
            >
              Back
            </button>
          </div>
          <img
            src={selectedPlanet.image}
            className="img-fluid rounded mx-auto d-block"
            alt={selectedPlanet.name}
            style={{ 
              maxHeight: "300px", 
              border: "6px solid #fff",
              boxShadow: "0 0 20px rgba(0, 0, 0, 0.1)"
            }}
          />
          <div className="mt-4 text-left">
            <p className="h5"><strong>Description:</strong> {selectedPlanet.description}</p>
            <p className="h5"><strong>Size:</strong> {selectedPlanet.size}</p>
            <p className="h5"><strong>Gravity:</strong> {selectedPlanet.gravity}</p>
            <h4 className="mt-4 text-primary font-weight-bold">🌟 Fun Facts:</h4>
            <ul className="list-group">
              {selectedPlanet.funFacts.map((fact, index) => (
                <li 
                  key={index} 
                  className="list-group-item h5 text-muted"
                  style={{ borderRadius: "10px" }}
                >
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Spaceadventure;