import { Edit } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";

export type Shareholder = {
  shareholder_id: string;
  name_english: string;
  name_amharic: string;
  gender: string;
  nationality: string;
  birth_date_amharic: string;
  birth_date_english: string;
  national_id_num: string;
  passport_num: string;
  tin_num: string;
  residency_status: string;
  city: string;
  sub_city: string;
  wereda: string;
  house_num: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  dividend_bank_name: string;
  dividend_bank_account: string;
  subscribed_share: number;
  receipt_num: string;
  certificate_num: string;
  is_certificate_taken: boolean;
  medina_comment: string;
  general_comment: string;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
};

export function InputId({ id }: { id: string }) {
  return <input type="hidden" name="shareholder_id" value={id} />;
}

export function InputAction({ isEdit }: { isEdit: boolean }) {
  return (
    <input type="hidden" name="_action" value={isEdit ? "update" : "create"} />
  );
}

export function InputNameEnglish({
  fetcherData,
  editShareholder,
}: {
  fetcherData: any;
  editShareholder: Shareholder | null;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="name_english">Name (English)</Label>
      <Input
        id="name_english"
        name="name_english"
        defaultValue={editShareholder?.name_english}
        placeholder="Enter name in English"
        className="w-full"
        required
      />
      {fetcherData?.errors?.name_english && (
        <p className="text-sm text-red-500">{fetcherData.errors.name_english}</p>
      )}
    </div>
  );
}

export function InputNameAmharic({
  fetcherData,
  editShareholder,
}: {
  fetcherData: any;
  editShareholder: Shareholder | null;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="name_amharic">Name (Amharic)</Label>
      <Input
        id="name_amharic"
        name="name_amharic"
        defaultValue={editShareholder?.name_amharic}
        placeholder="Enter name in Amharic"
        className="w-full"
        required
      />
      {fetcherData?.errors?.name_amharic && (
        <p className="text-sm text-red-500">{fetcherData.errors.name_amharic}</p>
      )}
    </div>
  );
}

export function InputPhone({
  fetcherData,
  editShareholder,
}: {
  fetcherData: any;
  editShareholder: Shareholder | null;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="phone_primary">Phone Number</Label>
      <Input
        id="phone_primary"
        name="phone_primary"
        type="tel"
        defaultValue={editShareholder?.phone_primary}
        placeholder="Enter phone number"
        className="w-full"
        required
      />
      {fetcherData?.errors?.phone_primary && (
        <p className="text-sm text-red-500">{fetcherData.errors.phone_primary}</p>
      )}
    </div>
  );
}

export function InputEmail({
  fetcherData,
  editShareholder,
}: {
  fetcherData: any;
  editShareholder: Shareholder | null;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="email">Email (Optional)</Label>
      <Input
        id="email"
        name="email"
        type="email"
        defaultValue={editShareholder?.email}
        placeholder="Enter email address"
        className="w-full"
      />
      {fetcherData?.errors?.email && (
        <p className="text-sm text-red-500">{fetcherData.errors.email}</p>
      )}
    </div>
  );
}

export function InputShares({
  fetcherData,
  editShareholder,
}: {
  fetcherData: any;
  editShareholder: Shareholder | null;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="subscribed_share">Number of Shares</Label>
      <Input
        id="subscribed_share"
        name="subscribed_share"
        type="number"
        min="0"
        step="1"
        defaultValue={editShareholder?.subscribed_share || 0}
        placeholder="Enter number of shares"
        className="w-full"
      />
      {fetcherData?.errors?.subscribed_share && (
        <p className="text-sm text-red-500">{fetcherData.errors.subscribed_share}</p>
      )}
    </div>
  );
}

export function InputSubmit({
  isEdit,
  isSubmitting,
}: {
  isEdit: boolean;
  isSubmitting: boolean;
}) {
  return (
    <Button type="submit" disabled={isSubmitting} className="w-full">
      {isSubmitting
        ? "Saving..."
        : isEdit
        ? "Update Shareholder"
        : "Add Shareholder"}
    </Button>
  );
}

export function EditButton({
  shareholder,
  handleEdit,
}: {
  shareholder: Shareholder;
  handleEdit: (shareholder: Shareholder) => void;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => handleEdit(shareholder)}
    >
      <Edit className="h-4 w-4 mr-2" />
      Edit
    </Button>
  );
}
