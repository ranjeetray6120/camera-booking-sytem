import { useState, useEffect, useCallback } from 'react';
import api from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const useAdminDashboard = (user) => {
    const navigate = useNavigate();

    // Role Guard
    useEffect(() => {
        if (!user || user.role !== 'ADMIN') {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState({});
    const [bookings, setBookings] = useState([]);
    const [photographers, setPhotographers] = useState([]);
    const [activeStreams, setActiveStreams] = useState([]);
    const [endedStreams, setEndedStreams] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [analytics, setAnalytics] = useState(null);
    const [activities, setActivities] = useState([]);

    // Modal States
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [isPhotographerModalOpen, setIsPhotographerModalOpen] = useState(false);
    const [isLiveStreamModalOpen, setIsLiveStreamModalOpen] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState(null);

    // CRUD States
    const [editingBooking, setEditingBooking] = useState(null);
    const [editingPhotographer, setEditingPhotographer] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, type: '', id: null, title: '', message: '' });

    const fetchBookings = useCallback(() => {
        setIsLoading(true);
        api.get('/api/admin/bookings')
            .then(res => setBookings(res.data))
            .catch(console.error)
            .finally(() => setIsLoading(false));
    }, []);

    const fetchPhotographers = useCallback(() => {
        api.get('/api/admin/photographers').then(res => setPhotographers(res.data)).catch(console.error);
    }, []);

    const fetchActiveStreams = useCallback(() => {
        api.get('/api/streams', { params: { status: 'LIVE' } })
            .then(res => setActiveStreams(res.data))
            .catch(console.error);

        api.get('/api/streams', { params: { status: 'ENDED' } })
            .then(res => setEndedStreams(res.data))
            .catch(console.error);
    }, []);

    // Fetch Stats
    useEffect(() => {
        if (activeTab === 'dashboard') {
            api.get('/api/admin/dashboard').then(res => setStats(res.data)).catch(console.error);
            api.get('/api/admin/analytics').then(res => setAnalytics(res.data)).catch(console.error);
            api.get('/api/admin/activities').then(res => setActivities(res.data)).catch(console.error);
        } else if (activeTab === 'bookings') {
            fetchBookings();
            fetchPhotographers();
        } else if (activeTab === 'photographers') {
            fetchPhotographers();
        } else if (activeTab === 'live') {
            fetchActiveStreams();
        }
    }, [activeTab, fetchBookings, fetchPhotographers, fetchActiveStreams]);

    // Actions
    const handleStatusUpdate = async (id, status) => {
        try {
            await api.patch(`/api/bookings/${id}/status`, null, { params: { status } });
            fetchBookings();
            window.showToast({ title: 'Success', message: 'Status Updated', type: 'SUCCESS' });
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: 'Action failed', type: 'DANGER' });
        }
    };

    const handleAssignPhotographer = async (bookingId, photographerId) => {
        if (!photographerId) return;
        try {
            await api.put(`/api/admin/bookings/${bookingId}/assign`, null, { params: { photographerId } });
            window.showToast({ title: 'Success', message: 'Photographer Assigned & Booking Approved!', type: 'SUCCESS' });
            fetchBookings();
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: 'Assignment failed', type: 'DANGER' });
        }
    };

    const handleCreateBooking = async (formData, resetForm) => {
        try {
            await api.post('/api/bookings', formData);
            if (resetForm) resetForm();
            setIsBookingModalOpen(false);
            fetchBookings();
            window.showToast({ title: 'Success', message: 'Booking Created Successfully!', type: 'SUCCESS' });
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: error.response?.data?.message || "Failed to create booking", type: 'DANGER' });
        }
    };

    const handleAddPhotographer = async (formData, resetForm) => {
        try {
            await api.post('/api/admin/photographers', formData);
            if (resetForm) resetForm();
            setIsPhotographerModalOpen(false);
            fetchPhotographers();
            window.showToast({ title: 'Success', message: 'Photographer Added', type: 'SUCCESS' });
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: 'Failed to add photographer', type: 'DANGER' });
        }
    };

    const handleOpenStreamModal = (bookingId) => {
        setSelectedBookingId(bookingId);
        setIsLiveStreamModalOpen(true);
    };

    const handleSaveStream = async (bookingId, formData) => {
        try {
            await api.post(`/api/streams/booking/${bookingId}`, formData);
            setIsLiveStreamModalOpen(false);
            window.showToast({ title: 'Success', message: 'Live Stream configured successfully!', type: 'SUCCESS' });
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: "Failed to save stream: " + (error.response?.data?.message || "Unknown error"), type: 'DANGER' });
        }
    };

    const handleUpdateBooking = async (formData) => {
        try {
            await api.put(`/api/admin/bookings/${editingBooking.id}`, formData);
            setEditingBooking(null);
            fetchBookings();
            window.showToast({ title: 'Success', message: 'Booking Updated!', type: 'SUCCESS' });
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: 'Update failed', type: 'DANGER' });
        }
    };

    const handleUpdatePhotographer = async (formData) => {
        try {
            await api.put(`/api/admin/photographers/${editingPhotographer.id}`, formData);
            setEditingPhotographer(null);
            fetchPhotographers();
            window.showToast({ title: 'Success', message: 'Photographer Updated!', type: 'SUCCESS' });
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: 'Update failed', type: 'DANGER' });
        }
    };

    const confirmDelete = (type, id, name) => {
        setDeleteModal({
            isOpen: true,
            type,
            id,
            title: `Delete ${type.charAt(0).toUpperCase() + type.slice(1)}?`,
            message: `Are you sure you want to permanently delete "${name}"? This action cannot be undone.`
        });
    };

    const handleDelete = async () => {
        try {
            const { type, id } = deleteModal;
            await api.delete(`/api/admin/${type}s/${id}`);
            setDeleteModal({ isOpen: false, type: '', id: null, title: '', message: '' });
            if (type === 'booking') fetchBookings();
            else fetchPhotographers();
            window.showToast({ title: 'Success', message: `${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully`, type: 'SUCCESS' });
        } catch (error) {
            console.error(error);
            window.showToast({ title: 'Error', message: 'Delete failed', type: 'DANGER' });
        }
    };

    const terminateStream = async (streamId) => {
        if (window.confirm("Terminate this broadcast session?")) {
            await api.patch(`/api/streams/${streamId}/status`, null, { params: { status: 'ENDED' } });
            fetchActiveStreams();
        }
    };

    return {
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
        fetchActiveStreams
    };
};

export default useAdminDashboard;
