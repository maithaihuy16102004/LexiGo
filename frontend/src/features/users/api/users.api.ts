import apiClient from '@shared/lib/axios'
import type {
    User,
    UserListResponse,
    UserFilters,
    CreateUserDto,
    UpdateUserDto,
} from '../types/user.types'

export const usersApi = {
    getList: async (filters: UserFilters): Promise<UserListResponse> => {
        const { data } = await apiClient.get<UserListResponse>('/users', {
            params: {
                page: (filters.offset / filters.limit) + 1,
                pageSize: filters.limit,
                search: filters.search,
                role: filters.role
            }
        })
        return data
    },

    getById: async (id: string): Promise<User> => {
        const { data } = await apiClient.get<User>(`/users/${id}`)
        return data
    },

    create: async (dto: CreateUserDto): Promise<User> => {
        const { data } = await apiClient.post<User>('/users', dto)
        return data
    },

    update: async (id: string, dto: UpdateUserDto): Promise<User> => {
        const { data } = await apiClient.put<User>(`/users/${id}`, dto)
        return data
    },

    softDelete: async (id: string): Promise<void> => {
        await apiClient.delete(`/users/${id}`)
    },
}
