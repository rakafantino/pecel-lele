import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'product';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '',
  variant = 'default'
}) => {
  const baseStyles = "bg-white p-4 rounded-xl border-4 border-black shadow-hard relative group transition-all";
  const hoverStyles = variant === 'product' ? "hover:-translate-y-1" : "hover:shadow-hard-sm";

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
};
