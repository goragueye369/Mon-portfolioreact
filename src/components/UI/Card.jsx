import React from 'react';
//import '../styles/global.css';

const Card = ({ children, className = '', hover = true }) => {
  const hoverClass = hover 
    ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' 
    : '';
  
  return (
    <div className={`card bg-white rounded-xl shadow-lg p-6 ${hoverClass} ${className}`}>
      {children}
    </div>
  );
};

export default Card;