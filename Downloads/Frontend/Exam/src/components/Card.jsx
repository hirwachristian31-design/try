import React from 'react';

export default function Card({ children, className = '', variant = 'default' }) {
  const variants = {
    default: 'bg-white rounded-lg border border-gray-200 shadow-sm',
    elevated: 'bg-white rounded-lg shadow-md',
    outlined: 'bg-transparent rounded-lg border-2 border-gray-200',
  };

  return (
    <div className={`${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}
