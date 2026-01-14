import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import { Button, Card } from '../components/ui';
import StudioList from '../features/media/StudioList';
import { useTheme } from '../context/ThemeContext';
import useDashboard from '../features/dashboard/hooks/useDashboard';

const Dashboard = () => {
    const { user } = useDashboard();
    const { theme } = useTheme();
    const navigate = useNavigate();

    // If user is a customer, show the Booking Dashboard
    if (user && user.role === 'CUSTOMER') {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-[#0e0e10] font-sans text-gray-900 dark:text-white relative overflow-x-hidden transition-colors duration-300">
                <Navbar />

                {/* Ambient Background - Dark Mode Only */}
                <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-0 dark:opacity-100 transition-opacity duration-500">
                    <div className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] bg-purple-900/10 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
                    <div className="absolute top-[20%] -left-[10%] w-[50vw] h-[50vw] bg-indigo-900/10 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-2000"></div>
                </div>

                {/* Ambient Background - Light Mode Only */}
                <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none dark:opacity-0 transition-opacity duration-500">
                    <div className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] bg-purple-200/40 rounded-full blur-[120px] mix-blend-multiply animate-blob"></div>
                    <div className="absolute top-[20%] -left-[10%] w-[50vw] h-[50vw] bg-indigo-200/40 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-2000"></div>
                </div>

                <main className="container mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-20 relative z-10">
                    <div className="flex flex-col lg:flex-row justify-between items-end mb-8 md:mb-16 gap-8">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10 text-xs font-medium text-indigo-600 dark:text-indigo-300 mb-6 backdrop-blur-sm">
                                <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
                                Ready for your next shoot?
                            </div>
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6 leading-tight">
                                Welcome back, <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-pink-400">
                                    {user.name.split(' ')[0]}
                                </span> 👋
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl leading-relaxed max-w-lg">
                                Discover and book professional studios for your next photography session, event, or live broadcast.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                            <Button
                                onClick={() => navigate('/my-bookings')}
                                variant="ghost"
                                className="bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10 !text-gray-900 dark:!text-white w-full sm:min-w-[160px] h-12 md:h-14 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
                            >
                                <span className="text-xl">📅</span>
                                <span className="font-bold">My Bookings</span>
                            </Button>
                            <Button
                                onClick={() => navigate('/explore')}
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white w-full sm:min-w-[170px] h-12 md:h-14 rounded-2xl shadow-xl shadow-indigo-500/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                <span className="text-xl">📸</span>
                                <span className="font-bold">Explore Studios</span>
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-center gap-4 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Studios</h2>
                            <div className="h-px flex-1 bg-gradient-to-r from-gray-200 dark:from-white/10 to-transparent"></div>
                        </div>

                        <div className="bg-white/50 dark:bg-[#18181b]/50 backdrop-blur-sm rounded-[2.5rem] p-4 border border-gray-200 dark:border-white/5 shadow-xl">
                            <StudioList />
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    // Default Landing Page for Guests
    return (
        <div className="min-h-screen bg-white dark:bg-[#0e0e10] font-sans text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-24 pb-16 lg:pt-56 lg:pb-40 overflow-hidden">
                {/* Visual Interest Backgrounds */}
                <div className="absolute top-0 right-0 -z-10 w-full h-full">
                    <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[120px] animate-blob"></div>
                    <div className="absolute bottom-[10%] left-[-5%] w-[40%] h-[40%] bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
                </div>

                <div className="container mx-auto px-4 md:px-6 text-center lg:text-left">
                    <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
                        <div className="lg:w-1/2 relative z-10 pt-10 lg:pt-0">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10 text-[10px] md:text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-6 md:mb-8 backdrop-blur-md">
                                <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
                                TRUSTED BY 500+ CREATIVES IN INDIA
                            </div>
                            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black leading-[1.05] mb-6 md:mb-8 tracking-tighter text-gray-900 dark:text-white">
                                Capture <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
                                    Perfection.
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 md:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                                Book world-class photography studios, professional gear, and elite creators in seconds. Your next masterpiece starts here.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                                <Link to="/register">
                                    <Button size="lg" className="rounded-2xl px-12 h-18 bg-indigo-600 hover:bg-indigo-700 border-0 shadow-2xl shadow-indigo-500/40 text-lg font-bold transform hover:-translate-y-1 transition-all">
                                        Join the Elite
                                    </Button>
                                </Link>
                                <Link to="/explore">
                                    <Button size="lg" variant="outline" className="rounded-2xl px-12 h-18 border-2 border-gray-200 dark:border-white/10 text-lg font-bold backdrop-blur-sm hover:bg-white/10 transition-all">
                                        Explore Spaces
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            {/* Decorative Elements */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>

                            <div className="relative glass-effect p-4 rounded-[4rem] shadow-3xl transform rotate-1 hover:rotate-0 transition-all duration-1000 group">
                                <div className="rounded-[3rem] overflow-hidden relative">
                                    <img
                                        src="/images/premium-studio-hero.png"
                                        alt="Premium Photography Studio"
                                        className="w-full object-cover h-[650px] transform group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-12 left-12 text-white">
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="flex -space-x-3">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-gray-800 flex items-center justify-center text-[10px] font-bold">
                                                        {i === 3 ? '+12' : '👤'}
                                                    </div>
                                                ))}
                                            </div>
                                            <span className="text-sm font-bold text-indigo-300">Live in Zen Studio</span>
                                        </div>
                                        <h3 className="text-3xl font-black tracking-tight">Industrial Loft #4</h3>
                                        <p className="text-gray-300 font-medium">New York • Premium Gear Included</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-gray-50 dark:bg-[#16161b]">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="space-y-4">
                            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-3xl">✨</div>
                            <h3 className="text-2xl font-bold">Premium Quality</h3>
                            <p className="text-gray-500 dark:text-gray-400">All our listed studios pass a rigorous quality check for lighting and equipment.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-3xl">⚡</div>
                            <h3 className="text-2xl font-bold">Instant Booking</h3>
                            <p className="text-gray-500 dark:text-gray-400">No more back-and-forth emails. Book your session instantly with real-time availability.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center text-3xl">🛡️</div>
                            <h3 className="text-2xl font-bold">Secure Payments</h3>
                            <p className="text-gray-500 dark:text-gray-400">Your payments are protected and only released after the session is complete.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-24 bg-white dark:bg-[#0e0e10]">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-20">
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Simple, Transparent Pricing</h2>
                        <p className="text-lg text-gray-500 dark:text-gray-400">Choose the plan that fits your creative needs. No hidden fees.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-20">
                        {/* Starter Plan */}
                        <Card className="p-10 border-gray-200/50 dark:border-white/5 bg-white/70 dark:bg-[#16161b]/70 backdrop-blur-xl flex flex-col hover:border-indigo-500/30 transition-all rounded-[2.5rem] shadow-xl !overflow-visible">
                            <h3 className="text-xl font-bold mb-2 opacity-90">Starter</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-extrabold">₹999</span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">/2-hour</span>
                            </div>
                            <ul className="space-y-4 mb-10 flex-1">
                                {['AC Studio Space', 'Basic Godox Lights', '20 Edit-ready Photos'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-200 font-medium">
                                        <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-[10px] font-bold shrink-0">✓</div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Button fullWidth variant="outline" onClick={() => navigate('/explore')} className="rounded-2xl h-12 border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 dark:text-gray-300">Book Now</Button>
                        </Card>

                        {/* Gold Member */}
                        <Card className="p-10 border-indigo-500/50 dark:border-indigo-500/50 bg-white dark:bg-[#1e1e24] flex flex-col relative scale-105 shadow-[0_20px_50px_rgba(79,70,229,0.2)] z-10 rounded-[2.5rem] !overflow-visible">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-600 to-pink-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap z-20">
                                Top Pick for Weddings
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-indigo-600 dark:text-indigo-400">Gold Member</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-extrabold">₹2,499</span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">/session</span>
                            </div>
                            <ul className="space-y-4 mb-10 flex-1">
                                {[
                                    '5 Hour Full Studio Access',
                                    'High-end Elinchrom Lights',
                                    'On-site Makeup Station',
                                    'Free GST Invoicing'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-100 font-medium">
                                        <div className="w-5 h-5 rounded-full bg-indigo-500 text-white flex items-center justify-center text-[10px] font-bold shadow-sm shrink-0">✓</div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Button fullWidth onClick={() => navigate('/explore')} className="rounded-2xl h-12 bg-gradient-to-r from-indigo-600 to-purple-600 border-0 shadow-lg shadow-indigo-500/40 transform hover:scale-[1.02] transition-transform">Get the Deal</Button>
                        </Card>

                        {/* Corporate Plan */}
                        <Card className="p-10 border-gray-200/50 dark:border-white/5 bg-white/70 dark:bg-[#16161b]/70 backdrop-blur-xl flex flex-col hover:border-indigo-500/30 transition-all rounded-[2.5rem] shadow-xl !overflow-visible">
                            <h3 className="text-xl font-bold mb-2 opacity-90">Corporate/Agency</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-extrabold">₹12,499</span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">/day</span>
                            </div>
                            <ul className="space-y-4 mb-10 flex-1">
                                {['Full Day Shoot (12 Hrs)', 'Professional 4k Cinema Gear', 'Video Editing Station', 'No Cost EMI Available'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-200 font-medium">
                                        <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-[10px] font-bold shrink-0">✓</div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Button fullWidth variant="outline" onClick={() => navigate('/contact')} className="rounded-2xl h-12 border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 dark:text-gray-300">Contact Sales</Button>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Live Streaming Highlight */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="bg-gray-900 rounded-[3rem] p-8 md:p-16 relative overflow-hidden text-white shadow-2xl">
                        <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none">
                            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-indigo-500 blur-[150px] rounded-full"></div>
                        </div>

                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                            <div className="lg:w-1/2">
                                <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-300 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-red-500/30">
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                                    WebRTC Live Streaming
                                </div>
                                <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">Broadcast your moments to the world.</h2>
                                <p className="text-indigo-100/80 text-lg mb-10 leading-relaxed">
                                    Our high-definition streaming ensures zero lag and crystal clear audio. Perfect for weddings, corporate launches, and distance learning.
                                </p>
                                <Button size="lg" variant="secondary" className="rounded-xl px-10 h-14 !text-gray-900 hover:bg-gray-100 border-0 shadow-xl">Explore Live Features</Button>
                            </div>
                            <div className="lg:w-1/2 w-full">
                                <div className="aspect-video bg-gray-800 rounded-3xl overflow-hidden border border-gray-700 shadow-3xl relative group">
                                    <img
                                        src="/images/live-stream-preview.png"
                                        alt="Live Stream Preview"
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                                        <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                                            <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[30px] border-l-white border-b-[15px] border-b-transparent ml-2"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Dashboard;
