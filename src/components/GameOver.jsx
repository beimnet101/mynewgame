import React from 'react';
import '../styles/GameOver.css';

const GameOver = ({ score, highScore, restartGame }) => {
  return (
    <div className="game-over">
      <h2>Game Over</h2>
      <p>Your Score: {score}</p>
      <p>High Score: {highScore}</p>
      <button onClick={restartGame}>Restart Game</button>
    </div>
  );
};

export default GameOver;
