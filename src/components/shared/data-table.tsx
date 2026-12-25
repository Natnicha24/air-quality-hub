import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDownIcon, ChevronUpDownIcon, ChevronUpIcon } from "@/icons"
import { useMemo, useState, type ReactNode } from "react"

export interface IDataTableColumn<T> {
    header: ReactNode
    render: (row: T) => ReactNode
    className?: string
    /** accessor used for sorting — omit to make the column non-sortable */
    sortKey?: (row: T) => string | number | null
}

interface IDataTableProps<T> {
    columns: IDataTableColumn<T>[]
    rows: T[]
    rowKey: (row: T) => string | number
    pageSize?: number
    loading?: boolean
    emptyText?: string
    /** when false, hides the pagination footer and renders all rows */
    showPagination?: boolean
}

const getPageNumbers = (page: number, total: number): (number | "…")[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
    if (page <= 4) return [1, 2, 3, 4, 5, "…", total]
    if (page >= total - 3) return [1, "…", total - 4, total - 3, total - 2, total - 1, total]
    return [1, "…", page - 1, page, page + 1, "…", total]
}

export default function DataTable<T>({
    columns,
    rows,
    rowKey,
    pageSize = 10,
    loading = false,
    emptyText = "No data",
    showPagination = true,
}: IDataTableProps<T>) {
    const [page, setPage] = useState(1)
    // one sorted column at a time: asc -> desc -> none
    const [sort, setSort] = useState<{ col: number; dir: "asc" | "desc" } | null>(null)

    const toggleSort = (col: number) =>
        setSort((prev) => {
            if (prev?.col !== col) return { col, dir: "asc" }
            if (prev.dir === "asc") return { col, dir: "desc" }
            return null
        })

    const sortedRows = useMemo(() => {
        const col = sort ? columns[sort.col] : undefined
        if (!sort || !col?.sortKey) return rows
        const key = col.sortKey
        const dir = sort.dir === "asc" ? 1 : -1
        return [...rows].sort((a, b) => {
            const va = key(a)
            const vb = key(b)
            if (va === vb) return 0
            if (va === null || va === undefined) return 1 // nulls always last
            if (vb === null || vb === undefined) return -1
            return va < vb ? -dir : dir
        })
    }, [rows, columns, sort])

    const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize))
    const currentPage = Math.min(page, totalPages)
    const from = sortedRows.length === 0 ? 0 : (currentPage - 1) * pageSize + 1
    const to = Math.min(currentPage * pageSize, sortedRows.length)
    const pageRows = showPagination
        ? sortedRows.slice((currentPage - 1) * pageSize, to)
        : sortedRows

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {columns.map((col, i) => (
                        <TableCell key={i} isHeader className={col.className}>
                            {col.sortKey ? (
                                <button
                                    type="button"
                                    onClick={() => toggleSort(i)}
                                    aria-label={`Sort by column ${i + 1}`}
                                    className="inline-flex items-center gap-1.5"
                                >
                                    {col.header}
                                    {sort?.col === i ? (
                                        sort.dir === "asc" ? (
                                            <ChevronUpIcon className="size-4 text-gray-700 dark:text-white/90" />
                                        ) : (
                                            <ChevronDownIcon className="size-4 text-gray-700 dark:text-white/90" />
                                        )
                                    ) : (
                                        <ChevronUpDownIcon className="size-4 text-gray-400" />
                                    )}
                                </button>
                            ) : (
                                col.header
                            )}
                        </TableCell>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {pageRows.length === 0 ? (
                    <TableRow>
                        <TableCell
                            colSpan={columns.length}
                            className="text-center text-sm text-gray-500 dark:text-gray-400"
                        >
                            {loading ? "Loading…" : emptyText}
                        </TableCell>
                    </TableRow>
                ) : (
                    pageRows.map((row) => (
                        <TableRow key={rowKey(row)}>
                            {columns.map((col, i) => (
                                <TableCell
                                    key={i}
                                    className={`text-sm text-gray-500 dark:text-gray-400 ${col.className ?? ""}`}
                                >
                                    {col.render(row)}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))
                )}

                {/* Pagination footer */}
                {showPagination && (
                <TableRow>
                    <TableCell colSpan={columns.length} className="border-b-0! px-5 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Showing {from}–{to} of {rows.length}
                            </p>
                            <Pagination className="mx-0 w-auto justify-end">
                                <PaginationContent>
                                    <PaginationItem>
                                        <PaginationPrevious
                                            disabled={currentPage === 1}
                                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                                        />
                                    </PaginationItem>

                                    {getPageNumbers(currentPage, totalPages).map((p, i) =>
                                        p === "…" ? (
                                            <PaginationItem key={`ellipsis-${i}`}>
                                                <PaginationEllipsis />
                                            </PaginationItem>
                                        ) : (
                                            <PaginationItem key={p}>
                                                <PaginationLink
                                                    isActive={p === currentPage}
                                                    onClick={() => setPage(p)}
                                                >
                                                    {p}
                                                </PaginationLink>
                                            </PaginationItem>
                                        ),
                                    )}

                                    <PaginationItem>
                                        <PaginationNext
                                            disabled={currentPage === totalPages}
                                            onClick={() =>
                                                setPage((p) => Math.min(totalPages, p + 1))
                                            }
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    </TableCell>
                </TableRow>
                )}
            </TableBody>
        </Table>
    )
}