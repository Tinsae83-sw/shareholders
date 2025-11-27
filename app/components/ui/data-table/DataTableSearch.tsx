"use client"

import * as React from "react"
import { type Table } from "@tanstack/react-table"
import { Input } from "../input"

interface DataTableSearchProps<TData> {
  table: Table<TData>
  searchColumn?: string
  placeholder?: string
  onSearchChange?: (value: string) => void
}

export function DataTableSearch<TData>({ table, searchColumn = 'name', placeholder = 'Search...', onSearchChange }: DataTableSearchProps<TData>) {
  const column = table.getColumn(searchColumn)
  const value = (column?.getFilterValue() ?? '') as string

  return (
    <div className="relative flex-1 sm:max-w-sm">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </div>
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(event) => {
          const v = event.target.value
          column?.setFilterValue(v)
          if (typeof onSearchChange === 'function') onSearchChange(v)
        }}
        className="h-10 w-full rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
        style={{ paddingLeft: 36 }}
      />

      {table.getState().columnFilters.length > 0 && (
        <button
          onClick={() => table.resetColumnFilters()}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
          aria-label="Reset filters"
        >
          Reset
        </button>
      )}
    </div>
  )
}

export default DataTableSearch
