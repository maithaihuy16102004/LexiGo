import type { UserFilters } from '../types/user.types'

export const userKeys = {
    all: ['users'] as const,
    lists: () => [...userKeys.all, 'list'] as const,
    list: (f: UserFilters) =>
        [...userKeys.lists(), f] as const,
    details: () => [...userKeys.all, 'detail'] as const,
    detail: (id: string) =>
        [...userKeys.details(), id] as const,
    stats: () => [...userKeys.all, 'stats'] as const,
}
