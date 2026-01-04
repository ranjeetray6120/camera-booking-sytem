import axios from 'axios';

// Dynamically determine the backend URL based on the current hostname
// This allows the app to work on localhost, 192.168.x.x, etc.
const API_BASE_URL = `http://${window.location.hostname}:8080`;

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
        // Check localStorage first (preferred), then fall back to parsing sessionStorage user object
        let token = localStorage.getItem('token');

        if (!token) {
            const loggedInUserStr = sessionStorage.getItem('loggedInUser');
            if (loggedInUserStr) {
                try {
                    const user = JSON.parse(loggedInUserStr);
                    if (user && user.token) {
                        token = user.token;
                    }
                } catch (e) {
                    console.error("Error parsing loggedInUser from sessionStorage", e);
                }
            }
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
