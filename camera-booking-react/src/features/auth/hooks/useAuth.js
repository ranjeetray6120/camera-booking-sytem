import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login, register } from '../../../services/auth';
import { useNavigate } from 'react-router-dom';

export const useLogin = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: login,
        onSuccess: (data) => {
            sessionStorage.setItem('loggedInUser', JSON.stringify(data));
            queryClient.setQueryData(['user'], data);
        },
    });
};

export const useRegister = () => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: register,
        onSuccess: () => {
            navigate('/login');
        },
    });
};

export const useLogout = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return () => {
        sessionStorage.removeItem('loggedInUser');
        sessionStorage.removeItem('X-TENANT');
        queryClient.removeQueries(['user']);
        navigate('/login');
    }
}
