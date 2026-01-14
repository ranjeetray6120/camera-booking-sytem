import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-[#0e0e10] flex items-center justify-center transition-colors duration-300">
            <div className="relative">
                {/* Outer Ring */}
                <div className="w-16 h-16 rounded-full border-4 border-indigo-100 dark:border-white/5 border-t-indigo-600 dark:border-t-indigo-500 animate-spin"></div>

                {/* Inner Pulse */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-indigo-600 dark:bg-indigo-500 rounded-full animate-ping"></div>
                </div>
            </div>
        </div>
    );
};

export default LoadingSpinner;
