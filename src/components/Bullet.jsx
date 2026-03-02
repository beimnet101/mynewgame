import React from 'react';
import '../styles/Bullet.css';

const Bullet = ({ bullet }) => {
  return (
    <div
      className="bullet"
      style={{ left: `${bullet.x}px`, bottom: `${bullet.y}px` }}
    ></div>
  );
};

export default Bullet;
