import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useDashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        try {
            const userData = JSON.parse(sessionStorage.getItem('loggedInUser'));
            if (userData) {
                setUser(userData);

                // Redirect based on role
                if (userData.role === 'ADMIN') {
                    navigate('/admin');
                } else if (userData.role === 'PHOTOGRAPHER') {
                    navigate('/photographer');
                }

                // Show welcome toast if just logged in
                if (!sessionStorage.getItem('notified_login')) {
                    setTimeout(() => {
                        if (window.showToast) {
                            window.showToast({
                                title: `Welcome back, ${userData.name}!`,
                                message: 'You have successfully signed into your premium portal.',
                                type: 'SUCCESS'
                            });
                            sessionStorage.setItem('notified_login', 'true');
                        }
                    }, 1000);
                }
            }
        } catch (e) {
            console.error("Failed to parse user data", e);
        }
    }, [navigate]);

    return { user };
};

export default useDashboard;
