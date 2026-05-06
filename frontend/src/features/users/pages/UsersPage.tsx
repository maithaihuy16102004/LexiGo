import { useState } from 'react'
import { UsersTable } from '../components/UsersTable'
import { UserSheet } from '../components/UserSheet'
import { Button } from '@shared/components/ui/button'
import { Plus } from 'lucide-react'
import type { User, UserFilters } from '../types/user.types'

export function UsersPage() {
    const [filters, setFilters] = useState<UserFilters>({
        limit: 10,
        offset: 0,
    })
    const [editingUser, setEditingUser] = useState<User | null>(null)

    return (
        <div>
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Quản lý người dùng</h1>
                    <p className="text-sm text-muted-foreground mt-1">Quản lý tài khoản và phân quyền</p>
                </div>
                <Button onClick={() => setEditingUser({} as User)}>
                    <Plus size={18} className="mr-2" />
                    Thêm người dùng
                </Button>
            </div>

            <UsersTable
                filters={filters}
                onFiltersChange={setFilters}
                onEdit={setEditingUser}
            />

            <UserSheet
                user={editingUser}
                onClose={() => setEditingUser(null)}
            />
        </div>
    )
}
