import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,   // 5 phút
            gcTime: 1000 * 60 * 30,  // 30 phút
            retry: (failureCount, error: any) => {
                if (error?.status >= 400 && error?.status < 500) return false
                return failureCount < 2
            },
            refetchOnWindowFocus: false,
        },
        mutations: {
            onError: (error) => console.error('[Mutation Error]', error),
        },
    },
})
