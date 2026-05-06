import {
    createRouter,
    createRoute,
    createRootRoute,
    redirect,
    Outlet,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { AdminLayout } from '@shared/components/layout/AdminLayout'
import { LoginPage } from '@features/auth/pages/LoginPage'
import { DashboardPage } from '@features/dashboard/pages/DashboardPage'
import { UsersPage } from '@features/users/pages/UsersPage'
import type { AuthStore } from '@features/auth/store/auth.store'

// Type augmentation cho Router Context
declare module '@tanstack/react-router' {
    interface RouterContext {
        auth: AuthStore
    }
}

const rootRoute = createRootRoute({
    component: () => (
        <>
            <Outlet />
            <TanStackRouterDevtools />
        </>
    ),
})

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/login',
    component: LoginPage,
})

// Guard: layout bao bọc với Auth check
const layoutRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: 'layout', // Pathless route cho Layout
    component: AdminLayout,
    beforeLoad: (ctx) => {
        const context = ctx.context as unknown as { auth: AuthStore }
        if (!context.auth.session) {
            throw redirect({ to: '/login' })
        }
    },
})

const dashboardRoute = createRoute({
    getParentRoute: () => layoutRoute,
    path: '/',
    component: DashboardPage,
})

const usersRoute = createRoute({
    getParentRoute: () => layoutRoute,
    path: '/users',
    component: UsersPage,
})

// Role guard — chỉ content_admin và super_admin
const contentRoute = createRoute({
    getParentRoute: () => layoutRoute,
    path: '/content',
    beforeLoad: (ctx) => {
        const context = ctx.context as unknown as { auth: AuthStore }
        const role = context.auth.role
        if (!['super_admin', 'content_admin'].includes(role ?? '')) {
            throw redirect({ to: '/' })
        }
    },
})

const routeTree = rootRoute.addChildren([
    loginRoute,
    layoutRoute.addChildren([
        dashboardRoute,
        usersRoute,
        contentRoute,
    ]),
])

export const router = createRouter({
    routeTree,
    context: {
        auth: undefined as unknown as AuthStore,
    },
})

// Register router type
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}
