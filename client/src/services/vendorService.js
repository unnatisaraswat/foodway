import apiClient from './apiClient.js'

export const getMyStalls = () => apiClient.get('/vendor/stalls').then(r => r.data)
export const createStall = payload => apiClient.post('/stalls', payload).then(r => r.data)
export const updateStall = (id, payload) => apiClient.patch(`/stalls/${id}`, payload).then(r => r.data)
export const deleteStall = id => apiClient.delete(`/stalls/${id}`).then(r => r.data)
export const createMenuItem = (stallId, payload) => apiClient.post(`/stalls/${stallId}/menu`, payload).then(r => r.data)
export const updateMenuItem = (itemId, payload) => apiClient.patch(`/menu/${itemId}`, payload).then(r => r.data)
export const deleteMenuItem = itemId => apiClient.delete(`/menu/${itemId}`).then(r => r.data)
export const uploadImage = formData => apiClient.post('/uploads/images', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data)
