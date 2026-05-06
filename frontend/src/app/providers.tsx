import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@shared/lib/queryClient'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'
import { useAuthStore } from '@features/auth/store/auth.store'

export function Providers() {
    const auth = useAuthStore()
    
    return (
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} context={{ auth }} />
        </QueryClientProvider>
    )
}
