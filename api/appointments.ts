import api from './axios';

export const getAllAppointments = (params: string, token: string) =>
    api.get(`/appointments?${params}`, { headers: { Authorization: `Bearer ${token}` } });

export const getAppointmentById = (id: string, token: string) =>
    api.get(`/appointments/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const createAppointment = (data: any, token: string) =>
    api.post('/appointments', data, { headers: { Authorization: `Bearer ${token}` } });

export const updateAppointment = (id: string, data: any, token: string) =>
    api.put(`/appointments/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });

export const deleteAppointment = (id: string, token: string) =>
    api.delete(`/appointments/${id}`, { headers: { Authorization: `Bearer ${token}` } });
