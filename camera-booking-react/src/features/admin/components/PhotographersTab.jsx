import React from 'react';
import { Button } from '../../../components/ui';

const PhotographersTab = ({
    photographers,
    setEditingPhotographer,
    confirmDelete,
    setIsPhotographerModalOpen
}) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Team</h2>
                <Button
                    onClick={() => setIsPhotographerModalOpen(true)}
                    size="sm"
                    className="shadow-lg w-full sm:w-auto"
                >
                    + Add Photographer
                </Button>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {photographers.map(p => (
                    <div key={p.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-2xl mb-4">📷</div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{p.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{p.mobile}</p>
                        <div className={`mt-4 px-3 py-1 rounded-full text-xs font-bold ${p.active ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'}`}>
                            {p.active ? 'Available' : 'Disabled'}
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 w-full flex justify-center gap-4">
                            <button
                                onClick={() => setEditingPhotographer(p)}
                                className="text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => confirmDelete('photographer', p.id, p.name)}
                                className="text-sm font-bold text-red-600 hover:text-red-700 dark:text-red-400"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PhotographersTab;
