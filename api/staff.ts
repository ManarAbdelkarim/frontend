import api from './axios';

export const getAllStaff = (params: string, token: string) =>
    api.get(`/staff?${params}`, { headers: { Authorization: `Bearer ${token}` } });

export const getAllStaffUnfiltered = (token: string) =>
    api.get('/staff?all=true', { headers: { Authorization: `Bearer ${token}` } });

export const createStaff = (data: any, token: string) =>
    api.post('/staff', data, { headers: { Authorization: `Bearer ${token}` } });

export const deleteStaff = (id: string, token: string) =>
    api.delete(`/staff/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const restoreStaff = (id: string, token: string) =>
    api.put('/staff/restore', { id }, { headers: { Authorization: `Bearer ${token}` } });
