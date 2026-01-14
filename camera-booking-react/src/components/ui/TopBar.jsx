import React from 'react';
import {
    Search,
    Bell,
    Moon,
    Sun,
    Menu,
    User,
    ChevronDown,
    Settings,
    LogOut
} from 'lucide-react';
import NotificationBell from '../../features/notifications/NotificationBell';
import { useTheme } from '../../context/ThemeContext';
import { Dropdown, DropdownItem } from './index';

const TopBar = ({
    title,
    user,
    onLogout,
    toggleSidebar,
    extraActions
}) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md px-4 md:px-8 transition-colors duration-300">
            {/* Left Section: Mobile Menu & Title */}
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-2 -ml-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 md:hidden transition-colors"
                >
                    <Menu className="w-5 h-5" />
                </button>

                <div className="flex flex-col">
                    <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                        {title}
                    </h1>
                    <div className="hidden md:flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                        <span className="w-1 h-1 rounded-full bg-indigo-500 animate-pulse"></span>
                        {user?.role || 'User'} Console
                    </div>
                </div>
            </div>

            {/* Mobile View Title Overlay */}
            <div className={`md:hidden absolute left-1/2 -translate-x-1/2 font-bold text-gray-900 dark:text-white pointer-events-none transition-opacity ${title.length > 20 ? 'opacity-0' : 'opacity-100'}`}>
                {title}
            </div>

            {/* Middle Section: Search (Hidden on Mobile) */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
                <div className="relative w-full group">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 group-focus-within:text-indigo-500 dark:group-focus-within:text-indigo-400 transition-colors z-10" />
                    <input
                        type="text"
                        placeholder="Search bookings, studios..."
                        className="w-full h-11 pl-11 pr-4 bg-gray-100/50 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white dark:focus:bg-gray-800/80 focus:border-indigo-500/50 dark:focus:border-indigo-400/50 text-gray-900 dark:text-gray-100 transition-all shadow-sm"
                    />
                </div>
            </div>

            {/* Right Section: Actions & Profile */}
            <div className="flex items-center gap-2 md:gap-4">
                {/* Extra Actions (Buttons etc) */}
                <div className="hidden sm:flex items-center border-r border-gray-100 dark:border-gray-800 pr-4 mr-2 gap-2">
                    {extraActions}
                </div>

                <div className="flex items-center gap-1 md:gap-2">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        title="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    <div className="p-1 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <NotificationBell />
                    </div>
                </div>

                {/* User Dropdown */}
                <div className="ml-2 pl-4 border-l border-gray-100 dark:border-gray-800">
                    <Dropdown
                        trigger={
                            <button className="flex items-center gap-2 md:gap-3 group focus:outline-none">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs border-2 border-white dark:border-gray-700 shadow-sm transition-transform group-hover:scale-105">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <div className="hidden md:flex flex-col items-start leading-tight">
                                    <span className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[100px]">
                                        {user?.name || 'User'}
                                    </span>
                                    <span className="text-[10px] text-gray-400 font-medium">
                                        Online
                                    </span>
                                </div>
                                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                            </button>
                        }
                    >
                        <div className="px-4 py-3 border-b border-gray-50 dark:border-gray-800 md:hidden">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">{user?.name}</p>
                            <p className="text-xs text-gray-500">{user?.role}</p>
                        </div>

                        <DropdownItem onClick={() => { }}>
                            <User className="w-4 h-4 mr-2 text-indigo-500" />
                            My Profile
                        </DropdownItem>
                        <DropdownItem onClick={() => { }}>
                            <Settings className="w-4 h-4 mr-2 text-gray-500" />
                            Settings
                        </DropdownItem>
                        <div className="h-px bg-gray-50 dark:bg-gray-800 my-1"></div>
                        <DropdownItem onClick={onLogout} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10">
                            <LogOut className="w-4 h-4 mr-2" />
                            Sign Out
                        </DropdownItem>
                    </Dropdown>
                </div>
            </div>
        </header>
    );
};

export default TopBar;
