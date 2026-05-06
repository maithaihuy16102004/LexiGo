import { Outlet } from '@tanstack/react-router'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { Breadcrumb } from './Breadcrumb'

export function AdminLayout() {
    return (
        <div className="flex bg-background min-h-screen">
            <Sidebar />
            <main className="flex-1 p-8 overflow-x-hidden">
                <Header />
                <Breadcrumb />
                <div className="mt-6">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
