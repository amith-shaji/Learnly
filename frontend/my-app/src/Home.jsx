import React from 'react';
import Profile from './Profile';
import Library from './Library';
import Objectdetection from './Objectdetection';
import Chatbot from './Chatbot';
import Handwriting from './Handwriting';
import Games from './Games';
import TicTacToe from './TicTacToe';
import RockPaperScissors from './RockPaperScissors';
import Quiz from './Quiz';
import EmotionRecognition from './EmotionRecognition';
import LearningPath from './LearningPath';
import MemoryGame from './MemoryGame';
import { Link, useNavigate} from 'react-router-dom';
import { BrowserRouter as Router, Route, Routes,  Navigate } from 'react-router-dom';
import './Login.css';
import ShapeSortingGame from './ShapeSortingGame';
import ColorMixingGame from './ColorMixingGame';
import WordBuilderGame from './WordBuilderGame';
import MathAdventureGame from './MathAdventureGame';
import Virtualzoo from './Virtualzoo';
import Spaceadventure from './Spaceadventure';
import HealthHygiene from './HealthHygiene';
import EcoHeroAdventure from './EcoHeroAdventure';
import LifeSkillsAcademy from './LifeSkillsAcademy';
import HistoricalTreasureHunt from './HistoricalTreasureHunt';
import Exercise from './Exercise';
import Arts from './Arts';
import ScienceExplorer from './ScienceExplorer';
import MathAdventure from './MathAdventure';
import WorldExplorer from './WorldExplorer';
import Report from './Report';
function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/signin');
  };
  return (
    <div className="d-flex vh-100">
    <div className="bg-dark text-white sidebar p-4 d-flex flex-column justify-content-between">
      <div>
        <h4 className="text-center mb-4">Dashboard</h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-3">
            <Link to="profile" className="nav-link text-white">Profile 👦</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="learning-paths" className="nav-link text-white">Personalized Learning Paths 🗺️</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="content-library" className="nav-link text-white">Content Library 📚</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="quiz" className="nav-link text-white">Interactive Quizzes ❓</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="handwriting" className="nav-link text-white">Writing Wizard ✍️</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="games" className="nav-link text-white">Games 🎮</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="object-detection" className="nav-link text-white">Find & Learn 🔍</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="chatbot" className="nav-link text-white">Ask Buddy 🤖</Link>
          </li>
          <li className="nav-item mb-3">
            <Link to="emotion" className="nav-link text-white">Mood Mirror 😊</Link>
          </li>
        </ul>
      </div>
      <button className="btn btn-danger w-100" onClick={handleLogout}>Log Out</button>
    </div>
    <div className="content d-flex justify-content-center" style={{ flex: 1, marginLeft:'30px' }}>
        <Routes>
          <Route path="profile" element={<Profile />} />
          <Route path="content-library" element={<Library />} />
          <Route path="object-detection" element={<Objectdetection />} />
          <Route path="chatbot" element={<Chatbot />} />
          <Route path="handwriting" element={<Handwriting />} />
          <Route path="games" element={<Games />} />
          <Route path="games/tictactoe" element={<TicTacToe />} />
          <Route path="games/rock-paper-scissors" element={<RockPaperScissors  />}/>
          <Route path="games/memorygame" element={<MemoryGame  />}/>
          <Route path="games/shapesorting" element={<ShapeSortingGame />}/>
          <Route path="games/colormixing" element={<ColorMixingGame />}/>
          <Route path="games/worldbuilder" element={<WordBuilderGame />}/>
          <Route path="games/math" element={<MathAdventureGame />}/>
          <Route path="content-library/virtual-zoo" element={<Virtualzoo />}/>
          <Route path="content-library/space-adventure" element={<Spaceadventure />}/>
          <Route path="content-library/hygiene" element={<HealthHygiene />}/>
          <Route path="content-library/nature" element={<EcoHeroAdventure />}/>
          <Route path="content-library/lifeskills" element={<LifeSkillsAcademy />}/>
          <Route path="content-library/history" element={<HistoricalTreasureHunt />}/>
          <Route path="content-library/exercise" element={<Exercise />}/>
          <Route path="content-library/arts" element={<Arts />}/>
          <Route path="content-library/science" element={<ScienceExplorer />}/>
          <Route path="content-library/math" element={<MathAdventure />}/>
          <Route path="content-library/world" element={<WorldExplorer />}/>
          <Route path="quiz" element={<Quiz />} />
          <Route path="emotion" element={<EmotionRecognition />} />
          <Route path="learning-paths" element={<LearningPath />} />
          <Route path="tracking" element={<Report />}/>
        </Routes>
      </div>
    </div>
  );
}
export default Home;
