import { useState, useEffect, useCallback } from 'react';
import api from '../../../services/api';

const useDeveloperDashboard = (user) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({ totalStudios: 0, activeStudios: 0, inactiveStudios: 0, totalCustomers: 0 });
    const [subTab, setSubTab] = useState('list');
    const [studios, setStudios] = useState([]);
    const [activities, setActivities] = useState([]);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isLoading, setIsLoading] = useState(false);

    // Modal States
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [modalConfig, setModalConfig] = useState({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: () => { },
        studioId: null
    });

    const fetchStats = useCallback(async () => {
        try {
            const response = await api.get('/api/developer/stats');
            setStats(response.data);
            const actRes = await api.get('/api/developer/activities');
            setActivities(actRes.data);
        } catch (error) {
            console.error("Failed to fetch dev data", error);
        }
    }, []);

    const fetchStudios = useCallback(async () => {
        try {
            const response = await api.get('/api/developer/studios');
            setStudios(response.data);
        } catch (error) {
            console.error("Failed to fetch studios", error);
        }
    }, []);

    // Fetch Stats & Studios based on Tab
    useEffect(() => {
        if (activeTab === 'overview') {
            fetchStats();
        } else if (activeTab === 'studios') {
            fetchStudios();
        }
    }, [activeTab, fetchStats, fetchStudios]);

    const handleCreateStudio = async (formData, resetForm) => {
        setIsLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await api.post('/api/developer/studios', formData);
            alert('Studio created successfully! Database and Admin initialized.');
            if (resetForm) resetForm();
            fetchStudios();
            fetchStats();
            setIsCreateModalOpen(false);
        } catch (error) {
            console.error(error);
            setMessage({ type: 'error', text: error.response?.data || 'Failed to create studio.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleToggleStatus = async (id) => {
        try {
            await api.put(`/api/developer/studios/${id}/status`);
            fetchStudios();
            fetchStats();
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Failed to update status");
        }
    };

    const handleDeleteStudio = async (id) => {
        setModalConfig(prev => ({ ...prev, isOpen: false }));
        try {
            await api.delete(`/api/developer/studios/${id}`);
            fetchStudios();
            fetchStats();
        } catch (error) {
            console.error("Failed to delete studio", error);
            alert(error.response?.data || 'Failed to delete studio.');
        }
    };

    const confirmDeleteStudio = (studio) => {
        setModalConfig({
            isOpen: true,
            title: 'Delete Studio?',
            message: `Are you sure you want to PERMANENTLY delete "${studio.name}"? This will drop the database and cannot be undone.`,
            variant: 'danger',
            confirmText: 'Yes, Delete',
            onConfirm: () => handleDeleteStudio(studio.id)
        });
    };

    return {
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
    };
};

export default useDeveloperDashboard;
