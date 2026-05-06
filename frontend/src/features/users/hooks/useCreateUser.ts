import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { usersApi } from '../api/users.api'
import { userKeys } from './userKeys'
import type { CreateUserDto } from '../types/user.types'

export function useCreateUser() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (dto: CreateUserDto) => usersApi.create(dto),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: userKeys.lists() })
            toast.success('Tạo tài khoản thành công')
        },
        onError: (err: Error) => toast.error(err.message),
    })
}
