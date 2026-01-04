import React from 'react';
import {
    Clock,
    Calendar,
    Video,
    User,
    Shield,
    Info,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';

const RecentlyActive = ({ activities, isLoading }) => {
    const getActivityIcon = (type) => {
        switch (type?.toUpperCase()) {
            case 'BOOKING': return <Calendar className="w-4 h-4 text-indigo-500" />;
            case 'STREAM': return <Video className="w-4 h-4 text-red-500" />;
            case 'SYSTEM': return <Shield className="w-4 h-4 text-amber-500" />;
            case 'USER': return <User className="w-4 h-4 text-emerald-500" />;
            default: return <Info className="w-4 h-4 text-gray-500" />;
        }
    };

    const formatTime = (date) => {
        const d = new Date(date);
        const now = new Date();
        const diffMs = now - d;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays === 1) return 'Yesterday';
        return d.toLocaleDateString();
    };

    if (isLoading) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 animate-pulse">
                <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded mb-6"></div>
                <div className="space-y-4">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="flex gap-4">
                            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                                <div className="h-3 w-1/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Clock className="w-5 h-5 text-indigo-500" />
                    Recently Active
                </h3>
            </div>

            <div className="space-y-6">
                {!activities || activities.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                        <p className="text-sm italic">No recent activity found</p>
                    </div>
                ) : (
                    activities.map((activity, index) => (
                        <div key={activity.id || index} className="relative flex gap-4 group">
                            {/* Vertical Line Connector */}
                            {index !== activities.length - 1 && (
                                <div className="absolute left-[19px] top-10 bottom-[-24px] w-0.5 bg-gray-100 dark:bg-gray-800 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/30 transition-colors"></div>
                            )}

                            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-900/50 flex items-center justify-center border border-gray-100 dark:border-gray-800 group-hover:border-indigo-200 dark:group-hover:border-indigo-800 transition-colors">
                                {getActivityIcon(activity.type)}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate pr-4">
                                        {activity.action}
                                    </p>
                                    <span className="text-[10px] font-medium text-gray-400 uppercase tracking-tighter whitespace-nowrap pt-1">
                                        {formatTime(activity.createdAt)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-indigo-500 font-medium">@{activity.userName}</span>
                                    <span className="text-[10px] text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-700">
                                        {activity.userRole}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {activities?.length > 0 && (
                <button className="w-full mt-6 py-2.5 text-xs font-bold text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 bg-gray-50/50 dark:bg-gray-900/30 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-800 transition-all">
                    View Complete Activity Log
                </button>
            )}
        </div>
    );
};

export default RecentlyActive;
