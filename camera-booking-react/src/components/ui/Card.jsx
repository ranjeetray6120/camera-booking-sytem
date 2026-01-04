import React from 'react';

const Card = ({ children, className = '', hoverEffect = false }) => {
    return (
        <div className={`
      bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 
      overflow-hidden
      ${hoverEffect ? 'transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gray-200/60' : ''}
      ${className}
    `}>
            {children}
        </div>
    );
};

export default Card;
