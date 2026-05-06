import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { usersApi } from '../api/users.api'
import { userKeys } from './userKeys'
import type { UserFilters } from '../types/user.types'

export function useUsers(filters: UserFilters) {
    return useQuery({
        queryKey: userKeys.list(filters),
        queryFn: () => usersApi.getList(filters),
        placeholderData: keepPreviousData,
    })
}

export function useUser(id: string) {
    return useQuery({
        queryKey: userKeys.detail(id),
        queryFn: () => usersApi.getById(id),
        enabled: !!id,
    })
}
