import { type ColumnDef } from "@tanstack/react-table"
import type { Shareholder } from "~/routes/sample/helpers/services.server"
import { Button } from "~/components/ui/button"
import { ArrowUpDown } from "lucide-react"
import { format } from "date-fns"

export const columns: ColumnDef<Shareholder>[] = [
  {
    accessorKey: "shareholder_id",
    header: "ID",
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">{row.original.shareholder_id}</span>
    ),
  },
  {
    accessorKey: "name_english",
    header: "Name (English)",
    // filterFn supports two modes: single-letter "A" means startsWith,
    // ordinary strings mean contains. We also support combined values
    // like "A|smith" which means startsWith 'A' and contains 'smith'.
    filterFn: (row: any, columnId: string, filterValue: any) => {
      const cell = String(row.getValue(columnId) ?? '')?.toLowerCase();
      if (!filterValue || filterValue === '') return true;
      if (typeof filterValue === 'string') {
        // combined alpha|text
        const parts = filterValue.split('|');
        if (parts.length === 2) {
          const alpha = parts[0]?.toLowerCase() || '';
          const text = parts[1]?.toLowerCase() || '';
          if (alpha && !cell.startsWith(alpha)) return false;
          if (text && !cell.includes(text)) return false;
          return true;
        }
        if (filterValue.length === 1) {
          return cell.startsWith(filterValue.toLowerCase());
        }
        return cell.includes(filterValue.toLowerCase());
      }
      return true;
    },
  },
  {
    accessorKey: "name_amharic",
    header: "Name (Amharic)",
  },
  {
    accessorKey: "national_id_num",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="px-0 hover:bg-transparent"
      >
        ID Number
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "tin_num",
    header: "TIN",
  },
  {
    accessorKey: "city",
    header: "City",
  },
  {
    accessorKey: "sub_city",
    header: "Sub-city",
  },
  {
    accessorKey: "wereda",
    header: "Woreda",
  },
  {
    accessorKey: "house_num",
    header: "House-No.",
  },
  {
    accessorKey: "dividend_bank_name",
    header: "Bank",
  },
  {
    accessorKey: "dividend_bank_account",
    header: "Account Number",
  },
  {
    accessorKey: "subscribed_share",
    header: ({ column }) => (
      <div className="text-right">
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="px-0 hover:bg-transparent"
        >
          Shares
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    ),
    cell: ({ row }) => {
      const shares = row.original.subscribed_share || 0
      return (
        <div className="text-right">
          {shares.toLocaleString()}
        </div>
      )
    },
  },
  {
    accessorKey: "gender",
    header: "Gender",
    filterFn: (row: any, columnId: string, filterValue: any) => {
      if (!filterValue || filterValue === '' || filterValue === 'All') return true;
      const v = String(row.getValue(columnId) ?? '').toLowerCase();
      return v === String(filterValue).toLowerCase();
    },
  },
  {
    accessorKey: "nationality",
    header: "Nationality",
  },
  {
    accessorKey: "birth_date_amharic",
    header: "Birth (Amharic)",
  },
  {
    accessorKey: "birth_date_english",
    header: "Birth (English)",
    cell: ({ row }) => {
      const v = row.original.birth_date_english
      if (!v) return null
      try {
        const d = typeof v === 'string' ? new Date(v) : v
        return <span>{format(d, 'yyyy-MM-dd')}</span>
      } catch (e) {
        return <span>{String(v)}</span>
      }
    }
  },
  {
    accessorKey: "residency_status",
    header: "Residency",
  },
  {
    accessorKey: "phone_primary",
    header: "Phone (Primary)",
  },
  {
    accessorKey: "phone_secondary",
    header: "Phone (Secondary)",
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <a href={`mailto:${row.original.email}`} className="text-primary underline">{row.original.email || '—'}</a>
    )
  },
  {
    accessorKey: "receipt_num",
    header: "Receipt #",
  },
  {
    accessorKey: "certificate_num",
    header: "Certificate #",
  },
  {
    accessorKey: "is_certificate_taken",
    header: "Cert. Taken",
    cell: ({ row }) => (row.original.is_certificate_taken ? 'Yes' : 'No')
  },
  {
    accessorKey: "medina_comment",
    header: "Medina Comment",
  },
  {
    accessorKey: "general_comment",
    header: "General Comment",
  },
  // Audit fields intentionally removed from the table view
]
