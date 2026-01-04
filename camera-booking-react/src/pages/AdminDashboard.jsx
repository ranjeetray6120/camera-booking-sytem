import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal, TopBar } from '../components/ui';
import CreateBookingForm from '../features/booking/forms/CreateBookingForm';
import AddPhotographerForm from '../features/admin/forms/AddPhotographerForm';
import LiveStreamForm from '../features/stream/forms/LiveStreamForm';
import { ConfirmationModal } from '../components/ui';
import useAdminDashboard from '../features/admin/hooks/useAdminDashboard';

// Refactored Components
import AdminSidebar from '../features/admin/components/AdminSidebar';
import DashboardTab from '../features/admin/components/DashboardTab';
import BookingsTab from '../features/admin/components/BookingsTab';
import PhotographersTab from '../features/admin/components/PhotographersTab';
import LiveControlTab from '../features/admin/components/LiveControlTab';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(sessionStorage.getItem('loggedInUser'));

    const {
        activeTab, setActiveTab,
        stats,
        analytics,
        activities,
        bookings,
        photographers,
        activeStreams,
        endedStreams,
        isLoading,
        isBookingModalOpen, setIsBookingModalOpen,
        isPhotographerModalOpen, setIsPhotographerModalOpen,
        isLiveStreamModalOpen, setIsLiveStreamModalOpen,
        selectedBookingId,
        editingBooking, setEditingBooking,
        editingPhotographer, setEditingPhotographer,
        deleteModal, setDeleteModal,
        handleStatusUpdate,
        handleAssignPhotographer,
        handleCreateBooking,
        handleAddPhotographer,
        handleOpenStreamModal,
        handleSaveStream,
        handleUpdateBooking,
        handleUpdatePhotographer,
        confirmDelete,
        handleDelete,
        terminateStream,
        logout
    } = useAdminDashboard(user);

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const getPageTitle = () => {
        switch (activeTab) {
            case 'dashboard': return 'Dashboard Overview';
            case 'bookings': return 'Booking Management';
            case 'photographers': return 'Photographer Directory';
            case 'live': return 'Live Control Center';
            default: return 'Admin Console';
        }
    };

    if (!user) return null;

    const renderTabContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <DashboardTab
                        stats={stats}
                        analytics={analytics}
                        activities={activities}
                    />
                );
            case 'bookings':
                return (
                    <BookingsTab
                        bookings={bookings}
                        photographers={photographers}
                        handleAssignPhotographer={handleAssignPhotographer}
                        handleStatusUpdate={handleStatusUpdate}
                        handleOpenStreamModal={handleOpenStreamModal}
                        setEditingBooking={setEditingBooking}
                        confirmDelete={confirmDelete}
                        setIsBookingModalOpen={setIsBookingModalOpen}
                    />
                );
            case 'photographers':
                return (
                    <PhotographersTab
                        photographers={photographers}
                        setEditingPhotographer={setEditingPhotographer}
                        confirmDelete={confirmDelete}
                        setIsPhotographerModalOpen={setIsPhotographerModalOpen}
                    />
                );
            case 'live':
                return (
                    <LiveControlTab
                        activeStreams={activeStreams}
                        endedStreams={endedStreams}
                        bookings={bookings}
                        terminateStream={terminateStream}
                        setActiveTab={setActiveTab}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col md:flex-row font-sans relative transition-colors duration-300">
            <AdminSidebar
                user={user}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                onLogout={logout}
                onBackToApp={() => navigate('/dashboard')}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <TopBar
                    title={getPageTitle()}
                    user={{ name: user.adminName, role: user.role }}
                    onLogout={logout}
                    toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                    extraActions={
                        activeTab === 'bookings' ? (
                            <button
                                onClick={() => setIsBookingModalOpen(true)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2"
                            >
                                <span>+</span> New Booking
                            </button>
                        ) : activeTab === 'photographers' ? (
                            <button
                                onClick={() => setIsPhotographerModalOpen(true)}
                                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-purple-500/20 transition-all flex items-center gap-2"
                            >
                                <span>+</span> Add Photographer
                            </button>
                        ) : null
                    }
                />

                <main className="flex-1 p-4 md:p-8 overflow-y-auto relative">
                    {renderTabContent()}
                </main>

                {/* Create Modals */}
                <Modal
                    isOpen={isBookingModalOpen}
                    onClose={() => setIsBookingModalOpen(false)}
                    title="Create New Booking"
                >
                    <CreateBookingForm onSubmit={handleCreateBooking} isLoading={isLoading} />
                </Modal>

                <Modal
                    isOpen={isPhotographerModalOpen}
                    onClose={() => setIsPhotographerModalOpen(false)}
                    title="Register New Photographer"
                >
                    <AddPhotographerForm onSubmit={handleAddPhotographer} isLoading={isLoading} />
                </Modal>

                <Modal
                    isOpen={isLiveStreamModalOpen}
                    onClose={() => setIsLiveStreamModalOpen(false)}
                    title="Configure Live Stream"
                >
                    <LiveStreamForm
                        bookingId={selectedBookingId}
                        onSubmit={handleSaveStream}
                        isLoading={isLoading}
                    />
                </Modal>

                {/* Edit Modals */}
                <Modal
                    isOpen={!!editingBooking}
                    onClose={() => setEditingBooking(null)}
                    title="Edit Booking"
                >
                    {editingBooking && (
                        <CreateBookingForm
                            onSubmit={handleUpdateBooking}
                            isLoading={isLoading}
                            initialData={editingBooking}
                        />
                    )}
                </Modal>

                <Modal
                    isOpen={!!editingPhotographer}
                    onClose={() => setEditingPhotographer(null)}
                    title="Edit Photographer"
                >
                    {editingPhotographer && (
                        <AddPhotographerForm
                            onSubmit={handleUpdatePhotographer}
                            isLoading={isLoading}
                            initialData={editingPhotographer}
                        />
                    )}
                </Modal>

                <ConfirmationModal
                    isOpen={deleteModal.isOpen}
                    title={deleteModal.title}
                    message={deleteModal.message}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteModal({ ...deleteModal, isOpen: false })}
                    variant="danger"
                />
            </div>
        </div>
    );
};

export default AdminDashboard;
