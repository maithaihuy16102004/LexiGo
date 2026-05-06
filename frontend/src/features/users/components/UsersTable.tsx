import { type ColumnDef, type PaginationState } from '@tanstack/react-table'
import { Badge } from '@shared/components/ui/badge'
import { Button } from '@shared/components/ui/button'
import {
    DropdownMenu, DropdownMenuContent,
    DropdownMenuItem, DropdownMenuTrigger,
} from '@shared/components/ui/dropdown-menu'
import { DataTable } from '@shared/components/ui/data-table/DataTable'
import { ConfirmDialog } from '@shared/components/ui/ConfirmDialog'
import { useUsers } from '../hooks/useUsers'
import { useSoftDeleteUser } from '../hooks/useDeleteUser'
import { formatDate } from '@shared/utils/format'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import type { User, UserFilters } from '../types/user.types'

const roleVariant = {
    super_admin: 'destructive',
    content_admin: 'default',
    support_admin: 'secondary',
    learner: 'outline',
} as const

interface UsersTableProps {
    filters: UserFilters
    onFiltersChange: (f: UserFilters) => void
    onEdit: (user: User) => void
}

export function UsersTable({ filters, onFiltersChange, onEdit }: UsersTableProps) {
    const { data, isLoading } = useUsers(filters)
    const softDelete = useSoftDeleteUser()

    const pagination: PaginationState = {
        pageIndex: Math.floor(filters.offset / filters.limit),
        pageSize: filters.limit,
    }

    const columns: ColumnDef<User>[] = [
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            accessorKey: 'role',
            header: 'Vai trò',
            cell: ({ row }) => (
                <Badge variant={roleVariant[row.original.role]}>
                    {row.original.role}
                </Badge>
            ),
        },
        {
            accessorKey: 'created_at',
            header: 'Ngày tạo',
            cell: ({ row }) => formatDate(row.original.created_at),
        },
        {
            id: 'actions',
            cell: ({ row }) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(row.original)}>
                            <Pencil className="mr-2 h-4 w-4" /> Chỉnh sửa
                        </DropdownMenuItem>
                        <ConfirmDialog
                            title="Xóa tài khoản?"
                            description="Tài khoản sẽ bị xóa mềm. Có thể khôi phục sau."
                            onConfirm={() => softDelete.mutate(row.original.id)}
                        >
                            <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onSelect={(e) => e.preventDefault()}
                            >
                                <Trash2 className="mr-2 h-4 w-4" /> Xóa
                            </DropdownMenuItem>
                        </ConfirmDialog>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ]

    return (
        <DataTable
            columns={columns}
            data={data?.data ?? []}
            total={data?.total ?? 0}
            pagination={pagination}
            onPaginationChange={(p) =>
                onFiltersChange({
                    ...filters,
                    offset: p.pageIndex * p.pageSize,
                    limit: p.pageSize,
                })
            }
            isLoading={isLoading}
        />
    )
}
