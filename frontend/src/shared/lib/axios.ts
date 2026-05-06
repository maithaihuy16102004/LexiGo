import axios from 'axios'
import { useAuthStore } from '@features/auth/store/auth.store'

const instance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request Interceptor: Thêm JWT Token vào Header
instance.interceptors.request.use(
    (config) => {
        // Lấy token trực tiếp từ store (non-hook access)
        const token = useAuthStore.getState().session
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Response Interceptor: Xử lý lỗi 401 (Hết hạn token)
instance.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            useAuthStore.getState().clear()
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export default instance
