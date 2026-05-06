import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import axios from '@shared/lib/axios'
import type { LoginDto } from '../schemas/auth.schema'
import { useAuthStore } from '../store/auth.store'

export function useLogin() {
    const setSession = useAuthStore((s) => s.setSession)

    return useMutation({
        mutationFn: async (dto: LoginDto) => {
            const response = await axios.post('/auth/login', dto)
            return response.data
        },
        onSuccess: (data) => {
            setSession(data.token, data.user.role)
            toast.success('Đăng nhập thành công')
            window.location.href = '/'
        },
        onError: (err: any) => {
            const message = err.response?.data?.message || err.message
            toast.error(message)
        },
    })
}
