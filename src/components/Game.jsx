import React, { useState, useEffect } from 'react';
import Player from './Player';
import Enemy from './Enemy';
import Bullet from './Bullet';
import GameOver from './GameOver';
import Scoreboard from './Scoreboard';
import useGameLogic from '../hooks/useGameLogic';
import '../styles/Game.css';

const Game = () => {
  const {
    player,
    enemies,
    bullets,
    score,
    highScore,
    gameOver,
    handleKeyDown,
    handleKeyUp,
    restartGame,
  } = useGameLogic();

  return (
    <div className="game-area" onKeyDown={handleKeyDown} onKeyUp={handleKeyUp} tabIndex="0">
      <Scoreboard score={score} highScore={highScore} />
      {!gameOver ? (
        <>
          <Player player={player} />
          {enemies.map((enemy) => (
            <Enemy key={enemy.id} enemy={enemy} />
          ))}
          {bullets.map((bullet) => (
            <Bullet key={bullet.id} bullet={bullet} />
          ))}
        </>
      ) : (
        <GameOver score={score} highScore={highScore} restartGame={restartGame} />
      )}
    </div>
  );
};

export default Game;
