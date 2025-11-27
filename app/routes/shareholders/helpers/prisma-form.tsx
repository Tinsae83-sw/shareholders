"use client"

import * as React from 'react'
import { useFetcher } from 'react-router'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "~/components/ui/dialog"
import { InputField } from './component-input'
import { Button } from '~/components/ui/button'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  shareholder: {
    id?: string
    name?: string
    email?: string
    phoneNumber?: string
    idNumber?: string
    shares?: number
  } | null
}

export default function PrismaForm({ open, onOpenChange, shareholder }: Props) {
  const fetcher = useFetcher()
  const isSubmitting = fetcher.state === 'submitting'
  const isEdit = !!shareholder?.id

  React.useEffect(() => {
    if (fetcher.data?.success) {
      onOpenChange(false)
      // refresh to get latest data
      window.location.reload()
    }
  }, [fetcher.data, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit shareholder' : 'Add shareholder'}</DialogTitle>
          <DialogDescription>{isEdit ? 'Update the record.' : 'Create a new shareholder'}</DialogDescription>
        </DialogHeader>

        <fetcher.Form method="post" className="space-y-4">
          {isEdit ? <input type="hidden" name="id" value={shareholder?.id} /> : null}
          <input type="hidden" name="_action" value={isEdit ? 'update' : 'create'} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input name="name" defaultValue={shareholder?.name || ''} className="w-full rounded-md border px-2 py-1" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input name="email" defaultValue={shareholder?.email || ''} className="w-full rounded-md border px-2 py-1" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input name="phoneNumber" defaultValue={shareholder?.phoneNumber || ''} className="w-full rounded-md border px-2 py-1" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">ID Number</label>
              <input name="idNumber" defaultValue={shareholder?.idNumber || ''} className="w-full rounded-md border px-2 py-1" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Shares</label>
              <input type="number" step="0.01" name="shares" defaultValue={String(shareholder?.shares ?? '')} className="w-full rounded-md border px-2 py-1" />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>Cancel</Button>
            <button type="submit" className="inline-flex items-center px-4 py-2 ml-2 rounded-md bg-primary text-white" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : isEdit ? 'Update' : 'Create'}</button>
          </DialogFooter>
        </fetcher.Form>
      </DialogContent>
    </Dialog>
  )
}
