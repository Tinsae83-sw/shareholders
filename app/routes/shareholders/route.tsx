import { json, type LoaderFunction, type ActionFunction } from "@remix-run/node"
import { useLoaderData, useSearchParams } from "@remix-run/react"
import * as React from "react"
import { useFetcher } from "@remix-run/react"
import { DataTable } from "~/components/ui/data-table"
import { prismaColumns } from "~/components/shareholders/prisma-columns"
import { Button } from "~/components/ui/button"
import { Plus, Download, Upload } from "lucide-react"
import type { PrismaShareholder } from "~/components/shareholders/prisma-columns"
import { getAllShareholders, updateShareholder, deleteShareholder, createShareholder } from "~/services/shareholder.service"
import PrismaForm from "./helpers/prisma-form"

interface LoaderData {
  shareholders: PrismaShareholder[]
  total: number
  page: number
  pageSize: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export const loader: LoaderFunction = async ({ request }): Promise<Response> => {
  const url = new URL(request.url)
  const page = parseInt(url.searchParams.get('page') || '1')
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
  const search = url.searchParams.get('search') || ''
  const sortBy = url.searchParams.get('sortBy') || 'name'
  const sortOrder = (url.searchParams.get('sortOrder') || 'asc') as 'asc' | 'desc'

  const all = await getAllShareholders()

  const filtered = search
    ? all.filter((s) => {
        const q = search.toLowerCase()
        return (
          s.name.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.phoneNumber.toLowerCase().includes(q) ||
          s.idNumber.toLowerCase().includes(q)
        )
      })
    : all

  filtered.sort((a, b) => {
    const aVal = (a as any)[sortBy]
    const bVal = (b as any)[sortBy]
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
    }
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal
    }
    return 0
  })

  const total = filtered.length
  const start = (page - 1) * pageSize
  const paginated = filtered.slice(start, start + pageSize)

  return json({
    shareholders: paginated,
    total,
    page,
    pageSize,
    search,
    sortBy,
    sortOrder,
  })
}

export const action: ActionFunction = async ({ request }) => {
  const form = await request.formData()
  const action = (form.get('_action') as string) || ''

  if (action === 'delete') {
    const id = form.get('id') as string
    if (!id) return json({ success: false, error: 'Missing id' }, { status: 400 })
    const result = await deleteShareholder(id)
    return json(result)
  }

  if (action === 'update') {
    const id = form.get('id') as string
    const name = form.get('name') as string
    const email = form.get('email') as string
    const phoneNumber = form.get('phoneNumber') as string
    const idNumber = form.get('idNumber') as string
    const shares = Number(form.get('shares') || 0)

    if (!id) return json({ success: false, error: 'Missing id' }, { status: 400 })

    const result = await updateShareholder(id, { name, email, phoneNumber, idNumber, shares })
    return json(result)
  }

  if (action === 'create') {
    const name = form.get('name') as string
    const email = form.get('email') as string
    const phoneNumber = form.get('phoneNumber') as string
    const idNumber = form.get('idNumber') as string
    const shares = Number(form.get('shares') || 0)

    const result = await createShareholder({ name, email, phoneNumber, idNumber, shares })
    return json(result)
  }

  return json({ success: false, error: 'Unknown action' }, { status: 400 })
}

