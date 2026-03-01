import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090/api'

console.log('🔧 API_URL configured:', API_URL)

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  transformRequest: [
    (data) => {
      // Удаляем undefined значения перед отправкой
      if (data && typeof data === 'object') {
        const cleaned = JSON.parse(JSON.stringify(data, (_key, value) => {
          return value === undefined ? null : value
        }))
        console.log('📡 Axios sending JSON:', JSON.stringify(cleaned, null, 2))
        return JSON.stringify(cleaned)
      }
      return data
    },
  ],
})

// Interceptor для добавления токена
api.interceptors.request.use(
  (config) => {
    // Пытаемся получить токен из localStorage (для совместимости)
    let token = localStorage.getItem('access_token')
    if (!token) {
      // Пытаемся получить из zustand store
      try {
        const authStorage = localStorage.getItem('auth-storage')
        if (authStorage) {
          const parsed = JSON.parse(authStorage)
          token = parsed?.state?.accessToken
        }
      } catch (e) {
        // Игнорируем ошибки
      }
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
