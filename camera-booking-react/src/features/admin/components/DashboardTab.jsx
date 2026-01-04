import React from 'react';
import StatCard from './StatCard';
import AdminAnalytics from './AdminAnalytics';
import RecentlyActive from '../../../components/ui/RecentlyActive';

const DashboardTab = ({ stats, analytics, activities }) => {
    if (!stats) return null;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Quick Stats</h2>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">Live Engine</span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <StatCard title="Total Bookings" value={stats.totalBookings || 0} color="indigo" />
                <StatCard title="Pending" value={stats.pendingBookings || 0} color="yellow" />
                <StatCard title="Approved" value={stats.approvedBookings || 0} color="green" />
                <StatCard title="Photographers" value={stats.totalPhotographers || 0} color="purple" />
            </div>

            {/* Charts Section */}
            <AdminAnalytics data={analytics} />

            {/* Recent Activity Section */}
            <div className="mt-8">
                <RecentlyActive activities={activities} isLoading={false} />
            </div>
        </div>
    );
};

export default DashboardTab;
