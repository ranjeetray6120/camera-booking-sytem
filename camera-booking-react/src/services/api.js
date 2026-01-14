import axios from 'axios';

// Dynamically determine the backend URL based on the current hostname
// This allows the app to work on localhost, 192.168.x.x, etc.
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Attach Token and Tenant
api.interceptors.request.use(
    (config) => {
        // 1. Auth Token
        let token = null;

        // Check sessionStorage first (current session)
        const loggedInUserStr = sessionStorage.getItem('loggedInUser');
        if (loggedInUserStr) {
            try {
                const user = JSON.parse(loggedInUserStr);
                if (user && user.token) {
                    token = user.token;
                }
            } catch (e) {
                console.error("Error parsing loggedInUser from sessionStorage", e);
                sessionStorage.removeItem('loggedInUser'); // Clear corrupted data
            }
        }

        // Fallback to localStorage (remember me) if no session token
        if (!token) {
            token = localStorage.getItem('token');
        }

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }



        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Optional: Handle 401 Unauthorized globally
            if (error.response.status === 401) {
                console.error("Unauthorized: Invalid or expired token");
                // events could be emitted here to trigger a logout UI
            }
        }
        return Promise.reject(error);
    }
);

export default api;
