export interface User {
    id: string
    email: string
    role: 'learner' | 'content_admin' | 'support_admin' | 'super_admin'
    created_at: string
    deleted_at: string | null
}

export interface UserFilters {
    limit: number
    offset: number
    search?: string
    role?: string
}

export interface UserListResponse {
    data: User[]
    total: number
}

export type CreateUserDto = {
    email: string
    password: string
    role: 'learner' | 'content_admin' | 'support_admin' | 'super_admin'
}

export type UpdateUserDto = Partial<Omit<CreateUserDto, 'email' | 'password'>>
