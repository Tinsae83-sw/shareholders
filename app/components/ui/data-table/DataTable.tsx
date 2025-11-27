"use client"

import * as React from "react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  type Table as TableType,
  type PaginationState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table"
import { DataTablePagination } from "../data-table-pagination"
import { DataTableToolbar } from "../data-table-toolbar"
import { cn } from "~/lib/utils"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  searchKey: string
  page?: number
  pageSize?: number
  total?: number
  onPageChange?: (page: number) => void
  onPageSizeChange?: (size: number) => void
  searchValue?: string
  onSearchChange?: (value: string) => void
  className?: string
  showPagination?: boolean
  showToolbar?: boolean
  tableProps?: React.HTMLAttributes<HTMLTableElement>
  headerProps?: React.HTMLAttributes<HTMLTableSectionElement>
  bodyProps?: React.HTMLAttributes<HTMLTableSectionElement>
  paginationProps?: Omit<React.ComponentProps<typeof DataTablePagination>, 'table'>
  toolbarProps?: Omit<React.ComponentProps<typeof DataTableToolbar>, 'table' | 'searchColumn'>
}

export const DataTable = React.forwardRef(<TData, TValue>(
  {
    columns,
    data,
    searchKey,
    className,
    showPagination = true,
    showToolbar = true,
    page: initialPage = 1,
    pageSize: initialPageSize = 10,
    total: totalItems = data.length,
    onPageChange,
    onPageSizeChange,
    searchValue,
    onSearchChange,
    tableProps = {},
    headerProps = {},
    bodyProps = {},
    paginationProps = {},
    toolbarProps = {},
  }: DataTableProps<TData, TValue>,
  ref: React.ForwardedRef<TableType<TData>>
) => {
  const [page, setPage] = React.useState(initialPage)
  const [pageSize, setPageSize] = React.useState(initialPageSize)
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [internalPage, setInternalPage] = React.useState(page || 1)
  const [internalPageSize, setInternalPageSize] = React.useState(pageSize || 10)

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination: {
        pageIndex: (page || internalPage) - 1,
        pageSize: pageSize || internalPageSize,
      },
    },
    pageCount: Math.ceil((totalItems || data.length) / (pageSize || internalPageSize)),
    manualPagination: true,
    onPaginationChange: (updater) => {
      const newPagination = 
        typeof updater === 'function' 
          ? updater({ pageIndex: (page || internalPage) - 1, pageSize: pageSize || internalPageSize })
          : updater
      
      if (onPageChange) {
        onPageChange(newPagination.pageIndex + 1)
      } else {
        setInternalPage(newPagination.pageIndex + 1)
      }
      
      if (onPageSizeChange) {
        onPageSizeChange(newPagination.pageSize)
      } else {
        setInternalPageSize(newPagination.pageSize)
      }
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  // Apply search filter
  React.useEffect(() => {
    if (searchKey && searchValue !== undefined) {
      table.getColumn(searchKey)?.setFilterValue(searchValue || '')
    }
  }, [searchKey, searchValue, table])

  React.useImperativeHandle(ref, () => ({
    ...table,
  }))

  return (
    <div className={cn("flex flex-col space-y-4", className)}>
      {showToolbar !== false && (
        <DataTableToolbar 
          table={table}
          searchColumn={searchKey}
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          {...toolbarProps}
        />
      )}
      
      <div className="rounded-lg border bg-background shadow-sm overflow-hidden">
        <div className="relative w-full overflow-auto">
          <Table {...tableProps}>
            <TableHeader {...headerProps}>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody {...bodyProps}>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? "selected" : undefined}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center text-muted-foreground"
                  >
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="text-sm font-medium text-muted-foreground">No results</div>
                      <div className="text-xs text-muted-foreground/80">Try adjusting your search and filters.</div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      
      {showPagination !== false && (
        <div className="px-2">
          <DataTablePagination 
            table={table}
            pageSizeOptions={[10, 20, 30, 50, 100]}
            {...paginationProps}
          />
        </div>
      )}
    </div>
  )
})

DataTable.displayName = "DataTable"
