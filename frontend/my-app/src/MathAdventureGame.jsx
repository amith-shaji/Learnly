import React, { useState, useEffect } from 'react';

const MathAdventureGame = () => {
  const [currentProblem, setCurrentProblem] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [feedback, setFeedback] = useState('');
  const [characterPosition, setCharacterPosition] = useState(0);
  const [lives, setLives] = useState(3);

  const operations = [
    { symbol: '+', method: (a, b) => a + b },
    { symbol: '-', method: (a, b) => a - b },
    { symbol: '×', method: (a, b) => a * b },
    { symbol: '÷', method: (a, b) => a / b }
  ];

  const generateProblem = () => {
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1 = Math.floor(Math.random() * (level * 3)) + 1;
    let num2 = Math.floor(Math.random() * (level * 3)) + 1;
    
    if (operation.symbol === '-' && num1 < num2) [num1, num2] = [num2, num1];
    if (operation.symbol === '÷') {
      while (num1 % num2 !== 0) {
        num1 = Math.floor(Math.random() * (level * 3)) + 1;
        num2 = Math.floor(Math.random() * (level * 3)) + 1;
      }
    }
    
    const answer = operation.method(num1, num2);
    
    setCurrentProblem({
      text: `${num1} ${operation.symbol} ${num2}`,
      answer
    });
  };

  useEffect(generateProblem, [level]);

  const checkAnswer = () => {
    if (parseInt(userAnswer) === currentProblem.answer) {
      setScore(score + 10);
      setCharacterPosition(prev => Math.min(prev + 1, 4));
      setFeedback('🎉 Correct! Keep going!');
      
      if (score % 50 === 0 && score !== 0) {
        setLevel(prev => prev + 1);
        setCharacterPosition(0);
      }
      
      setTimeout(() => {
        generateProblem();
        setUserAnswer('');
        setFeedback('');
      }, 1000);
    } else {
      setFeedback('❌ Try again!');
      setLives(prev => prev - 1);
      setUserAnswer('');
    }
  };

  const resetGame = () => {
    setScore(0);
    setLevel(1);
    setLives(3);
    setCharacterPosition(0);
    generateProblem();
  };

  return (
    <div className="math-adventure">
      <div className="game-header">
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Level</span>
            <div className="stat-value level">{level}</div>
          </div>
          <div className="stat-item">
            <span className="stat-label">Score</span>
            <div className="stat-value score">{score}</div>
          </div>
          <div className="stat-item">
            <span className="stat-label">Lives</span>
            <div className="stat-value lives">{'❤️'.repeat(lives)}</div>
          </div>
        </div>
      </div>

      <div className="game-world">
        <div className="path">
          <div className={`character position-${characterPosition}`}>🐰</div>
          <div className="flag">🏁</div>
        </div>
      </div>

      <div className="math-problem">
        <div className="problem-display">
          {currentProblem?.text} = ?
        </div>
        <div className="answer-input">
          <input
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
          />
          <button onClick={checkAnswer}>Check</button>
        </div>
        <div className={`feedback ${feedback.includes('❌') ? 'wrong' : 'correct'}`}>
          {feedback}
        </div>
      </div>

      {lives === 0 && (
        <div className="game-over">
          <h2>Game Over! Final Score: {score}</h2>
          <button onClick={resetGame}>Play Again</button>
        </div>
      )}

      <style jsx>{`
        .math-adventure {
          max-width: 800px;
          margin: 2rem auto;
          padding: 2rem;
          background: #f0f9ff;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .game-header {
          margin-bottom: 2rem;
        }

        .stats {
          display: flex;
          justify-content: space-around;
          gap: 2rem;
        }

        .stat-item {
          text-align: center;
        }

        .stat-label {
          display: block;
          color: #4a5568;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .stat-value {
          font-size: 1.5rem;
          padding: 0.5rem 1rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .game-world {
          background: #c6f6d5;
          border-radius: 12px;
          padding: 2rem;
          margin: 2rem 0;
          position: relative;
        }

        .path {
  height: 100px;
  background: #fef3c7;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  position: relative;
  width: 100%; /* Ensure the path takes full width */
}

.character {
  font-size: 2.5rem;
  transition: transform 0.5s ease-in-out;
}

.position-0 { transform: translateX(0); }
.position-1 { transform: translateX(25%); }
.position-2 { transform: translateX(50%); }
.position-3 { transform: translateX(75%); }
.position-4 { transform: translateX(100%); } /* Move to the end of the path */

        .flag {
          font-size: 2rem;
        }

        .math-problem {
          text-align: center;
          padding: 2rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .problem-display {
          font-size: 3rem;
          font-weight: bold;
          margin: 1rem 0;
          color: #2d3748;
        }

        .answer-input {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin: 1rem 0;
        }

        input {
          font-size: 1.5rem;
          width: 120px;
          text-align: center;
          padding: 0.5rem;
          border: 2px solid #cbd5e0;
          border-radius: 8px;
        }

        button {
          background: #48bb78;
          color: white;
          border: none;
          padding: 0.5rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1.2rem;
          transition: background 0.2s;
        }

        button:hover {
          background: #38a169;
        }

        .feedback {
          font-size: 1.2rem;
          margin-top: 1rem;
          padding: 0.5rem;
          border-radius: 8px;
        }

        .correct {
          color: #2f855a;
          background: #c6f6d5;
        }

        .wrong {
          color: #c53030;
          background: #fed7d7;
        }

        .game-over {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.8);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
        }

        .game-over button {
          background: #4299e1;
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
};

export default MathAdventureGame;