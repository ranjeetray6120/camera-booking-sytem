import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLogout } from '../features/auth/hooks/useAuth';
import { Button } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import NotificationBell from '../features/notifications/NotificationBell';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [user, setUser] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const logout = useLogout();
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    // Check auth state
    useEffect(() => {
        try {
            const userData = JSON.parse(sessionStorage.getItem('loggedInUser'));
            setUser(userData);
        } catch (e) {
            console.error("Failed to parse user", e);
        }

        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const navLinks = [
        { label: 'Home', path: '/dashboard' },
        { label: 'Explore', path: '/explore' },
        { label: 'Services', path: '/services' },
        { label: 'Support', path: '/contact' },
        { label: 'About', path: '/about' },
        ...(user?.role === 'CUSTOMER' ? [
            { label: 'My Bookings', path: '/my-bookings' },
            { label: 'AI Media', path: '/media-selection' }
        ] : []),
        ...(user?.role === 'ADMIN' ? [{ label: 'Admin', path: '/admin' }] : []),
        ...(user?.role === 'PHOTOGRAPHER' ? [{ label: 'Schedule', path: '/photographer' }] : []),
    ];

    return (
        <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex justify-center px-4 ${scrolled ? 'pt-2' : 'pt-6'}`}>
            <nav className={`
                w-full max-w-[98%] transition-all duration-500 rounded-[2.5rem] 
                ${scrolled || isMobileMenuOpen
                    ? 'glass-effect py-2 px-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(79,70,229,0.1)]'
                    : 'bg-transparent py-4 px-4'
                }
                flex justify-between items-center relative
            `}>
                <Link to="/" className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xl shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
                        C
                    </div>
                    <span className="hidden sm:inline-block">
                        <span className="text-slate-900 dark:text-white">Camera</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">Booking</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-2">
                    {navLinks.map((link, idx) => (
                        <Link
                            key={idx}
                            to={link.path}
                            className="px-5 py-2.5 text-sm font-bold text-slate-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-indigo-50/50 dark:hover:bg-indigo-500/10 transition-all uppercase tracking-wide"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
                    >
                        {theme === 'dark' ? '☀️' : '🌙'}
                    </button>

                    <div className="h-6 w-px bg-gray-200 dark:bg-white/10 mx-2 hidden sm:block"></div>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <NotificationBell />
                            <span className="text-sm font-bold text-slate-900 dark:text-white hidden lg:block">
                                {user.name.split(' ')[0]}
                            </span>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="rounded-xl font-bold text-slate-700 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-red-500/10 border border-slate-200 dark:border-white/5"
                            >
                                Sign Out
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/login" className="px-5 py-2 text-sm font-bold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors hidden sm:block">
                                Login
                            </Link>
                            <Link to="/register">
                                <Button size="sm" className="rounded-xl px-6 bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-500/20 font-bold border-0">
                                    Join Now
                                </Button>
                            </Link>
                        </div>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={toggleMobileMenu}
                        className="md:hidden w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-all"
                    >
                        {isMobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`
                    md:hidden absolute top-[calc(100%+12px)] left-0 w-full glass-effect rounded-[2rem] shadow-2xl transition-all duration-300 overflow-hidden
                    ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 scale-100' : 'max-h-0 opacity-0 scale-95'}
                `}>
                    <div className="flex flex-col p-8 space-y-6">
                        {navLinks.map((link, idx) => (
                            <Link
                                key={idx}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-xl font-black text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
