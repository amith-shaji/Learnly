import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BrowserRouter as Router, Route, Routes,  Navigate} from 'react-router-dom';
import './Login.css';
function Games() {
  const navigate = useNavigate();;
  const handlePlay = (game) => {
    navigate(`${game}`);
  };

  return (
    <div className="container mt-5 content">
      <div className="row">
      <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/memorygame.png" alt="Memory Game"/>
              <h5 className="card-title">Memory Game</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('memorygame')}>
                Play
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/tictactoeimage.webp" alt="Tic Tac Toe"/>
              <h5 className="card-title">Tic Tac Toe</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('tictactoe')}>
                Play
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
            <img className="game-image" src="/rps.jpg" alt="Rock-Paper-Scissors"/>
              <h5 className="card-title">Rock, Paper, Scissors</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('rock-paper-scissors')}>
                Play
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/shapesorting.jpg" alt="Shape Sorting Game"/>
              <h5 className="card-title">Shape Sorting Game</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('shapesorting')}>
                Play
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/colormixing.jpg" alt="Color Mixing Game"/>
              <h5 className="card-title">Color Mixing Game</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('colormixing')}>
                Play
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/wordbuilder.png" alt="World Builder Game"/>
              <h5 className="card-title">World Builder Game</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('worldbuilder')}>
                Play
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <img className="game-image" src="/math.jpg" alt="Math Adventure Game"/>
              <h5 className="card-title">Math Adventure Game</h5>
              <button className="btn btn-primary" onClick={() => handlePlay('math')}>
                Play
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Games;
