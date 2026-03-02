import React from 'react';
import '../styles/Scoreboard.css';

const Scoreboard = ({ score, highScore }) => {
  return (
    <div className="scoreboard">
      <span>Score: {score}</span>
      <span>High Score: {highScore}</span>
    </div>
  );
};

export default Scoreboard;
