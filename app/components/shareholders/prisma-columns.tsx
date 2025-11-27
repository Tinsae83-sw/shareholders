import { type ColumnDef } from "@tanstack/react-table"
import { Button } from "~/components/ui/button"
import { ArrowUpDown } from "lucide-react"

export type PrismaShareholder = {
  id: string
  name: string
  email: string
  phoneNumber: string
  idNumber: string
  shares: number
  createdAt: string
  updatedAt: string
}

export const prismaColumns: ColumnDef<PrismaShareholder>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => (
      row.original.email ? <a className="text-primary underline" href={`mailto:${row.original.email}`}>{row.original.email}</a> : '—'
    )
  },
  {
    accessorKey: 'phoneNumber',
    header: 'Phone',
  },
  {
    accessorKey: 'idNumber',
    header: 'ID Number',
  },
  {
    accessorKey: 'shares',
    header: ({ column }) => (
      <div className="text-right">
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="px-0 hover:bg-transparent">
          Shares
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right">{(row.original.shares ?? 0).toLocaleString()}</div>
    )
  },
  // Audit fields intentionally not shown in the table
]
