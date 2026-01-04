import { useState, useEffect, useCallback } from 'react';
import api from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const usePhotographerDashboard = (user) => {
    const navigate = useNavigate();

    // Role Guard
    useEffect(() => {
        if (!user || user.role !== 'PHOTOGRAPHER') {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, bookings, live, profile
    const [bookings, setBookings] = useState([]);
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchBookings = useCallback(() => {
        setIsLoading(true);
        api.get('/api/photographer/bookings')
            .then(res => setBookings(res.data))
            .catch(console.error)
            .finally(() => setIsLoading(false));
    }, []);

    // Fetch Data
    useEffect(() => {
        if (activeTab === 'dashboard') {
            api.get('/api/photographer/activities').then(res => setActivities(res.data)).catch(console.error);
        } else if (activeTab === 'bookings') {
            fetchBookings();
        }
    }, [activeTab, fetchBookings]);

    const handleStartStream = (bookingId) => {
        navigate(`/broadcast/${bookingId}`);
    };

    return {
        activeTab,
        setActiveTab,
        bookings,
        activities,
        isLoading,
        handleStartStream,
        fetchBookings
    };
};

export default usePhotographerDashboard;
