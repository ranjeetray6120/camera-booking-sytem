import React from 'react';
import RecentlyActive from '../../../components/ui/RecentlyActive';

const PhotographerOverviewTab = ({ activities, bookings }) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Quick Overview</h2>
                <div className="text-right hidden sm:block">
                    <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Current Date</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <RecentlyActive activities={activities} isLoading={false} />
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Stats</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase">Assigned</p>
                            <p className="text-2xl font-black text-indigo-900 dark:text-indigo-100">{bookings.length}</p>
                        </div>
                        <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">Completed</p>
                            <p className="text-2xl font-black text-emerald-900 dark:text-emerald-100">0</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PhotographerOverviewTab;
