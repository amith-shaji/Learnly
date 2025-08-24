import React, { useState } from 'react';
import styles from "./games.module.css";
const RockPaperScissors = () => {
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [message, setMessage] = useState('Play Your Move');
  const [messageColor, setMessageColor] = useState('black');

  const choices = ['rock', 'paper', 'scissor'];
  const images = {
    rock: '/rockimg.png',
    paper: '/paperimg.png',
    scissor: '/download.jpg'
  };

  const handleUserChoice = (userChoice) => {
    const compChoice = choices[Math.floor(Math.random() * 3)];
    checkWinner(userChoice, compChoice);
  };

  const checkWinner = (userChoice, compChoice) => {
    if (userChoice === compChoice) {
      setMessage('Game was draw!');
      setMessageColor('black');
    } else if (
      (userChoice === 'rock' && compChoice === 'scissor') ||
      (userChoice === 'paper' && compChoice === 'rock') ||
      (userChoice === 'scissor' && compChoice === 'paper')
    ) {
      setMessage(`You Win! ${userChoice} beats ${compChoice}`);
      setMessageColor('green');
      setUserScore(userScore + 1);
    } else {
      setMessage(`You lose! ${compChoice} beats ${userChoice}, Try again`);
      setMessageColor('red');
      setCompScore(compScore + 1);
    }
  };

  return (
    <div className="container content mt-3 text-center">
      <h1 className="mt-4 mb-5">Rock Paper Scissors</h1>
      <div className="row justify-content-center mb-4">
        {choices.map((choice) => (
          <div
            key={choice}
            className="col-4 col-md-2 mb-3"
            onClick={() => handleUserChoice(choice)}
          >
            <img src={images[choice]} alt={choice} className={styles.images} style={{ cursor: 'pointer' }} />
          </div>
        ))}
      </div>
      <div className="row mt-5">
        <div className="col text-center">
          <div className="p-3 bg-light rounded shadow">
            <p className="display-4">{userScore}</p>
            <p>You</p>
          </div>
        </div>
        <div className="col text-center">
          <div className="p-3 bg-light rounded shadow">
            <p className="display-4">{compScore}</p>
            <p>Computer</p>
          </div>
        </div>
      </div>
      <div className="mt-4 p-3 rounded shadow" style={{ backgroundColor: messageColor, color: 'white' }}>
        <strong>{message}</strong>
      </div>
    </div>
  );
};

export default RockPaperScissors;
