import React from 'react';

const PhotographerProfileTab = ({ user, bookingsCount }) => {
    return (
        <div className="max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 animate-fade-in border border-gray-100 dark:border-gray-700 transition-colors">
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 pb-8 border-b dark:border-gray-700">
                <div className="w-24 h-24 bg-yellow-500 rounded-full flex items-center justify-center text-white text-4xl font-black shadow-lg">
                    {user.name?.charAt(0)}
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
                    <p className="text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider text-sm">{user.role}</p>
                    <div className="mt-2 flex items-center gap-2 text-gray-500 dark:text-gray-400">
                        <span>📧</span> {user.email}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase mb-4">Account Stats</h4>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Total Assignments</span>
                            <span className="font-bold text-gray-900 dark:text-gray-100">{bookingsCount}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Stream Hours</span>
                            <span className="font-bold text-gray-900 dark:text-gray-100">0</span>
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase mb-4">Availability</h4>
                    <span className="inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs font-bold">
                        Available for Booking
                    </span>
                </div>
            </div>

            <div className="mt-12">
                <button className="text-indigo-600 dark:text-indigo-400 font-bold text-sm hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-2 transition-colors">
                    <span>⚙️</span> Account Settings
                </button>
            </div>
        </div>
    );
};

export default PhotographerProfileTab;
