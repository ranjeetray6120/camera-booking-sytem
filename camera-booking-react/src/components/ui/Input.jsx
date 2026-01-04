import React from 'react';

const Input = ({ label, id, error, className = '', ...props }) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label
                    htmlFor={id}
                    className="block text-sm font-medium text-gray-700 mb-1.5 ml-1"
                >
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`
          w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 
          text-gray-900 placeholder:text-gray-400
          transition-all duration-200
          focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
          ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 ml-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

export default Input;
