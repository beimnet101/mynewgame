import React from 'react';
import '../styles/Enemy.css';

const Enemy = ({ enemy }) => {
  return (
    <div
      className="enemy"
      style={{ left: `${enemy.x}px`, top: `${enemy.y}px` }}
    >
      👾
    </div>
  );
};

export default Enemy;
