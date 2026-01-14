import Navbar from '../layouts/Navbar';
import { Button, Input, Card, Select } from '../components/ui';
import useBookingPage from '../features/booking/hooks/useBookingPage';

const Booking = () => {
    const {
        eventType, setEventType,
        bookingDate, setBookingDate,
        eventAddress, setEventAddress,
        customerMobile, setCustomerMobile,
        errorMessage, successMessage,
        studio,
        handleSubmit,
        isLoading
    } = useBookingPage();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0e0e10] flex flex-col transition-colors duration-300">
            <Navbar />

            {/* Ambient Background - Dark Mode Only */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-0 dark:opacity-100 transition-opacity duration-500">
                <div className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] bg-purple-900/10 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
                <div className="absolute top-[20%] -left-[10%] w-[50vw] h-[50vw] bg-indigo-900/10 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-2000"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-12 md:pb-20 flex-1 flex items-center justify-center relative z-10">
                <Card className="w-full max-w-2xl p-6 md:p-10 shadow-2xl rounded-[2rem] md:rounded-[2.5rem] border-gray-200/50 dark:border-white/5 bg-white/80 dark:bg-[#16161b]/80 backdrop-blur-xl transition-all">
                    <div className="text-center mb-8 md:mb-10">
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Book Your Session</h2>
                        {studio && (
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-4 backdrop-blur-sm">
                                <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
                                with {studio.name}
                            </div>
                        )}
                        <p className="text-slate-500 dark:text-gray-400 mt-4 font-medium">Fill in the details for your upcoming event.</p>
                    </div>

                    {errorMessage && (
                        <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-4 rounded-2xl mb-8 flex items-center gap-2 border border-red-100 dark:border-red-500/20 text-sm font-medium animate-shake">
                            ⚠️ {errorMessage}
                        </div>
                    )}

                    {successMessage && (
                        <div className="bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 p-4 rounded-2xl mb-8 flex items-center gap-2 border border-green-100 dark:border-green-500/20 text-sm font-medium">
                            ✅ {successMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            <Select
                                label="Event Type"
                                value={eventType}
                                onChange={(e) => setEventType(e.target.value)}
                                options={[
                                    { value: 'WEDDING', label: 'Wedding' },
                                    { value: 'BIRTHDAY', label: 'Birthday' },
                                    { value: 'PRE_WEDDING', label: 'Pre-Wedding' },
                                    { value: 'ENGAGEMENT', label: 'Engagement' },
                                    { value: 'CORPORATE', label: 'Corporate' },
                                    { value: 'FASHION', label: 'Fashion' },
                                    { value: 'BABY_SHOOT', label: 'Baby Shoot' },
                                ]}
                            />

                            <div className="space-y-2">
                                <label className="block text-slate-700 dark:text-gray-300 text-sm font-bold ml-1">Event Date</label>
                                <Input
                                    type="date"
                                    value={bookingDate}
                                    onChange={(e) => setBookingDate(e.target.value)}
                                    required
                                    className="rounded-2xl h-[52px] border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 focus:ring-indigo-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-slate-700 dark:text-gray-300 text-sm font-bold ml-1">Event Address</label>
                            <Input
                                type="text"
                                value={eventAddress}
                                onChange={(e) => setEventAddress(e.target.value)}
                                placeholder="Venue name and full address"
                                required
                                className="rounded-2xl h-[52px] border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 focus:ring-indigo-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-slate-700 dark:text-gray-300 text-sm font-bold ml-1">Contact Number</label>
                            <Input
                                type="tel"
                                value={customerMobile}
                                onChange={(e) => setCustomerMobile(e.target.value)}
                                placeholder="+91 98765 43210"
                                required
                                className="rounded-2xl h-[52px] border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 focus:ring-indigo-500"
                            />
                        </div>

                        <div className="pt-6">
                            <Button
                                type="submit"
                                fullWidth
                                size="lg"
                                disabled={isLoading}
                                className="h-16 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-lg shadow-xl shadow-indigo-500/25 border-0 transform hover:-translate-y-1 transition-all"
                            >
                                {isLoading ? 'Processing...' : 'Confirm Booking'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Booking;
