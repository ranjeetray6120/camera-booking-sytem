import React from 'react';
import { useTheme } from '../../../context/ThemeContext';

const AdminSidebar = ({
    user,
    activeTab,
    setActiveTab,
    isSidebarOpen,
    setIsSidebarOpen,
    onLogout,
    onBackToApp
}) => {
    const { theme, toggleTheme } = useTheme();

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'bookings', label: 'Bookings', icon: '📅' },
        { id: 'photographers', label: 'Photographers', icon: '📷' },
        { id: 'live', label: 'Live Control', icon: '📡' },
    ];

    return (
        <>
            {/* Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col 
                fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 hidden md:block">
                    <h1 className="text-xl font-bold text-gray-800 dark:text-white tracking-tight">Studio Admin</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{user.adminName || 'Admin Console'}</p>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                            className={`w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 transition-all ${activeTab === item.id
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-semibold'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                }`}
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100 dark:border-gray-700">
                    {/* Desktop Theme Toggle */}
                    <div className="hidden md:flex items-center justify-between mb-4 px-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Theme</span>
                        <button
                            onClick={toggleTheme}
                            className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        >
                            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
                        </button>
                    </div>

                    <button onClick={onBackToApp} className="w-full text-left px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white flex items-center gap-2 transition-colors">
                        <span>←</span> Back to App
                    </button>
                    <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-2 transition-colors font-medium">
                        <span>🚪</span> Logout
                    </button>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;
