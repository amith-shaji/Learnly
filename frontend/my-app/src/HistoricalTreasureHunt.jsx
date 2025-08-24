import React, { useState } from "react";
import "./Login.css";

const HistoricalTreasureHunt = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedFigure, setSelectedFigure] = useState(null);

  const locations = [
    {
      id: 1,
      name: "Pyramids of Giza",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kheops-Pyramid.jpg",
      facts: [
        "Built over 4,500 years ago during the reign of Pharaoh Khufu.",
        "The Great Pyramid was the tallest man-made structure for over 3,800 years.",
        "The pyramids were built as tombs for pharaohs and their queens.",
        "This is the only surviving Wonder of the Ancient World.",
      ],
    },
    {
      id: 2,
      name: "The Colosseum",
      image: "/colosseum.jpg",
      facts: [
        "Built in 80 AD, it could hold up to 80,000 spectators.",
        "It was used for gladiatorial contests and public spectacles.",
        "The Colosseum is one of the New Seven Wonders of the World.",
      ],
    },
    {
      id: 3,
      name: "The Great Wall of China",
      image: "/wall.jpg",
      facts: [
        "Built over 2,000 years ago to protect China from invasions.",
        "It stretches over 13,000 miles (21,000 km).",
        "The wall was built by soldiers, peasants, and prisoners.",
        "It is one of the New Seven Wonders of the World.",
      ],
    },
    {
      id: 4,
      name: "Machu Picchu",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Machu_Picchu%2C_Peru.jpg",
      facts: [
        "Built in the 15th century by the Inca Empire.",
        "It was abandoned during the Spanish conquest and rediscovered in 1911.",
        "Machu Picchu is often called the 'Lost City of the Incas.'",
        "It is one of the New Seven Wonders of the World.",
      ],
    },
    {
      id: 5,
      name: "Taj Mahal",
      image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Taj_Mahal_%28Edited%29.jpeg",
      facts: [
        "Built in 1632 by Emperor Shah Jahan in memory of his wife Mumtaz Mahal.",
        "It took 22 years and 20,000 workers to complete.",
        "The Taj Mahal is made of white marble and is a UNESCO World Heritage Site.",
        "It is one of the New Seven Wonders of the World.",
      ],
    },
    {
      id: 6,
      name: "Christ the Redeemer",
      image: "/statue.jpg",
      facts: [
        "Completed in 1931, standing 98 feet (30 meters) tall.",
        "It is one of the largest Art Deco statues in the world.",
        "The statue is located on the peak of Corcovado Mountain.",
        "It is one of the New Seven Wonders of the World.",
      ],
    },
    {
      id: 7,
      name: "Petra",
      image: "/petra.jpg",
      facts: [
        "An ancient city carved into red sandstone cliffs.",
        "It was the capital of the Nabataean Kingdom around 300 BC.",
        "Also known as the 'Rose City' due to its pink-colored stone.",
        "It is one of the New Seven Wonders of the World.",
      ],
    },
    {
      id: 8,
      name: "Chichen Itza",
      image: "/itza.jpeg",
      facts: [
        "Built by the Maya civilization between 600-900 AD.",
        "One of the largest Maya cities and an important cultural center.",
        "Famous for the Temple of Kukulcán, a step pyramid.",
        "It is one of the New Seven Wonders of the World.",
      ],
    },
    {
      id: 9,
      name: "Stonehenge",
      image: "/sto.jpg",
      facts: [
        "A prehistoric monument dating back to around 3000 BC.",
        "Its massive stones are aligned with astronomical events.",
        "The purpose of Stonehenge remains a mystery.",
        "It is one of the most famous Neolithic sites in the world.",
      ],
      
    },
      {
        id: 10,
        name: "Mount Rushmore",
        image: "/mount.jpeg",
        facts: [
          "Features the faces of four U.S. Presidents: Washington, Jefferson, Roosevelt, and Lincoln.",
          "Carved between 1927 and 1941.",
          "Located in the Black Hills of South Dakota, USA.",
        ],
        
      },
      {
        id: 11,
        name: "Eiffel Tower",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg",
        facts: [
          "Built in 1889 for the World's Fair in Paris.",
          "Stands 330 meters tall and was the tallest structure in the world until 1930.",
        ],
       
      },

    
  ];
  
  const handleLocationClick = (location) => {
    setSelectedLocation(location);
  };

  return (
    <div className="container mt-5 content">
      <h1 className="text-center mb-4 display-4 text-primary">Historical Treasure Hunt</h1>

      <div className="row">
        {/* Locations List */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-lg h-100">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">Historical Locations</h2>
            </div>
            <div className="card-body p-0">
              <div className="list-group" style={{ maxHeight: "600px", overflowY: "auto" }}>
                {locations.map((location) => (
                  <button
                    key={location.id}
                    className={`list-group-item list-group-item-action ${
                      selectedLocation?.id === location.id ? "active" : ""
                    }`}
                    onClick={() => handleLocationClick(location)}
                    style={{ cursor: "pointer" }}
                  >
                    <h5 className="mb-1">{location.name}</h5>
                    <small className="text-muted">Click to view details</small>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="col-md-8">
          <div className="card shadow-lg h-100">
            <div className="card-header bg-success text-white">
              <h2 className="mb-0">Location Details</h2>
            </div>
            <div className="card-body">
              {selectedLocation ? (
                <>
                  <h3 className="text-center text-success mb-4">{selectedLocation.name}</h3>
                  <img
                    src={selectedLocation.image}
                    alt={selectedLocation.name}
                    className="img-fluid rounded mb-4"
                    loading="lazy"
                    style={{ width: "100%", maxHeight: "300px", objectFit: "cover" }}
                  />
                  <div className="alert alert-info">
                    <h4 className="alert-heading">📚 Fun Facts</h4>
                    <ul className="mb-0">
                      {selectedLocation.facts.map((fact, index) => (
                        <li key={index} className="my-2">
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <div className="text-center mt-5">
                  <h4 className="text-muted">🌍 Select a location from the list</h4>
                  <p className="text-muted mt-3">Click any historical site to view its details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalTreasureHunt;
