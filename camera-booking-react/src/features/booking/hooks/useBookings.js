import { useMutation, useQuery } from '@tanstack/react-query';
import api from '../../../services/api';

export const useCreateBooking = () => {
    return useMutation({
        mutationFn: async (bookingData) => {
            const response = await api.post('/api/bookings', bookingData);
            return response.data;
        },
    });
};

export const useBookings = () => {
    return useQuery({
        queryKey: ['bookings'],
        queryFn: async () => {
            const response = await api.get('/api/bookings');
            return response.data;
        }
    });
};

export const useApprovedBookings = () => {
    return useQuery({
        queryKey: ['bookings', 'approved'],
        queryFn: async () => {
            const response = await api.get('/api/bookings/status/CONFIRMED'); // Also fixed APPROVED to CONFIRMED based on Enum
            return response.data;
        }
    });
};
