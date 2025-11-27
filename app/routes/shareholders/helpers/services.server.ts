import { db } from "~/db.server";
import { and, eq } from "drizzle-orm";
import { shareholders } from "~/db/schema";
import type { Shareholder, ShareholderCreate, ShareholderUpdate } from "./validation";

// Get all shareholders
export async function getAll() {
  try {
    const result = await db.select().from(shareholders);
    return result;
  } catch (error) {
    console.error("Error fetching shareholders:", error);
    throw new Error("Failed to fetch shareholders");
  }
}

// Get a single shareholder by ID
export async function getById(id: string) {
  try {
    const [result] = await db
      .select()
      .from(shareholders)
      .where(eq(shareholders.shareholder_id, id));
    return result || null;
  } catch (error) {
    console.error(`Error fetching shareholder ${id}:`, error);
    throw new Error(`Failed to fetch shareholder ${id}`);
  }
}

// Create a new shareholder
export async function create(shareholderData: ShareholderCreate) {
  try {
    const [result] = await db
      .insert(shareholders)
      .values(shareholderData)
      .returning();
    return { success: true, data: result };
  } catch (error) {
    console.error("Error creating shareholder:", error);
    return { success: false, error: "Failed to create shareholder" };
  }
}

// Update an existing shareholder
export async function update(id: string, shareholderData: ShareholderUpdate) {
  try {
    const [result] = await db
      .update(shareholders)
      .set({
        ...shareholderData,
        updated_at: new Date(),
      })
      .where(eq(shareholders.shareholder_id, id))
      .returning();
    
    if (!result) {
      return { success: false, error: "Shareholder not found" };
    }
    
    return { success: true, data: result };
  } catch (error) {
    console.error(`Error updating shareholder ${id}:`, error);
    return { success: false, error: "Failed to update shareholder" };
  }
}

// Delete a shareholder
export async function remove(id: string) {
  try {
    const [result] = await db
      .delete(shareholders)
      .where(eq(shareholders.shareholder_id, id))
      .returning({ id: shareholders.shareholder_id });
    
    if (!result) {
      return { success: false, error: "Shareholder not found" };
    }
    
    return { success: true, data: result };
  } catch (error) {
    console.error(`Error deleting shareholder ${id}:`, error);
    return { success: false, error: "Failed to delete shareholder" };
  }
}
