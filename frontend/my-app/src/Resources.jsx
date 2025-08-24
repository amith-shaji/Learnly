import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BrowserRouter as Router, Route, Routes,  Navigate} from 'react-router-dom';
import './Login.css';
function Resources({content}) {
  const navigate = useNavigate();;
  const handlePlay = (game) => {
    navigate(`${game}`);
  };

  return (
    <div className="container mt-5">
      <div className="row">
      <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/geography.jpg" alt="World Explorer"/>
              <h5 className="card-title">World Explorer</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('world')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/zoo.jpg" alt="Virtual Zoo"/>
              <h5 className="card-title">Virtual Zoo</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('virtual-zoo')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Hubble_ultra_deep_field.jpg" alt="Space Adventure"/>
              <h5 className="card-title">Space Adventure</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('space-adventure')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/health.jpg" alt="Health and Hygiene"/>
              <h5 className="card-title">Health and Hygiene</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('hygiene')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/history.jpg" alt="Historical Treasure Hunt"/>
              <h5 className="card-title">Historical Treasure Hunt</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('history')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/meditation.jpg" alt="Meditation"/>
              <h5 className="card-title">Exercise and Meditation</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('exercise')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/science.jpeg" alt="Science Explorer"/>
              <h5 className="card-title">Science Explorer</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('science')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/arts.jpeg" alt="Arts and Crafts"/>
              <h5 className="card-title">Arts and Crafts</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('arts')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/mathadv.jpeg" alt="Math Adventure"/>
              <h5 className="card-title">Math Adventure</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('math')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/nature.jpg" alt="Eco Hero Adventure"/>
              <h5 className="card-title">Eco Hero Adventure</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('nature')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/lifeskills.png" alt="Life Skills Academy"/>
              <h5 className="card-title">Life Skills</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('lifeskills')}>
                Explore
              </button>
            </div>
          </div>
        </div>
        <div className="row row-cols-1 row-cols-md-3 g-4">
                        {content.map((resource) => (
                            <div key={resource.guid} className="col">
                                <div className="card h-100 shadow-sm">
                                    <div className="card-body">
                                        <h5 className="card-title text-primary">{resource.title}</h5>
                                        <p className="card-text text-muted">
                                            <strong>Description:</strong> {resource.description || 'No description available'}
                                        </p>
                                        <div className="d-grid gap-2">
                                            <a
                                                href={resource.canonical_url || '#'}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-success btn-sm"
                                            >
                                                View Resource
                                            </a>
                                        </div>
                                    </div>
                                    <div className="card-footer bg-transparent border-top-0">
                                        <small className="text-muted">Type: {resource.type || 'Unknown'}</small>
                                    </div>
                                </div>
                            </div>
                        ))}
                        </div>
      </div>
    </div>
    
  );
}

export default Resources;
