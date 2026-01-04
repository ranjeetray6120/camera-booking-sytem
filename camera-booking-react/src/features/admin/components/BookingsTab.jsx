import React from 'react';
import { Button } from '../../../components/ui';
import StatusBadge from './StatusBadge';
import { useNavigate } from 'react-router-dom';

const BookingsTab = ({
    bookings,
    photographers,
    handleAssignPhotographer,
    handleStatusUpdate,
    handleOpenStreamModal,
    setEditingBooking,
    confirmDelete,
    setIsBookingModalOpen
}) => {
    const navigate = useNavigate();

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Active Reservations</h2>
                <Button
                    onClick={() => setIsBookingModalOpen(true)}
                    size="sm"
                    className="shadow-lg w-full sm:w-auto"
                >
                    + Create New Booking
                </Button>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-900/50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID / Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer / Event</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned To</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {bookings.map(b => (
                            <tr key={b.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-bold text-gray-900 dark:text-white">#{b.id}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">{new Date(b.bookingDate).toLocaleDateString()}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{b.customerName}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">{b.eventType}</div>
                                    <div className="text-xs text-gray-400 mt-1">{b.address}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={b.status} />
                                </td>
                                <td className="px-6 py-4">
                                    {b.photographer ? (
                                        <span className="text-sm text-gray-800 dark:text-gray-200 font-medium">📷 {b.photographer.name}</span>
                                    ) : (
                                        <select
                                            className="text-xs border rounded p-1 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            onChange={(e) => handleAssignPhotographer(b.id, e.target.value)}
                                            defaultValue=""
                                        >
                                            <option value="" disabled>Assign...</option>
                                            {photographers.filter(p => p.active).map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-sm font-medium space-x-3">
                                    <div className="flex items-center gap-3">
                                        {b.status === 'PENDING' && (
                                            <div className="flex gap-2">
                                                <button onClick={() => handleStatusUpdate(b.id, 'APPROVED')} className="text-green-600 hover:text-green-900 dark:hover:text-green-400">Approve</button>
                                                <button onClick={() => handleStatusUpdate(b.id, 'REJECTED')} className="text-yellow-600 hover:text-yellow-900 dark:hover:text-yellow-400">Reject</button>
                                            </div>
                                        )}
                                        {b.status === 'APPROVED' && (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleOpenStreamModal(b.id)}
                                                    className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium"
                                                >
                                                    Config
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/broadcast/${b.id}`)}
                                                    className="text-red-600 hover:text-red-900 dark:text-red-500 dark:hover:text-red-400 font-bold"
                                                >
                                                    📡 Live
                                                </button>
                                            </div>
                                        )}

                                        <div className="h-4 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>

                                        <button
                                            onClick={() => setEditingBooking(b)}
                                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => confirmDelete('booking', b.id, b.customerName)}
                                            className="text-red-600 hover:text-red-900 dark:text-red-400"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
                {bookings.map(b => (
                    <div key={b.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{b.eventType}</span>
                                <h3 className="font-bold text-gray-900 dark:text-white">{b.customerName}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(b.bookingDate).toLocaleDateString()}</p>
                            </div>
                            <StatusBadge status={b.status} />
                        </div>

                        <div className="space-y-2 mb-4">
                            <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
                                <span className="opacity-50">✨</span> {b.eventType}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                <span className="opacity-50">📍</span> {b.address}
                            </p>
                        </div>

                        <div className="pt-3 border-t border-gray-50 dark:border-gray-700 flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-400">Assigned:</span>
                                {b.photographer ? (
                                    <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg">
                                        📷 {b.photographer.name}
                                    </span>
                                ) : (
                                    <select
                                        className="text-xs border rounded-lg p-1 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                        onChange={(e) => handleAssignPhotographer(b.id, e.target.value)}
                                        defaultValue=""
                                    >
                                        <option value="" disabled>Pick Photographer...</option>
                                        {photographers.filter(p => p.active).map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                )}
                            </div>

                            <div className="flex gap-2">
                                {b.status === 'PENDING' && (
                                    <>
                                        <button
                                            onClick={() => handleStatusUpdate(b.id, 'APPROVED')}
                                            className="flex-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-bold py-2 rounded-lg text-xs"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(b.id, 'REJECTED')}
                                            className="flex-1 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 font-bold py-2 rounded-lg text-xs"
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}
                                {b.status === 'APPROVED' && (
                                    <>
                                        <button
                                            onClick={() => handleOpenStreamModal(b.id)}
                                            className="flex-1 border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 font-medium py-2 rounded-lg text-xs"
                                        >
                                            Config Stream
                                        </button>
                                        <button
                                            onClick={() => navigate(`/broadcast/${b.id}`)}
                                            className="flex-1 bg-red-600 text-white font-bold py-2 rounded-lg text-xs flex items-center justify-center gap-2"
                                        >
                                            <span>🔴</span> Go Live
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookingsTab;
