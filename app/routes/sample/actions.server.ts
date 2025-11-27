import { createOrUpdateShareholder, deleteShareholder as deleteShareholderService, type Shareholder } from "./helpers/services.server";
import { json, type ActionFunction } from "@remix-run/node";

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  const _action = formData.get("_action");

  try {
    if (_action === "delete") {
      const id = formData.get("id") as string;
      if (!id) {
        return json({ success: false, error: "Shareholder ID is required" }, { status: 400 });
      }
      await deleteShareholderService({ id });
      return json({ success: true });
    }

    if (_action === "update" || _action === "create") {
      const shareholderData: Partial<Shareholder> = {
        shareholder_id: formData.get("id") as string || undefined,
        name_english: formData.get("name") as string,
        email: formData.get("email") as string,
        phone_primary: formData.get("phoneNumber") as string,
        national_id_num: formData.get("idNumber") as string,
        subscribed_share: Number(formData.get("shares") || 0),
      };

      const result = await createOrUpdateShareholder(shareholderData);
      return json({ success: true, data: result });
    }

    return json({ success: false, error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Action error:", error);
    return json(
      { success: false, error: error instanceof Error ? error.message : "An error occurred" },
      { status: 500 }
    );
  }
};

export async function getShareholder(id: string) {
  // Implementation would go here to fetch a single shareholder
  // This is a placeholder for the actual implementation
  return null;
}
