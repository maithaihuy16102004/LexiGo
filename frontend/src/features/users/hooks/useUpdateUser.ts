import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { usersApi } from '../api/users.api'
import { userKeys } from './userKeys'
import type { UpdateUserDto } from '../types/user.types'

export function useUpdateUser() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, dto }: { id: string; dto: UpdateUserDto }) =>
            usersApi.update(id, dto),
        onSuccess: (_, { id }) => {
            qc.invalidateQueries({ queryKey: userKeys.detail(id) })
            qc.invalidateQueries({ queryKey: userKeys.lists() })
            toast.success('Cập nhật thành công')
        },
        onError: (err: Error) => toast.error(err.message),
    })
}
