import { Button } from "~/components/ui/button";
import { format } from "date-fns";
import { Pencil, Trash2, Phone, Mail, Hash, Calendar } from "lucide-react";
import type { Shareholder } from "./validation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";

type DisplayDataProps = {
  shareholders: Shareholder[];
  onEdit: (shareholder: Shareholder) => void;
  onDelete: (id: string) => void;
};

  if (shareholders.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No shareholders found. Add one to get started.</p>
      </div>
    );
  }

  // Render as a table with each shareholder in its own row
  const fields = [
    "shareholder_id", "name_english", "name_amharic", "gender", "nationality", "birth_date_amharic", "birth_date_english", "national_id_num", "passport_num", "tin_num", "residency_status", "city", "sub_city", "wereda", "house_num", "phone_primary", "phone_secondary", "email", "dividend_bank_name", "dividend_bank_account", "subscribed_share", "receipt_num", "certificate_num", "is_certificate_taken", "medina_comment", "general_comment"
  ];

  return (
    <div className="overflow-x-auto p-4">
      <table className="min-w-full border text-sm">
        <thead>
          <tr>
            {fields.map((field) => (
              <th key={field} className="border-b px-3 py-2 text-left font-semibold bg-muted/10">{field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</th>
            ))}
            <th className="border-b px-3 py-2 text-left font-semibold bg-muted/10">Actions</th>
          </tr>
        </thead>
        <tbody>
          {shareholders.map((shareholder, idx) => (
            <tr key={shareholder.shareholder_id} className="border-b">
              {fields.map((field) => (
                <td key={field} className="px-3 py-2 whitespace-nowrap">{String(shareholder[field] ?? '')}</td>
              ))}
              <td className="px-3 py-2 whitespace-nowrap">
                <Button variant="outline" size="sm" onClick={() => onEdit(shareholder)} className="mr-2">
                  <Pencil className="h-4 w-4 mr-1" /> Edit
                </Button>
                <Button variant="outline" size="sm" onClick={() => onDelete(shareholder.shareholder_id)} className="text-red-600 hover:text-red-700 hover:bg-red-50">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
