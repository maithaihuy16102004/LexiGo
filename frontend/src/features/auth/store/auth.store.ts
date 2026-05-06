import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Role = 'super_admin' | 'content_admin' | 'support_admin' | null

export interface AuthStore {
    session: string | null
    role: Role
    setSession: (session: string | null, role: Role) => void
    clear: () => void
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            session: null,
            role: null,
            setSession: (session, role) => set({ session, role }),
            clear: () => set({ session: null, role: null }),
        }),
        { name: 'lexigo-admin-auth' }
    )
)
