// lib/api/services.ts
import api from './axios'

export const getAllServices = (token: string) =>
    api.get('/services', {
        headers: { Authorization: `Bearer ${token}` },
    })

export const getServiceById = (id: string, token: string) =>
    api.get(`/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    })

export const deleteService = (id: string, token: string) =>
    api.delete(`/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    })

export const restoreService = (id: string, token: string) =>
    api.put(`/services/restore`, { id }, {
        headers: { Authorization: `Bearer ${token}` },
    })

export const createService = (data: any, token: string) =>
    api.post(`/services`, data, {
        headers: { Authorization: `Bearer ${token}` },
    })

export const updateService = (id: string, data: any, token: string) =>
    api.put(`/services/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
    })
