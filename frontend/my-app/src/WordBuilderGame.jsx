import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const WordBuilderGame = () => {
  const navigate = useNavigate(); 
  const words = [
    { word: "APPLE", hint: "A fruit 🍎" },
    { word: "BANANA", hint: "A fruit 🍌" },
    { word: "CHERRY", hint: "A fruit 🍒" },
    { word: "ORANGE", hint: "A fruit 🍊" },
    { word: "CAT", hint: "An animal 🐱" },
    { word: "DOG", hint: "An animal 🐶" },
    { word: "HORSE", hint: "An animal 🐴" },
    { word: "LION", hint: "An animal 🦁" },
    { word: "GIRAFFE", hint: "An animal 🦒" },
    { word: "ZEBRA", hint: "An animal 🦓" },
    { word: "CANADA", hint: "A country 🇨🇦" },
    { word: "USA", hint: "A country 🇺🇸" },
    { word: "INDIA", hint: "A country 🇮🇳" },
    { word: "CHINA", hint: "A country 🇨🇳" },
    { word: "JAPAN", hint: "A country 🇯🇵" },
    { word: "SWEDEN", hint: "A country 🇸🇪" },
    { word: "FOOTBALL", hint: "A sport ⚽" },
    { word: "BASKETBALL", hint: "A sport 🏀" },
    { word: "TENNIS", hint: "A sport 🎾" },
    { word: "GOLF", hint: "A sport ⛳" },
    { word: "CRICKET", hint: "A sport 🏏" },
    { word: "SWIMMING", hint: "A sport 🏊" },
    { word: "MOUNTAIN", hint: "A place 🏔️" },
    { word: "OCEAN", hint: "A place 🌊" },
    { word: "CITY", hint: "A place 🏙️" },
    { word: "HOUSE", hint: "A place 🏠" },
    { word: "AIRPLANE", hint: "A vehicle ✈️" },
    { word: "CAR", hint: "A vehicle 🚗" },
    { word: "BICYCLE", hint: "A vehicle 🚲" },
    { word: "TRAIN", hint: "A vehicle 🚆" },
    { word: "TRUCK", hint: "A vehicle 🚚" },
  ];

  const [selectedWord, setSelectedWord] = useState(words[Math.floor(Math.random() * words.length)]);
  const [userWord, setUserWord] = useState(Array(selectedWord.word.length).fill(""));
  const inputRefs = useRef([]);

  const speakWord = (word) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  };

  const handleInputChange = (index, letter) => {
    const updatedWord = [...userWord];
    updatedWord[index] = letter.toUpperCase();
    setUserWord(updatedWord);

    if (letter && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      const updatedWord = [...userWord];
      updatedWord[index] = "";
      setUserWord(updatedWord);

      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  useEffect(() => {
    if (userWord.join("") === selectedWord.word) {
      speakWord(selectedWord.word); 
      setTimeout(() => {
        const newWord = words[Math.floor(Math.random() * words.length)];
        setSelectedWord(newWord);
        setUserWord(Array(newWord.word.length).fill(""));
      }, 2000);
    }
  }, [userWord]);

  return (
    <div className="container text-center mt-5">
      <h2>Word Builder Game</h2>
      <p>{selectedWord.hint}</p>
      <div className="d-flex justify-content-center mb-3">
        {selectedWord.word.split("").map((_, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            value={userWord[index]}
            onChange={(e) => handleInputChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            ref={(el) => (inputRefs.current[index] = el)}
            style={{
              width: "50px",
              height: "50px",
              margin: "5px",
              textAlign: "center",
              fontSize: "20px",
              fontWeight: "bold",
              border: "2px dashed #ccc",
              backgroundColor:
                userWord[index] === selectedWord.word[index]
                  ? "green"
                  : userWord[index]
                  ? "red"
                  : "#f0f0f0",
              color: userWord[index] ? "white" : "black",
            }}
          />
        ))}
      </div>
      {userWord.join("") === selectedWord.word && <h3>Great Job! 🎉</h3>}

      <button className="btn btn-secondary mt-3" onClick={() => navigate("/home/games")}>
        🔙 Back to Games
      </button>
    </div>
  );
};

export default WordBuilderGame;
