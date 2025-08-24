import React, { useState } from 'react';
import styles from './games.module.css';
import { Alert } from 'react-bootstrap';
import confetti from 'canvas-confetti';

const TicTacToe = () => {
  const [boxes, setBoxes] = useState(Array(9).fill(""));
  const [message, setMessage] = useState("");

  const winningPatterns = [
    [0, 1, 2], [0, 3, 6], [0, 4, 8],
    [1, 4, 7], [2, 5, 8], [2, 4, 6],
    [3, 4, 5], [6, 7, 8]
  ];

  const calculateWinner = (boxes) => {
    for (let pattern of winningPatterns) {
      const [a, b, c] = pattern;
      if (boxes[a] && boxes[a] === boxes[b] && boxes[a] === boxes[c]) {
        return boxes[a]; 
      }
    }
    if (boxes.every(box => box !== "")) return "draw";
    return null;
  };

  
  const checkWinner = (boxes) => {
    const result = calculateWinner(boxes);
    if (result === "O") {
      setMessage("Congratulations! You won!");
      confetti({ particleCount: 100, spread: 70 });
      return true;
    } else if (result === "X") {
      setMessage("AI wins! Try again!");
      return true;
    } else if (result === "draw") {
      setMessage("It's a draw!");
      return true;
    }
    return false;
  };

  
  const makeAIMove = (currentBoxes) => {
    let newBoxes = [...currentBoxes];
    
    
    for (let i = 0; i < newBoxes.length; i++) {
      if (newBoxes[i] === "") {
        const testBoxes = [...newBoxes];
        testBoxes[i] = "X";
        if (calculateWinner(testBoxes) === "X") {
          newBoxes[i] = "X";
          setBoxes(newBoxes);
          checkWinner(newBoxes);
          return;
        }
      }
    }

    
    for (let i = 0; i < newBoxes.length; i++) {
      if (newBoxes[i] === "") {
        const testBoxes = [...newBoxes];
        testBoxes[i] = "O";
        if (calculateWinner(testBoxes) === "O") {
          newBoxes[i] = "X";
          setBoxes(newBoxes);
          checkWinner(newBoxes);
          return;
        }
      }
    }

    const emptyBoxes = newBoxes
      .map((box, index) => box === "" ? index : null)
      .filter(index => index !== null);
    
    if (emptyBoxes.length > 0) {
      const randomIndex = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
      newBoxes[randomIndex] = "X";
      setBoxes(newBoxes);
      checkWinner(newBoxes);
    }
  };

  const handleClick = (index) => {
    if (boxes[index] !== "" || message) return;

    const newBoxes = [...boxes];
    newBoxes[index] = "O";
    setBoxes(newBoxes);
    
    if (!checkWinner(newBoxes)) {
      setTimeout(() => makeAIMove(newBoxes), 500);
    }
  };

  const resetGame = () => {
    setBoxes(Array(9).fill(""));
    setMessage("");
  };

  return (
    <div className={styles.container} style={{
      background: "linear-gradient(135deg,rgb(176, 47, 127) 0%, #fad0c4 100%)",
      minHeight: "100vh",
      minWidth:"100vw",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Comic Sans MS', cursive, sans-serif",
    }}>
      <h1 className={styles.title}>🎮 Tic Tac Toe 🎮</h1>
      {message && (
        <Alert variant="info" className={styles.message}>
          {message.includes("Congratulations") ? "🎉 " : message.includes("AI wins") ? "🤖 " : "😐 "}
          {message}
        </Alert>
      )}
  
      <div className={styles.game}>
        {boxes.map((value, index) => (
          <button
            key={index}
            className={styles.box}
            style={{
              color: value === "O" ? "#1e90ff" : value === "X" ? "#ff4757" : "#2f3542",
              backgroundColor: value ? "#f1f2f6" : "#dfe4ea",
              border: "4px solid #ff7f50",
              borderRadius: "15px",
              boxShadow: value ? "0 4px 6px rgba(0, 0, 0, 0.2)" : "0 2px 4px rgba(0, 0, 0, 0.1)",
              fontSize: "2.5rem",
              fontWeight: "bold",
              transition: "all 0.3s ease",
              animation: value ? `${styles.pop} 0.3s ease` : "none",
            }}
            onClick={() => handleClick(index)}
            disabled={!!value || !!message}
          >
            {value}
          </button>
        ))}
      </div>
  
      <button
        className={styles.resetbtn}
        onClick={resetGame}
        style={{
          padding: "10px 20px",
          fontSize: "1.2rem",
          color: "#fff",
          backgroundColor: "#ff6b81",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
          marginTop: "20px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
        }}
      >
        🔄 Reset Game
      </button>
    </div>
  );
};

export default TicTacToe;