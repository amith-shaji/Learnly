import React, { useState } from 'react';

const MathAdventure = () => {
  const [operation, setOperation] = useState('+');
  const [numbers, setNumbers] = useState({ a: 3, b: 2 });
  const [showResult, setShowResult] = useState(false);

  const operations = {
    '+': 'Addition',
    '-': 'Subtraction',
    '×': 'Multiplication',
    '÷': 'Division'
  };

  const generateNumbers = () => {
    let a = Math.floor(Math.random() * 5) + 1;
    let b = Math.floor(Math.random() * 5) + 1;
    
    if (operation === '-' && a < b) [a, b] = [b, a];
    if (operation === '÷') {
      while (a % b !== 0) {
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 5) + 1;
      }
    }
    
    setNumbers({ a, b });
    setShowResult(false);
  };

  const renderHands = (count) => {
    return Array.from({ length: count }).map((_, i) => (
      <span key={i} className="hand">✋</span>
    ));
  };

  const calculateResult = () => {
    switch(operation) {
      case '+': return numbers.a + numbers.b;
      case '-': return numbers.a - numbers.b;
      case '×': return numbers.a * numbers.b;
      case '÷': return numbers.a / numbers.b;
      default: return 0;
    }
  };

  const renderVisualization = () => {
    const result = calculateResult();
    
    return (
      <div className="visualization">
        <div className="operation-display">
          {/* First Number */}
          <div className="number-group">
            {renderHands(numbers.a)}
            <div className="number">{numbers.a}</div>
          </div>

          {/* Operation Symbol */}
          <div className="operator">{operation}</div>

          {/* Second Number */}
          <div className="number-group">
            {renderHands(numbers.b)}
            <div className="number">{numbers.b}</div>
          </div>

          {/* Equals Sign */}
          <div className="operator">=</div>

          {/* Result */}
          <div className="number-group">
            {showResult && renderHands(result)}
            <div className="number">{showResult ? result : '?'}</div>
          </div>
        </div>

        {/* Special visualizations for different operations */}
        {operation === '×' && (
          <div className="multiplication-visual">
            {Array.from({ length: numbers.b }).map((_, i) => (
              <div key={i} className="group">
                {renderHands(numbers.a)}
              </div>
            ))}
          </div>
        )}

        {operation === '÷' && (
          <div className="division-visual">
            {Array.from({ length: numbers.b }).map((_, i) => (
              <div key={i} className="group">
                {renderHands(numbers.a / numbers.b)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="math-hands">
      <h1>Math with Hands! ✋➗✖️➕➖</h1>
      
      <div className="operation-selector">
        {Object.entries(operations).map(([key, name]) => (
          <button
            key={key}
            onClick={() => { setOperation(key); generateNumbers(); }}
            className={operation === key ? 'active' : ''}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="demo-area">
        {renderVisualization()}

        <div className="controls">
          <button onClick={generateNumbers}>New Problem 🔄</button>
          <button onClick={() => setShowResult(!showResult)}>
            {showResult ? 'Hide Answer' : 'Show Answer'}
          </button>
        </div>

        <div className="explanation">
          {operation === '+' && <p>Count all the hands together!</p>}
          {operation === '-' && <p>Start with {numbers.a} hands, remove {numbers.b}!</p>}
          {operation === '×' && <p>{numbers.b} groups of {numbers.a} hands each!</p>}
          {operation === '÷' && <p>Divide {numbers.a} hands into {numbers.b} equal groups!</p>}
        </div>
      </div>

      <style jsx>{`
        .math-hands {
          max-width: 800px;
          margin: 2rem auto;
          padding: 2rem;
          background: #fff9f0;
          border-radius: 16px;
          font-family: 'Comic Neue', cursive;
        }

        h1 {
          color: #2b6cb0;
          text-align: center;
          font-size: 2.5rem;
          margin-bottom: 2rem;
        }

        .operation-selector {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .operation-selector button {
          background: #48bb78;
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .operation-selector button.active {
          background: #2b6cb0;
          transform: scale(1.05);
        }

        .visualization {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          margin: 2rem 0;
        }

        .operation-display {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .number-group {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          margin: 0 1rem;
        }

        .hand {
          font-size: 2rem;
          margin: 0 0.2rem;
          animation: popIn 0.3s ease;
        }

        .number {
          font-size: 1.5rem;
          font-weight: bold;
          color: #2d3748;
        }

        .operator {
          font-size: 2rem;
          margin: 0 1rem;
          color: #2b6cb0;
        }

        .multiplication-visual, .division-visual {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-top: 2rem;
          flex-wrap: wrap;
        }

        .group {
          border: 2px dashed #cbd5e0;
          padding: 1rem;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .controls {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
        }

        .controls button {
          background: #4299e1;
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.1rem;
        }

        .explanation {
          text-align: center;
          font-size: 1.2rem;
          color: #4a5568;
          margin-top: 2rem;
        }

        @keyframes popIn {
          0% { transform: scale(0); }
          90% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default MathAdventure;