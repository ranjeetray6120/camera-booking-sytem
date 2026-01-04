import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConfirmationModal, Modal, TopBar } from '../components/ui';
import CreateStudioForm from '../features/admin/forms/CreateStudioForm';
import { useLogout } from '../features/auth/hooks/useAuth';
import useDeveloperDashboard from '../features/developer/hooks/useDeveloperDashboard';

// Refactored Components
import DeveloperSidebar from '../features/developer/components/DeveloperSidebar';
import DeveloperOverviewTab from '../features/developer/components/DeveloperOverviewTab';
import DeveloperStudiosTab from '../features/developer/components/DeveloperStudiosTab';

const DeveloperDashboard = () => {
    const logout = useLogout();
    const navigate = useNavigate();
    const user = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const {
        activeTab, setActiveTab,
        stats,
        subTab, setSubTab,
        studios,
        activities,
        message,
        isLoading,
        isCreateModalOpen, setIsCreateModalOpen,
        modalConfig, setModalConfig,
        handleCreateStudio,
        handleToggleStatus,
        confirmDeleteStudio
    } = useDeveloperDashboard(user);

    // Role Check Render
    if (!user || user.role !== 'DEVELOPER') {
        return <div className="p-8 text-center text-red-500 font-bold bg-white dark:bg-gray-900 min-h-screen flex items-center justify-center italic">Access Denied. Developer role required.</div>;
    }

    const getPageTitle = () => {
        switch (activeTab) {
            case 'overview': return 'System Overview';
            case 'studios': return 'Studio Workspace';
            default: return 'Developer Console';
        }
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'overview':
                return <DeveloperOverviewTab stats={stats} activities={activities} isLoading={isLoading} />;
            case 'studios':
                return <DeveloperStudiosTab studios={studios} onToggleStatus={handleToggleStatus} onConfirmDelete={confirmDeleteStudio} />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex flex-col md:flex-row font-sans transition-colors duration-300 relative">
            <DeveloperSidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                setSubTab={setSubTab}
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
                    extraActions={
                        activeTab === 'studios' ? (
                            <button
                                onClick={() => setIsCreateModalOpen(true)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2"
                            >
                                <span>+</span> Register Studio
                            </button>
                        ) : null
                    }
                />

                <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-gray-100 dark:bg-gray-950 transition-colors">
                    {renderTabContent()}
                </main>

                {/* Create Studio Modal */}
                <Modal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                    title="Create New Studio Tenant"
                    maxWidth="max-w-3xl"
                >
                    <div>
                        {message.text && (
                            <div className={`p-4 mb-6 rounded flex items-center ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                                <span className="mr-2 text-xl">{message.type === 'success' ? '✅' : '⚠️'}</span>
                                {message.text}
                            </div>
                        )}
                        <CreateStudioForm
                            onSubmit={handleCreateStudio}
                            isLoading={isLoading}
                        />
                    </div>
                </Modal>

                <ConfirmationModal
                    isOpen={modalConfig.isOpen}
                    title={modalConfig.title}
                    message={modalConfig.message}
                    variant={modalConfig.variant}
                    confirmText={modalConfig.confirmText}
                    onConfirm={modalConfig.onConfirm}
                    onCancel={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
                />
            </div>
        </div>
    );
};

export default DeveloperDashboard;
