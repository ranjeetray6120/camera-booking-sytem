import React from 'react';
import { LayoutDashboard, LogOut } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';

const DeveloperSidebar = ({
    activeTab,
    setActiveTab,
    setSubTab,
    isSidebarOpen,
    setIsSidebarOpen,
    onLogout,
    onExitToApp
}) => {
    const { theme, toggleTheme } = useTheme();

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
                w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 flex flex-col shadow-lg
                fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 hidden md:block">
                    <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400 tracking-wider">DEV CONSOLE</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Platform Control Center</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => { setActiveTab('overview'); setIsSidebarOpen(false); }}
                        className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-all ${activeTab === 'overview'
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                            }`}
                    >
                        <LayoutDashboard className="w-5 h-5" />
                        <span className="font-bold">Overview</span>
                    </button>

                    <button
                        onClick={() => { setActiveTab('studios'); setSubTab('list'); setIsSidebarOpen(false); }}
                        className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-colors ${activeTab === 'studios'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                            }`}
                    >
                        <span>🏢</span>
                        <span className="font-medium">Studio Management</span>
                    </button>

                    <button
                        disabled
                        className="w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 text-gray-300 dark:text-gray-600 cursor-not-allowed"
                    >
                        <span>📅</span>
                        <span className="font-medium">Bookings (Future)</span>
                    </button>

                    <button
                        disabled
                        className="w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 text-gray-300 dark:text-gray-600 cursor-not-allowed"
                    >
                        <span>👥</span>
                        <span className="font-medium">Customers (Future)</span>
                    </button>
                </nav>

                <div className="p-4 border-t border-gray-100 dark:border-gray-700 space-y-2">
                    {/* Theme Toggle */}
                    <div className="flex items-center justify-between mb-2 px-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Theme</span>
                        <button
                            onClick={toggleTheme}
                            className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        >
                            {theme === 'dark' ? '☀️' : '🌙'}
                        </button>
                    </div>

                    <button
                        onClick={onExitToApp}
                        className="w-full flex items-center justify-center space-x-2 bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 py-2 rounded-xl transition-all text-sm font-bold"
                    >
                        <span>⬅️</span>
                        <span>Exit to App</span>
                    </button>
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center justify-center space-x-2 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-500 py-2 rounded-xl transition-all font-bold border border-red-100 dark:border-red-900/20 text-sm"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default DeveloperSidebar;
