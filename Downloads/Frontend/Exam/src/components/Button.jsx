import React from 'react';

export default function Button({ text, onClick, variant = 'primary', disabled = false }) {
  const baseStyles = 'w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 text-center';

  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900',
    success: 'bg-green-600 hover:bg-green-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    disabled: 'bg-gray-300 text-gray-600 cursor-not-allowed',
  };

  const disabledStyles = disabled ? variants.disabled : variants[variant];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${disabledStyles}`}
    >
      {text}
    </button>
  );
}
