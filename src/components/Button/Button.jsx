import React from 'react';

const Button = ({ 
  children, 
  className, 
  icon: Icon, 
  onClick, 
  variant = 'primary', 
  disabled = false,
  size = 'md'
}) => {
  const baseStyles = 'flex items-center justify-center gap-2 font-semibold rounded-lg transition duration-200 hover:shadow-md transform hover:scale-105';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
  };

  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 disabled:bg-gray-300 disabled:cursor-not-allowed border border-gray-300',
    danger: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg',
    ghost: 'text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed',
    success: 'bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className || ''}`}
    >
      {Icon && <Icon size={20} className="flex-shrink-0" />}
      <span>{children}</span>
    </button>
  );
};

export default Button;