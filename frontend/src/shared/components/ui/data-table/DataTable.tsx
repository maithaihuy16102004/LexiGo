import {
    flexRender, getCoreRowModel, useReactTable,
    type ColumnDef, type PaginationState, type SortingState,
} from '@tanstack/react-table'
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from '@shared/components/ui/table'
import { DataTablePagination } from './DataTablePagination'
import { Skeleton } from '@shared/components/ui/skeleton'
import { cn } from '@shared/lib/utils'

interface DataTableProps<TData> {
    columns: ColumnDef<TData>[]
    data: TData[]
    total: number
    pagination: PaginationState
    onPaginationChange: (p: PaginationState) => void
    sorting?: SortingState
    onSortingChange?: (s: SortingState) => void
    isLoading?: boolean
    className?: string
}

export function DataTable<TData>({
    columns, data, total, pagination, onPaginationChange,
    sorting, onSortingChange, isLoading, className,
}: DataTableProps<TData>) {
    const table = useReactTable({
        data,
        columns,
        pageCount: Math.ceil(total / pagination.pageSize),
        state: { pagination, sorting },
        onPaginationChange: (updater) =>
            onPaginationChange(
                typeof updater === 'function' ? updater(pagination) : updater
            ),
        onSortingChange: (updater) => {
            if (!onSortingChange) return
            onSortingChange(
                typeof updater === 'function' ? updater(sorting ?? []) : updater
            )
        },
        manualPagination: true,
        manualSorting: true,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className={cn('space-y-4', className)}>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((hg) => (
                            <TableRow key={hg.id}>
                                {hg.headers.map((h) => (
                                    <TableHead key={h.id}>
                                        {h.isPlaceholder
                                            ? null
                                            : flexRender(h.column.columnDef.header, h.getContext())}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {isLoading ? (
                            Array.from({ length: 5 }).map((_, i) => (
                                <TableRow key={i}>
                                    {columns.map((_, j) => (
                                        <TableCell key={j}>
                                            <Skeleton className="h-4 w-full" />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : table.getRowModel().rows.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-32 text-center text-muted-foreground"
                                >
                                    Không có dữ liệu
                                </TableCell>
                            </TableRow>
                        ) : (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <DataTablePagination table={table} total={total} />
        </div>
    )
}
