import React from 'react';

const DeveloperStudiosTab = ({ studios, onToggleStatus, onConfirmDelete }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Studio Management</h3>
            </div>

            {/* Studio List Table */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Studio Name</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Code</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Admin</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                        {studios.map(studio => (
                            <tr key={studio.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-gray-900 dark:text-white">{studio.name || 'Unnamed Studio'}</div>
                                    <div className="text-xs text-gray-500">{studio.companyCode}</div>
                                </td>
                                <td className="px-6 py-4 font-mono text-sm text-blue-600 font-bold">{studio.companyCode}</td>
                                <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{studio.adminEmail}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-colors ${studio.active ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                        {studio.active ? 'ACTIVE' : 'INACTIVE'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => onToggleStatus(studio.id)}
                                        className={`text-xs font-bold mr-3 underline transition-colors ${studio.active ? 'text-red-500 hover:text-red-600' : 'text-green-500 hover:text-green-600'}`}
                                    >
                                        {studio.active ? 'Deactivate' : 'Activate'}
                                    </button>
                                    <button
                                        onClick={() => onConfirmDelete(studio.id)}
                                        className="text-xs font-bold text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DeveloperStudiosTab;
