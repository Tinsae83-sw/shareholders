"use client"

import * as React from "react"
import { type Table } from "@tanstack/react-table"

import { Button } from "~/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal } from "lucide-react"
import { cn } from "~/lib/utils"

interface DataTablePaginationProps<TData> {
  table: Table<TData>
  className?: string
  showRowsPerPage?: boolean
  showPageNumbers?: boolean
  pageSizeOptions?: number[]
}

export function DataTablePagination<TData>({
  table,
  className,
  showRowsPerPage = true,
  showPageNumbers = true,
  pageSizeOptions = [10, 20, 30, 50, 100],
}: DataTablePaginationProps<TData>) {
  const pageCount = table.getPageCount()
  const currentPage = table.getState().pagination.pageIndex + 1
  const pageSize = table.getState().pagination.pageSize
  const totalRows = table.getFilteredRowModel().rows.length
  const selectedRows = table.getFilteredSelectedRowModel().rows.length
  const hasSelection = selectedRows > 0

  // Generate page numbers with ellipsis
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    let endPage = startPage + maxVisiblePages - 1

    if (endPage > pageCount) {
      endPage = pageCount
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    if (startPage > 1) {
      pages.push(1)
      if (startPage > 2) {
        pages.push('...')
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }

    if (endPage < pageCount) {
      if (endPage < pageCount - 1) {
        pages.push('...')
      }
      pages.push(pageCount)
    }

    return pages
  }

  return (
    <div className={cn(
      "flex flex-col-reverse items-center justify-between gap-4 p-4 sm:flex-row sm:gap-0",
      className
    )}>
      {hasSelection ? (
        <div className="text-sm text-muted-foreground">
          {selectedRows} of {totalRows} row{totalRows !== 1 ? 's' : ''} selected.
        </div>
      ) : (
        <div className="text-sm text-muted-foreground">
          {totalRows} {totalRows === 1 ? 'row' : 'rows'} in total
        </div>
      )}
      
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
        {showRowsPerPage && (
          <div className="flex items-center space-x-2">
            <p className="whitespace-nowrap text-sm font-medium">Rows per page</p>
            <Select
              value={`${pageSize}`}
              onValueChange={(value) => {
                table.setPageSize(Number(value))
              }}
            >
              <SelectTrigger className="h-9 w-[80px] rounded-lg border-border/50 bg-background/50 backdrop-blur">
                <SelectValue placeholder={pageSize} />
              </SelectTrigger>
              <SelectContent side="top" className="min-w-[100px]">
                {pageSizeOptions.map((size) => (
                  <SelectItem 
                    key={size} 
                    value={`${size}`}
                    className="text-sm"
                  >
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {showPageNumbers && (
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 p-0"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              aria-label="Go to first page"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 p-0"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              aria-label="Go to previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex items-center space-x-1">
              {getPageNumbers().map((page, i) =>
                page === '...' ? (
                  <Button
                    key={`ellipsis-${i}`}
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 p-0"
                    disabled
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    key={page}
                    variant={page === currentPage ? "outline" : "ghost"}
                    size="icon"
                    className={cn(
                      "h-9 w-9 min-w-9 p-0 text-sm font-medium",
                      page === currentPage && "border-primary/50 bg-primary/5"
                    )}
                    onClick={() => table.setPageIndex(Number(page) - 1)}
                    aria-label={`Page ${page}`}
                    aria-current={page === currentPage ? 'page' : undefined}
                  >
                    {page}
                  </Button>
                )
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 p-0"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              aria-label="Go to next page"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 p-0"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              aria-label="Go to last page"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
