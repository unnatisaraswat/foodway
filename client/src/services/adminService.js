import apiClient from './apiClient.js'

export const getOverview = () => apiClient.get('/admin/overview').then(r => r.data)
export const getAdminStalls = () => apiClient.get('/admin/stalls').then(r => r.data)
export const updateStallStatus = (id, status) => apiClient.patch(`/admin/stalls/${id}/status`, { status }).then(r => r.data)
export const getAdminReviews = () => apiClient.get('/admin/reviews').then(r => r.data)
export const deleteReview = id => apiClient.delete(`/admin/reviews/${id}`).then(r => r.data)
export const getCategories = () => apiClient.get('/categories').then(r => r.data)
export const createCategory = name => apiClient.post('/categories', { name }).then(r => r.data)
export const deleteCategory = id => apiClient.delete(`/categories/${id}`).then(r => r.data)
