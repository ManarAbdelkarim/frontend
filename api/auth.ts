import api from './axios';

export const login = (email: string, password: string) =>
    api.post('/auth/login', { email, password });

export const setPassword = (userId: string, password: string) =>
    api.put(`/auth/set-password/${userId}`, { password });
