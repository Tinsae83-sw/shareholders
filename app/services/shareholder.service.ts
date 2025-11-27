import { prisma } from "~/db.server"

export type Shareholder = {
  id: string
  name: string
  email: string
  phoneNumber: string
  idNumber: string
  shares: number
  createdAt: string
  updatedAt: string
}

export async function getAllShareholders(): Promise<Shareholder[]> {
  try {
    const shareholders = await prisma.shareholder.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        phoneNumber: true,
        idNumber: true,
        shares: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    return shareholders.map(shareholder => ({
      ...shareholder,
      createdAt: shareholder.createdAt.toISOString(),
      updatedAt: shareholder.updatedAt.toISOString(),
    }))
  } catch (error) {
    console.error('Error fetching shareholders:', error)
    throw new Error('Failed to fetch shareholders')
  }
}

export async function updateShareholder(id: string, data: Partial<Shareholder>) {
  try {
    const updated = await prisma.shareholder.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        idNumber: data.idNumber,
        shares: data.shares,
        updatedAt: new Date(),
      },
    })

    return { success: true, data: { ...updated, createdAt: updated.createdAt.toISOString(), updatedAt: updated.updatedAt.toISOString() } }
  } catch (error) {
    console.error('Error updating shareholder:', error)
    return { success: false, error: 'Failed to update shareholder' }
  }
}

export async function deleteShareholder(id: string) {
  try {
    await prisma.shareholder.delete({ where: { id } })
    return { success: true }
  } catch (error) {
    console.error('Error deleting shareholder:', error)
    return { success: false, error: 'Failed to delete shareholder' }
  }
}

export async function createShareholder(data: Partial<Shareholder>) {
  try {
    const created = await prisma.shareholder.create({ data: {
      name: data.name ?? '',
      email: data.email ?? null,
      phoneNumber: data.phoneNumber ?? null,
      idNumber: data.idNumber ?? null,
      shares: data.shares ?? 0,
    } })

    return { success: true, data: { ...created, createdAt: created.createdAt.toISOString(), updatedAt: created.updatedAt.toISOString() } }
  } catch (error) {
    console.error('Error creating shareholder:', error)
    return { success: false, error: 'Failed to create shareholder' }
  }
}
