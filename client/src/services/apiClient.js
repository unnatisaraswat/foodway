import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api',
  withCredentials: true
})

apiClient.interceptors.response.use(
  r => r,
  error => Promise.reject(new Error(error.response?.data?.message ?? 'Unable to connect to FoodWay API'))
)

export default apiClient