export default function ShareholdersPage() {
  const { shareholders, total, page, pageSize, search: initialSearch = '', sortBy: initialSortBy = 'name', sortOrder: initialSortOrder = 'asc' } = useLoaderData<LoaderData>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = React.useState(initialSearch);
  const [sortBy, setSortBy] = React.useState(initialSortBy);
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>(initialSortOrder as 'asc' | 'desc');
  const fetcher = useFetcher()
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [editShareholder, setEditShareholder] = React.useState<null | any>(null)

  // Update URL parameters when filters change
  const updateSearchParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    // Reset to first page when filters change
    params.set('page', '1');

    setSearchParams(params);
  };

  // Handle search with debounce
  const handleSearch = (value: string) => {
    setSearchValue(value);
    updateSearchParams({ search: value });
  };

  // Handle sorting
  const handleSort = (column: string) => {
    const newSortOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortBy(column);
    setSortOrder(newSortOrder);
    updateSearchParams({ sortBy: column, sortOrder: newSortOrder });
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    updateSearchParams({ page: newPage.toString() });
  };

  // Handle page size change
  const handlePageSizeChange = (newPageSize: number) => {
    updateSearchParams({ pageSize: newPageSize.toString(), page: '1' });
  };

  const handleEdit = (s: any) => {
    setEditShareholder(s)
    setIsModalOpen(true)
  }

  const handleInsert = () => {
    setEditShareholder(null)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this shareholder?')) return
    
    const formData = new FormData()
    formData.append('_action', 'delete')
    formData.append('id', id)
    
    fetcher.submit(formData, { method: 'post' })
  }

  React.useEffect(() => {
    if (fetcher.data?.success) {
      // Use the fetcher's load method to refresh the data
      fetcher.load(window.location.pathname + window.location.search)
    }
  }, [fetcher.data])

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col space-y-4 p-6 pb-2">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Shareholders</h2>
            <p className="text-muted-foreground">Manage your shareholders and their share allocations</p>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button size="sm" className="whitespace-nowrap">
              <Plus className="mr-2 h-4 w-4" />
              Add Shareholder
            </Button>
          </div>
        </div>

        {/* Actions + helper */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <div className="flex-1" />
          <div className="flex gap-2 items-center">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button size="sm" className="whitespace-nowrap">
              <Plus className="mr-2 h-4 w-4" />
              Add Shareholder
            </Button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="px-6 pb-6">
        <DataTable
          toolbarProps={{ showAlphabetFilter: true, showGenderFilter: true, actions: (
            <div className="flex items-center space-x-2">
              <Button size="sm" onClick={handleInsert} className="whitespace-nowrap">
                <Plus className="mr-2 h-4 w-4" />
                Add
              </Button>
            </div>
          ) }}
          columns={[...prismaColumns, {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => {
              const s = row.original as any
              return (
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(s)}>Edit</Button>
                  <Button 
                    type="button" 
                    variant="destructive" 
                    size="sm" 
                    onClick={() => handleDelete(s.id)}
                    disabled={fetcher.state === 'submitting'}
                  >
                    {fetcher.state === 'submitting' && fetcher.submission?.formData?.get('id') === s.id ? 'Deleting...' : 'Delete'}
                  </Button>
                </div>
              )
            }
          } as any]}
          data={shareholders}
          searchKey="name"
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          searchValue={searchValue}
          onSearchChange={handleSearch}
          className="bg-white rounded-lg border shadow-sm"
        />
      </div>

      <PrismaForm
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open)
          if (!open) setEditShareholder(null)
        }}
        shareholder={editShareholder}
      />
      </div>

      {/* Summary */}
      <div className="px-6 pb-6 pt-2">
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 items-center">
          <div className="flex items-center">
            <span className="text-sm font-medium mr-1">Showing</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">{shareholders.length}</span>
            <span className="ml-2 text-muted-foreground">of</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10 ml-2">{total}</span>
            <span className="ml-2 text-muted-foreground">shareholders</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <span className="mr-2">Page</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">{page}</span>
            <span className="ml-4 mr-2">Page size</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">{pageSize}</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <span className="mr-2">Total shares (page)</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">
              {new Intl.NumberFormat('en-US').format(shareholders.reduce((s, r) => s + (Number((r as any).shares) || 0), 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
          pageSize={pageSize}
          total={total}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          searchValue={searchValue}
          onSearchChange={handleSearch}
          className="bg-white rounded-lg border shadow-sm"
        />
      </div>

      {/* Summary */}
      <div className="px-6 pb-6 pt-2">
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 items-center">
          <div className="flex items-center">
            <span className="text-sm font-medium mr-1">Showing</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">{shareholders.length}</span>
            <span className="ml-2 text-muted-foreground">of</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10 ml-2">{total}</span>
            <span className="ml-2 text-muted-foreground">shareholders</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <span className="mr-2">Page</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">{page}</span>
            <span className="ml-4 mr-2">Page size</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">{pageSize}</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <span className="mr-2">Total shares (page)</span>
            <span className="px-2 py-0.5 rounded-lg bg-muted/10">
              {new Intl.NumberFormat('en-US').format(shareholders.reduce((s, r) => s + (Number((r as any).shares) || 0), 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
