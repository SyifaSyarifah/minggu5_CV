import React, { useState } from 'react';

// ============ UI COMPONENTS ============

const Card = ({ children, className = '', hover = false, ...props }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const baseStyles = {
    backgroundColor: 'var(--white)',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--shadow)',
    transition: 'var(--transition)',
    ...(hover && isHovered ? {
      transform: 'translateY(-5px)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
    } : {})
  };

  return (
    <div 
      style={baseStyles}
      className={className}
      onMouseEnter={() => hover && setIsHovered(true)}
      onMouseLeave={() => hover && setIsHovered(false)}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;