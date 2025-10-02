import React, { useState } from 'react';


const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon, 
  onClick, 
  href,
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '600',
    borderRadius: 'var(--border-radius)',
    transition: 'var(--transition)',
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
    ...(size === 'sm' ? { padding: '0.5rem 1rem', fontSize: '0.875rem' } : 
       size === 'lg' ? { padding: '1rem 2.5rem', fontSize: '1.125rem' } :
       { padding: '0.75rem 2rem', fontSize: '1rem' })
  };

  const variantStyles = {
    primary: {
      backgroundColor: isHovered ? 'var(--primary-dark)' : 'var(--primary-color)',
      color: 'var(--white)',
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)'
    },
    secondary: {
      backgroundColor: isHovered ? 'var(--primary-color)' : 'transparent',
      color: isHovered ? 'var(--white)' : 'var(--primary-color)',
      border: '2px solid var(--primary-color)',
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)'
    },
    outline: {
      backgroundColor: isHovered ? 'var(--white)' : 'transparent',
      color: isHovered ? 'var(--primary-color)' : 'var(--white)',
      border: '2px solid var(--white)',
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)'
    }
  };

  const buttonStyles = { ...baseStyles, ...variantStyles[variant] };

  const ButtonContent = () => (
    <>
      {icon && <span>{icon}</span>}
      {children}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        style={buttonStyles}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        <ButtonContent />
      </a>
    );
  }

  return (
    <button
      style={buttonStyles}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      <ButtonContent />
    </button>
  );
};

export default Button;