import { useNavigate } from 'react-router-dom';
import Navbar from '../layouts/Navbar';
import { Card, Button } from '../components/ui';
import useMyBookings from '../features/booking/hooks/useMyBookings';

const MyBookings = () => {
    const user = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const navigate = useNavigate();

    const {
        bookings,
        isLoading,
        handleShareViewerLink,
        handleWatchLive
    } = useMyBookings(user);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0e0e10] transition-colors duration-300">
            <Navbar />
            <main className="max-w-[95%] mx-auto pt-24 md:pt-32 pb-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-4">
                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">My Bookings</h1>
                    <Button onClick={() => navigate('/explore')} className="w-full md:w-auto rounded-2xl shadow-lg shadow-primary-500/20">New Booking</Button>
                </div>

                {isLoading ? (
                    <div className="text-center py-20 text-gray-500">Loading your bookings...</div>
                ) : bookings.length === 0 ? (
                    <Card className="p-8 md:p-16 text-center border-dashed border-2 border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-[2.5rem]">
                        <span className="text-5xl md:text-6xl mb-6 block">📸</span>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No bookings yet</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">You haven't booked any photography sessions yet. Start your creative journey today!</p>
                        <Button variant="outline" onClick={() => navigate('/explore')} className="rounded-xl px-8">Book Now</Button>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookings.map(b => (
                            <Card key={b.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 group border-gray-200 dark:border-white/5 bg-white dark:bg-[#16161b] rounded-[2rem]">
                                <div className={`h-2 w-full ${b.status === 'APPROVED' ? 'bg-green-500' : b.status === 'PENDING' ? 'bg-yellow-500' : 'bg-gray-300 dark:bg-gray-700'}`}></div>
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h3 className="font-bold text-2xl text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{b.eventType}</h3>
                                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">{new Date(b.bookingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                        </div>
                                        <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${b.status === 'APPROVED' ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400' :
                                            b.status === 'PENDING' ? 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400' :
                                                'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-400'
                                            }`}>
                                            {b.status}
                                        </span>
                                    </div>
                                    <div className="space-y-3 mb-8">
                                        <p className="text-gray-600 dark:text-gray-300 text-sm flex items-center gap-2">
                                            <span className="opacity-50">📍</span> {b.address || b.eventAddress}
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-3 w-full">
                                        {b.status === 'APPROVED' && (
                                            <>
                                                <Button
                                                    className="w-full bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 rounded-xl py-3"
                                                    onClick={() => handleWatchLive(b)}
                                                >
                                                    📺 Watch Live
                                                </Button>
                                                <Button
                                                    variant="secondary"
                                                    className="w-full text-xs rounded-xl py-2.5 dark:bg-white/5 dark:border-white/10 dark:text-white"
                                                    onClick={() => handleShareViewerLink(b)}
                                                >
                                                    🔗 Share Viewer Link
                                                </Button>
                                            </>
                                        )}
                                        <Button variant="ghost" className="w-full text-xs text-gray-400 dark:hover:bg-white/5">View Details</Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default MyBookings;
