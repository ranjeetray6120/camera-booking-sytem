import React from 'react';

const PhotographerBookingsTab = ({ bookings, onSelectBooking }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white border-b dark:border-gray-800 pb-4">My Schedule</h2>
            <div className="grid gap-4">
                {bookings.map(booking => (
                    <div key={booking.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 border-l-4 border-l-yellow-500 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-colors">
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-gray-100">{booking.eventName}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{booking.date} | {booking.location}</p>
                            <span className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded mt-2 inline-block font-bold">{booking.status}</span>
                        </div>
                        <button
                            onClick={() => onSelectBooking(booking.id)}
                            className="bg-gray-900 dark:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors font-bold shadow-sm"
                        >
                            View Details
                        </button>
                    </div>
                ))}
                {bookings.length === 0 && <p className="text-gray-500 dark:text-gray-400 italic text-center py-8">No bookings assigned yet.</p>}
            </div>
        </div>
    );
};

export default PhotographerBookingsTab;
