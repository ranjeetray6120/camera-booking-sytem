import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <button
            onClick={toggleTheme}
            className={`
                relative w-16 h-8 rounded-full transition-all duration-300 ease-in-out px-1
                flex items-center
                ${isDark ? 'bg-slate-700 ring-2 ring-slate-600' : 'bg-sky-100 ring-2 ring-sky-200'}
                hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-indigo-500/30
            `}
            aria-label="Toggle Dark Mode"
        >
            {/* Sliding Circle */}
            <div
                className={`
                    w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ease-spring
                    flex items-center justify-center text-xs
                    ${isDark
                        ? 'translate-x-[32px] bg-slate-800 text-yellow-300'
                        : 'translate-x-0 bg-white text-orange-400'
                    }
                `}
            >
                {isDark ? '🌙' : '☀️'}
            </div>

            {/* Background Icons (Static) */}
            <div className={`absolute left-2 text-[10px] transform ${isDark ? 'opacity-0 scale-50' : 'opacity-100 scale-100'} transition-all duration-300`}>

            </div>
            <div className={`absolute right-2 text-[10px] transform ${isDark ? 'opacity-100 scale-100' : 'opacity-0 scale-50'} transition-all duration-300`}>

            </div>
        </button>
    );
};

export default ThemeToggle;
