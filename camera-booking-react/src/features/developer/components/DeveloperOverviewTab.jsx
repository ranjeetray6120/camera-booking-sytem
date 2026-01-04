import React from 'react';
import RecentlyActive from '../../../components/ui/RecentlyActive';

const DeveloperOverviewTab = ({ stats, activities, isLoading }) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <header className="mb-8 hidden md:block">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Platform Overview</h2>
                <p className="text-gray-500 dark:text-gray-400">Real-time system status and statistics.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Studios" value={stats.totalStudios} color="blue" />
                <StatCard title="Active Studios" value={stats.activeStudios} color="green" />
                <StatCard title="Inactive Studios" value={stats.inactiveStudios} color="red" />
                <StatCard title="Total Users" value={stats.totalCustomers} color="purple" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <RecentlyActive activities={activities} isLoading={isLoading} />
                </div>
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">System Health</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">API Status</span>
                                <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">STABLE</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">WebSocket</span>
                                <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">CONNECTED</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">Database</span>
                                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-bold">LATENCY 8ms</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, color }) => {
    const borderColors = {
        blue: 'border-l-blue-500',
        green: 'border-l-green-500',
        red: 'border-l-red-500',
        purple: 'border-l-purple-500'
    };
    const textColors = {
        blue: 'text-gray-900 dark:text-white',
        green: 'text-green-600 dark:text-green-400',
        red: 'text-red-600 dark:text-red-400',
        purple: 'text-gray-900 dark:text-white'
    };

    return (
        <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border-l-4 ${borderColors[color]} hover:shadow-md transition-shadow`}>
            <h3 className="text-gray-500 dark:text-gray-400 font-bold text-xs uppercase tracking-wide">{title}</h3>
            <div className="mt-2 flex items-baseline">
                <p className={`text-4xl font-extrabold ${textColors[color]}`}>{value}</p>
                <span className="ml-2 text-sm text-gray-400">{title === 'Total Users' ? 'Platform-wide' : (title === 'Total Studios' ? 'Created' : (title === 'Active Studios' ? 'Online' : 'Blocked/Off'))}</span>
            </div>
        </div>
    );
};

export default DeveloperOverviewTab;
