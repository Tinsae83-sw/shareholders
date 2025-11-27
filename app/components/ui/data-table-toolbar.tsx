"use client"

import * as React from "react"
import { X, SlidersHorizontal, FileText, Download } from "lucide-react"
import { type Table } from "@tanstack/react-table"

import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "~/components/ui/select"
import { DataTableSearch } from "./data-table/DataTableSearch"
import { cn } from "~/lib/utils"

interface DataTableToolbarProps<TData> {
  table: Table<TData>
  searchPlaceholder?: string
  searchColumn?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  className?: string
  showViewOptions?: boolean
  showAlphabetFilter?: boolean
  showGenderFilter?: boolean
  alphabetOptions?: string[]
  genderOptions?: string[]
  actions?: React.ReactNode
}

export function DataTableToolbar<TData>({
  table,
  searchPlaceholder = "Search...",
  searchColumn = "name",
  searchValue,
  onSearchChange,
  className,
  showViewOptions = true,
  showAlphabetFilter = false,
  showGenderFilter = false,
  alphabetOptions = [],
  genderOptions = [],
  actions,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0
  const searchColumnObj = table.getColumn(searchColumn)
  const [alphabet, setAlphabet] = React.useState<string>('All')
  const [gender, setGender] = React.useState<string>('All')

  // helper to get raw search text from current column filter
  const getRawSearch = () => {
    const val = String(searchColumnObj?.getFilterValue() ?? '')
    if (!val) return ''
    if (val.includes('|')) return val.split('|')[1] || ''
    if (val.length === 1) return ''
    return val
  }

  const handleSearchChangeLocal = (value: string) => {
    const raw = value || ''
    const alpha = alphabet && alphabet !== 'All' ? alphabet : ''
    const combined = alpha ? (raw ? `${alpha}|${raw}` : alpha) : raw
    searchColumnObj?.setFilterValue(combined)
    if (typeof onSearchChange === 'function') onSearchChange(value)
  }

  const handleAlphabetChange = (value: string) => {
    setAlphabet(value)
    const raw = getRawSearch()
    const combined = value && value !== 'All' ? (raw ? `${value}|${raw}` : value) : raw
    searchColumnObj?.setFilterValue(combined)
  }

  const handleGenderChange = (value: string) => {
    setGender(value)
    table.getColumn('gender')?.setFilterValue(value && value !== 'All' ? value : '')
  }

  const hasAnyFilter = isFiltered || (alphabet && alphabet !== 'All') || (gender && gender !== 'All') || !!getRawSearch()

  const exportCsv = () => {
    try {
      const rows = table.getFilteredRowModel().rows
      if (!rows.length) return

      // Extract headers from visible columns
      const headers = table.getAllColumns().filter(c => c.getIsVisible()).map(c => String(c.columnDef.header || c.id))

      const csv = [headers.join(',')]
      rows.forEach((r) => {
        const values = table.getAllLeafColumns().filter(c => c.getIsVisible()).map((col) => {
          const cell = String(r.getValue(col.id) ?? '')
          return `"${cell.replace(/"/g, '""')}"`
        })
        csv.push(values.join(','))
      })

      const csvContent = csv.join('\n')
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `export-${new Date().toISOString()}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      console.error('Export CSV failed', e)
    }
  }

  const clearFilters = () => {
    table.resetColumnFilters()
    table.resetSorting()
    table.setPageIndex(0)
    setAlphabet('All')
    setGender('All')
    // reset the search column as well
    const v = table.getColumn(searchColumn)
    v?.setFilterValue('')
    if (typeof onSearchChange === 'function') onSearchChange('')
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <DataTableSearch table={table} searchColumn={searchColumn} placeholder={searchPlaceholder} onSearchChange={handleSearchChangeLocal} />

          {showAlphabetFilter && (
            <div className="w-[86px]">
              <Select value={alphabet} onValueChange={handleAlphabetChange}>
                <SelectTrigger className="h-9 w-full rounded-lg border-border/50 bg-background/50 backdrop-blur">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent side="top">
                  <SelectItem value="All">All</SelectItem>
                  {alphabetOptions.length ? (
                    alphabetOptions.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)
                  ) : (
                    // default A-Z
                    Array.from({ length: 26 }).map((_, i) => (
                      <SelectItem key={i} value={String.fromCharCode(65 + i)}>{String.fromCharCode(65 + i)}</SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
          )}

          {showGenderFilter && (
            <div className="w-[140px]">
              <Select value={gender} onValueChange={handleGenderChange}>
                <SelectTrigger className="h-9 w-full rounded-lg border-border/50 bg-background/50 backdrop-blur">
                  <SelectValue placeholder="Gender" />
                </SelectTrigger>
                <SelectContent side="top">
                  <SelectItem value="All">All</SelectItem>
                  {genderOptions.length ? (
                    genderOptions.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)
                  ) : (
                    ["Male", "Female", "Other"].map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)
                  )}
                </SelectContent>
              </Select>
            </div>
          )}
          
          <div className="flex items-center space-x-1">
            <Button
              variant="outline"
              size="sm"
              className="h-10 rounded-lg border-dashed border-border/50 hover:border-solid hover:bg-background/80"
              onClick={() => {}}
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
            </Button>
            <div className="hidden sm:flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={exportCsv} title="Export CSV">
                <FileText className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Export</span>
              </Button>

              {hasAnyFilter && (
                <Button variant="outline" size="sm" onClick={clearFilters} title="Clear filters">
                  <X className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Clear</span>
                </Button>
              )}
            </div>
            
            {actions && (
              <div className="hidden sm:flex items-center space-x-1">
                {actions}
              </div>
            )}
          </div>
        </div>
        
        {showViewOptions && (
          <div className="flex items-center space-x-2">
            {actions && (
              <div className="flex sm:hidden items-center space-x-1">
                {actions}
              </div>
            )}
            {/* DataTableViewOptions component not present in this repo; show a small placeholder */}
            <div className="hidden sm:block text-sm text-muted-foreground">View</div>
          </div>
        )}
      </div>
    </div>
  )
}
