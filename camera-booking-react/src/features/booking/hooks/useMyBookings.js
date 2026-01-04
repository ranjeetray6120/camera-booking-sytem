import { useState, useEffect, useCallback } from 'react';
import api from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const useMyBookings = (user) => {
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const fetchBookings = useCallback(() => {
        if (!user?.userId) return;
        setIsLoading(true);
        api.get(`/api/bookings/user/${user.userId}`)
            .then(res => setBookings(res.data))
            .catch(console.error)
            .finally(() => setIsLoading(false));
    }, [user?.userId]);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchBookings();
    }, [user?.userId, navigate, fetchBookings]);

    const handleShareViewerLink = (booking) => {
        const protocol = window.location.protocol;
        const host = window.location.host;
        let url = `${protocol}//${host}/watch/${booking.id}`;
        if (booking.tenantCode) {
            url += `?studio=${booking.tenantCode}`;
        }
        navigator.clipboard.writeText(url);
        alert('Viewer link copied to clipboard!');
    };

    const handleWatchLive = (booking) => {
        const protocol = window.location.protocol;
        const host = window.location.host;
        let url = `${protocol}//${host}/watch/${booking.id}`;
        if (booking.tenantCode) {
            url += `?studio=${booking.tenantCode}`;
        }
        window.location.href = url;
    };

    return {
        bookings,
        isLoading,
        handleShareViewerLink,
        handleWatchLive,
        fetchBookings
    };
};

export default useMyBookings;
