import axios from 'axios'

// Update this if your backend runs on a different port
const api = axios.create({
  baseURL: 'http://localhost:5000/api'
})

// Attach the admin JWT (if we have one) to every outgoing request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// If the token has expired or is invalid, the backend returns 401 — clear it
// so the UI drops back to a logged-out state instead of silently failing.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken')
      localStorage.removeItem('adminUsername')
    }
    return Promise.reject(error)
  }
)

export default api
