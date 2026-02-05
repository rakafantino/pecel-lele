import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  fullWidth?: boolean;
  icon?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  icon,
  ...props 
}) => {
  const baseStyles = "flex cursor-pointer items-center justify-center overflow-hidden rounded-lg px-6 font-black uppercase tracking-wider border-2 border-black transition-all active:translate-y-0.5 active:shadow-none";
  
  const variants = {
    primary: "bg-primary text-white shadow-hard-sm hover:translate-y-0.5 hover:shadow-none h-10 text-sm",
    secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200 shadow-sm text-sm py-1.5",
    accent: "bg-banner-orange text-white shadow-sm hover:bg-orange-600 py-2",
  };

  return (
    <button 
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      <span>{children}</span>
      {icon && <span className="material-symbols-outlined text-sm ml-2">{icon}</span>}
    </button>
  );
};
