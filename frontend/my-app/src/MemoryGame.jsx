import React, { useState, useEffect } from "react";
import "./MemoryGame.css"; 

const MemoryGame = () => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);

  const generateCards = () => {
    const symbols = ["🍎", "🍌", "🍇", "🍉", "🍊", "🥝", "🍓", "🥑"];
    const doubledCards = [...symbols, ...symbols];
    return doubledCards
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value: value,
        isFlipped: false,
        isMatched: false,
      }));
  };

  useEffect(() => {
    setCards(generateCards());
  }, []);

  const handleCardClick = (id) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);
    setFlippedCards([...flippedCards, id]);

    if (flippedCards.length === 1) {
      setMoves((prev) => prev + 1);
      if (newCards[flippedCards[0]].value === newCards[id].value) {
        newCards[flippedCards[0]].isMatched = true;
        newCards[id].isMatched = true;
        setMatchedCards([...matchedCards, newCards[flippedCards[0]].value]);
        setFlippedCards([]);
        setCards([...newCards]);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[flippedCards[0]].isFlipped = false;
          resetCards[id].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="memory-game">
      <h2>Memory Card Game</h2>
      <p>Moves: {moves}</p>
      <div className="memory-grid">
        {cards.map((card, index) => (
          <button
            key={index}
            className={`memory-card ${card.isMatched ? "matched" : ""} ${
              card.isFlipped ? "flipped" : ""
            }`}
            onClick={() => handleCardClick(index)}
          >
            {card.isFlipped || card.isMatched ? card.value : "?"}
          </button>
        ))}
      </div>
      {matchedCards.length === cards.length / 2 && (
        <div className="memory-win-message">
          <h3>🎉 You Win! 🎉</h3>
        </div>
      )}
    </div>
  );
};

export default MemoryGame;
