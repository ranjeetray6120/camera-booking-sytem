import React from 'react';
import { LayoutDashboard, Calendar, Video, User as UserIcon, LogOut } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext'; // Assuming ThemeContext is in this path

const PhotographerSidebar = ({
    activeTab,
    setActiveTab,
    isSidebarOpen,
    setIsSidebarOpen,
    onLogout,
    onExitToApp
}) => {
    const { theme, toggleTheme } = useTheme();

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'bookings', label: 'Assigned Bookings', icon: Calendar },
        { id: 'live', label: 'Live Control', icon: Video },
        { id: 'profile', label: 'Profile', icon: UserIcon },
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
                w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white flex flex-col shadow-lg
                fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 hidden md:block">
                    <h1 className="text-xl font-bold tracking-tight text-yellow-600 dark:text-yellow-400">STUDIO CAM</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Photographer Access</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                                className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-colors ${activeTab === item.id
                                    ? 'bg-yellow-600 dark:bg-yellow-500 text-white font-bold shadow-md'
                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </button>
                        );
                    })}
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

                    <button onClick={onExitToApp} className="w-full text-left px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-2">
                        <span>←</span> Exit to App
                    </button>
                    <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors flex items-center gap-2 font-medium">
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                </div>
            </aside>
        </>
    );
};

export default PhotographerSidebar;
