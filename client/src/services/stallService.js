import apiClient from './apiClient.js'

export async function getStalls(params = {}) {
  const { data } = await apiClient.get('/stalls', { params })
  return data
}

export async function getStall(id) {
  const { data } = await apiClient.get(`/stalls/${id}`)
  return data
}

export async function getReviews(id) {
  const { data } = await apiClient.get(`/stalls/${id}/reviews`)
  return data
}

export async function createReview(id, payload) {
  const { data } = await apiClient.post(`/stalls/${id}/reviews`, payload)
  return data
}
