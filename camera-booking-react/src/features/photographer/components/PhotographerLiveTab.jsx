import React from 'react';

const PhotographerLiveTab = ({ bookings, onStartStream }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white border-b dark:border-gray-800 pb-4">Live Control Center</h2>
            <div className="grid gap-6 lg:grid-cols-2">
                {bookings.filter(b => b.status === 'APPROVED' || b.status === 'LIVE').map(booking => (
                    <div key={booking.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{booking.eventName}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">ID: {booking.id}</p>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${booking.status === 'LIVE' ? 'bg-red-500 text-white animate-pulse' : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'}`}>
                                {booking.status}
                            </span>
                        </div>
                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <span className="text-indigo-500">📍</span> {booking.location}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <span className="text-indigo-500">🕒</span> {booking.date}
                            </div>
                        </div>
                        <button
                            onClick={() => onStartStream(booking.id)}
                            className={`w-full py-3 rounded-xl font-bold transition-all shadow-sm ${booking.status === 'LIVE'
                                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-200 dark:shadow-red-900/20'
                                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 dark:shadow-indigo-900/20'
                                }`}
                        >
                            {booking.status === 'LIVE' ? 'Continue Broadcast' : 'Start Live Stream'}
                        </button>
                    </div>
                ))}
                {bookings.filter(b => b.status === 'APPROVED' || b.status === 'LIVE').length === 0 && (
                    <div className="lg:col-span-2 bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-12 text-center border-2 border-dashed border-gray-200 dark:border-gray-800">
                        <p className="text-gray-500 dark:text-gray-400 italic">No active or approved bookings available for live stream.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PhotographerLiveTab;
