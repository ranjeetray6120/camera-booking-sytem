import api from './api';

export const login = async (credentials) => {
    const response = await api.post('/api/users/login', credentials);
    return response.data;
};

export const register = async (userData) => {
    const response = await api.post('/api/users/register', userData);
    return response.data;
};
