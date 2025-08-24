import React, { useState, useEffect } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { motion, AnimatePresence } from 'framer-motion';
import { countryData,animals } from './data';
import './Login.css';
const WorldExplorer = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [gameMode, setGameMode] = useState('explore');
  const [score, setScore] = useState(0);
  const [foundAnimals, setFoundAnimals] = useState([]);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [feedback, setFeedback] = useState('');

  const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

  useEffect(() => {
    if (gameMode === 'hunt') {
      setCurrentChallenge(animals[Math.floor(Math.random() * animals.length)]);
    }
  }, [gameMode]);

  const handleCountryClick = (geo) => {
    console.log("Clicked Geo Properties:", geo.properties);
    const countryName = geo.properties.name;
    const country = countryData[countryName];

    if (country) {
      setSelectedCountry(country);
      if (gameMode === 'hunt' && countryName === currentChallenge?.region) {
        setScore(score + 10);
        setFoundAnimals([...foundAnimals, currentChallenge]);
        setCurrentChallenge(animals[Math.floor(Math.random() * animals.length)]);
        setFeedback("Correct! 🎉 +10 points!");
      }
    } else {
      setSelectedCountry(null); // Clear selection if no data
      setFeedback(`No data available for ${countryName}. Try another country! 🌍`);
    }

    setTimeout(() => setFeedback(''), 3000);
  };

  return (
    <div className="container-fluid p-5 bg-light min-vh-100 content">
      <div className="text-center mb-4">
        <h1 className="display-4 text-primary">🌍 World Explorer Adventure! 🗺️</h1>
        <div className="d-flex justify-content-center gap-3">
          <button
            onClick={() => setGameMode('explore')}
            className={`btn ${gameMode === 'explore' ? 'btn-danger' : 'btn-primary'} btn-lg`}
          >
            🌟 Explore
          </button>
          <button
            onClick={() => setGameMode('hunt')}
            className={`btn ${gameMode === 'hunt' ? 'btn-danger' : 'btn-primary'} btn-lg`}
          >
            🐾 Animal Hunt
          </button>
        </div>
      </div>
      <div className="row">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body p-0">
              <ComposableMap projection="geoMercator">
                <ZoomableGroup center={[10, 20]} zoom={0.8}>
                  <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                      geographies.map((geo) => (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          onClick={() => handleCountryClick(geo)}
                          style={{
                            default: {
                              fill: "#E0E0E0",
                              stroke: "#FFF",
                              strokeWidth: 0.5,
                              outline: "none",
                            },
                            hover: {
                              fill: "#FF6B6B",
                              cursor: "pointer",
                            },
                            pressed: {
                              fill: "#FF4757",
                            },
                          }}
                        />
                      ))
                    }
                  </Geographies>
                </ZoomableGroup>
              </ComposableMap>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <AnimatePresence>
            {selectedCountry && (
              <motion.div
                className="card shadow mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="card-body">
                  <h2 className="card-title">
                    {selectedCountry.flag} {selectedCountry.name}
                  </h2>
                  <div className="card-text">
                    <p>🏛️ Capital: {selectedCountry.capital}</p>
                    <p>🏰 Landmark: {selectedCountry.landmark}</p>
                    <p>🐾 National Animal: {selectedCountry.animal}</p>
                    <p className="text-success">✨ {selectedCountry.funFact}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {gameMode === 'hunt' && (
            <div className="card shadow mb-4">
              <div className="card-body">
                <h3 className="card-title">Find the {currentChallenge?.name}!</h3>
                <p className="card-text">
                  Found: {foundAnimals.map(a => a.name).join(', ')}
                </p>
                <p className="card-text text-warning">⭐ Score: {score}</p>
              </div>
            </div>
          )}

          {feedback && (
            <div className="alert alert-info">
              {feedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorldExplorer;