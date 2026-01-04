import React from 'react';

const StatusBadge = ({ status }) => {
    const colors = {
        PENDING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
        APPROVED: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
        REJECTED: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
        COMPLETED: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
        LIVE: 'bg-red-600 text-white'
    };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-bold ${colors[status] || 'bg-gray-100 dark:bg-gray-700'}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
