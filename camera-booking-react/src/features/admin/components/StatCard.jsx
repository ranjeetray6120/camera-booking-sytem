import React from 'react';

const StatCard = ({ title, value, color }) => {
    const colorClasses = {
        indigo: {
            border: 'border-l-indigo-500',
            text: 'text-indigo-600 dark:text-indigo-400'
        },
        yellow: {
            border: 'border-l-yellow-500',
            text: 'text-yellow-600 dark:text-yellow-400'
        },
        green: {
            border: 'border-l-green-500',
            text: 'text-green-600 dark:text-green-400'
        },
        purple: {
            border: 'border-l-purple-500',
            text: 'text-purple-600 dark:text-purple-400'
        }
    };

    const style = colorClasses[color] || colorClasses.indigo;

    return (
        <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-l-4 ${style.border} transition-colors`}>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase">{title}</p>
            <p className={`text-3xl font-extrabold ${style.text} mt-2`}>
                {typeof value === 'number' ? value : (value || 0)}
            </p>
        </div>
    );
};

export default StatCard;
