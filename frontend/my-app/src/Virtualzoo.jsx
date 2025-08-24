import React, { useState } from 'react';
import { intro, list } from './data';
import './Virtualzoo.css';
import './Login.css';

const Virtualzoo = () => {
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const handleAnimalClick = (animal) => {
    setSelectedAnimal(animal);
  };

  return (
    <div className="virtual-zoo content">
      <h1 className="zoo-title">{intro.title}</h1>
      <p className="zoo-description">{intro.description}</p>

      {selectedAnimal ? (
        <div className="animal-details">
          <div
            className="animal-details-header"
            style={{ backgroundColor: selectedAnimal.bg_color }}
          >
            <img
              src={selectedAnimal.img_url}
              alt={selectedAnimal.title}
              className="animal-details-image"
            />
            <h2>{selectedAnimal.title}</h2>
          </div>
          <div className="animal-details-body">
            <p>{selectedAnimal.description}</p>
            <h3>Lifespan: {selectedAnimal.lifespan}</h3>
            <h3>Speed: {selectedAnimal.speed}</h3>
            <h3>Weight: {selectedAnimal.weight}</h3>
            <h3>Fun Facts:</h3>
            <ul>
              {selectedAnimal.facts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </div>
          <button
            className="back-button"
            onClick={() => setSelectedAnimal(null)}
          >
            Back to Zoo
          </button>
        </div>
      ) : (
        <div className="animal-grid">
          {list.map((animal) => (
            <div
              key={animal.id}
              className="animal-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.backgroundColor = '#ffa21c';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = animal.bg_color;
              }}
              onClick={() => handleAnimalClick(animal)}
            >
              <img
                src={animal.img_url}
                alt={animal.title}
                className="animal-image"
              />
              <h3>{animal.title}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Virtualzoo;