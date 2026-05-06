import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { usersApi } from '../api/users.api'
import { userKeys } from './userKeys'

export function useSoftDeleteUser() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => usersApi.softDelete(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: userKeys.lists() })
            toast.success('Đã xóa tài khoản')
        },
        onError: (err: Error) => toast.error(err.message),
    })
}
