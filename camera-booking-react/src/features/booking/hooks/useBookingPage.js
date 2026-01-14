import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCreateBooking } from './useBookings';

const useBookingPage = () => {
    const [eventType, setEventType] = useState('WEDDING');
    const [bookingDate, setBookingDate] = useState('');
    const [eventAddress, setEventAddress] = useState('');
    const [customerMobile, setCustomerMobile] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [user, setUser] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();
    const studio = location.state?.studio;

    const bookingMutation = useCreateBooking();

    useEffect(() => {
        try {
            // Enforce Studio Selection
            if (!studio) {
                navigate('/explore');
                return;
            }

            const userData = JSON.parse(sessionStorage.getItem('loggedInUser'));
            if (userData) {
                setUser(userData);
                setCustomerMobile(userData.mobileNumber || '');
            } else {
                navigate('/login?redirect=/booking');
            }
        } catch (e) {
            console.error("Failed to parse user", e);
        }
    }, [navigate, studio]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!eventType || !bookingDate || !eventAddress.trim()) {
            setErrorMessage('All fields are required!');
            return;
        }

        const bookingData = {
            customerId: user?.id,
            customerName: user?.name,
            customerEmail: user?.email,
            customerMobile: customerMobile,
            eventType,
            bookingDate,
            eventAddress,
            status: "PENDING",
            companyCode: studio?.companyCode // Pass company code in payload
        };

        bookingMutation.mutate(bookingData, {
            onSuccess: () => {
                setSuccessMessage('Booking request sent successfully! Check your email for confirmation.');
                setTimeout(() => {
                    navigate('/my-bookings');
                }, 3000);
            },
            onError: (error) => {
                setErrorMessage(error.message || 'Booking failed. Please try again.');
            }
        });
    };

    return {
        eventType, setEventType,
        bookingDate, setBookingDate,
        eventAddress, setEventAddress,
        customerMobile, setCustomerMobile,
        errorMessage, successMessage,
        studio,
        handleSubmit,
        isLoading: bookingMutation.isPending
    };
};

export default useBookingPage;
