import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import usePhotographerDashboard from '../features/photographer/hooks/usePhotographerDashboard';
import { TopBar } from '../components/ui';
import { useLogout } from '../features/auth/hooks/useAuth';
import { Video } from 'lucide-react';

// Refactored Components
import PhotographerSidebar from '../features/photographer/components/PhotographerSidebar';
import PhotographerOverviewTab from '../features/photographer/components/PhotographerOverviewTab';
import PhotographerBookingsTab from '../features/photographer/components/PhotographerBookingsTab';
import PhotographerLiveTab from '../features/photographer/components/PhotographerLiveTab';
import PhotographerProfileTab from '../features/photographer/components/PhotographerProfileTab';

const PhotographerDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const logout = useLogout();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const {
        activeTab,
        setActiveTab,
        bookings,
        activities,
        isLoading,
        handleStartStream
    } = usePhotographerDashboard(user);

    if (!user) return null;

    const getPageTitle = () => {
        switch (activeTab) {
            case 'dashboard': return 'My Dashboard';
            case 'bookings': return 'Assigned Bookings';
            case 'live': return 'Broadcast Center';
            case 'profile': return 'My Profile';
            default: return 'Photographer Console';
        }
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return <PhotographerOverviewTab activities={activities} bookings={bookings} />;
            case 'bookings':
                return <PhotographerBookingsTab bookings={bookings} onSelectBooking={() => setActiveTab('live')} />;
            case 'live':
                return <PhotographerLiveTab bookings={bookings} onStartStream={handleStartStream} />;
            case 'profile':
                return <PhotographerProfileTab user={user} bookingsCount={bookings.length} />;
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400">
                        <Video className="w-16 h-16 mb-4 opacity-20" />
                        <p className="text-xl">Select a booking to start streaming.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col md:flex-row font-sans relative transition-colors duration-300">
            <PhotographerSidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                onLogout={logout}
                onExitToApp={() => navigate('/dashboard')}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <TopBar
                    title={getPageTitle()}
                    user={user}
                    onLogout={logout}
                    toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                />

                <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
                    {renderTabContent()}
                </main>
            </div>
        </div>
    );
};

export default PhotographerDashboard;
