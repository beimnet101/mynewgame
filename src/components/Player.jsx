import React from 'react';
import '../styles/Player.css';

const Player = ({ player }) => {
  return (
    <div
      className="player"
      style={{ left: `${player.x}px`, bottom: '10px' }}
    >
      🚀
    </div>
  );
};

export default Player;
