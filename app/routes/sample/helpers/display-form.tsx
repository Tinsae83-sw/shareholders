import { useEffect, useRef } from "react";
import { useFetcher } from "react-router";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "~/components/ui/dialog";
import { Label } from "~/components/ui/label";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
// Using standard HTML checkbox instead of UI component

type Shareholder = {
  shareholder_id: string;
  name_english: string;
  name_amharic: string;
  gender: string;
  nationality: string;
  birth_date_english: string;
  birth_date_amharic: string;
  national_id_num: string;
  passport_num: string;
  tin_num: string;
  residency_status: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  city: string;
  sub_city: string;
  wereda: string;
  house_num: string;
  subscribed_share: number;
  receipt_num: string;
  certificate_num: string;
  is_certificate_taken: boolean;
  dividend_bank_name: string;
  dividend_bank_account: string;
  medina_comment: string;
  general_comment: string;
};

type FormDialogProps = {
  editShareholder: Shareholder | null;
  isModalOpen: boolean;
  setEditShareholder: (shareholder: Shareholder | null) => void;
  setIsModalOpen: (isOpen: boolean) => void;
};

export function DisplayForm({
  editShareholder,
  isModalOpen,
  setEditShareholder,
  setIsModalOpen,
}: FormDialogProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state === "submitting";

  // Reset the form when the dialog is closed or when editShareholder changes
  useEffect(() => {
    if (!isModalOpen) {
      formRef.current?.reset();
      setEditShareholder?.(null);
    } else {
      // Ensure form is focused when modal opens
      setTimeout(() => {
        const firstInput = formRef.current?.querySelector('input, select, textarea');
        if (firstInput) {
          (firstInput as HTMLElement).focus();
        }
      }, 100);
    }
  }, [isModalOpen, setEditShareholder]);

  // Handle form submission success
  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data?.success) {
      formRef.current?.reset();
      setIsModalOpen(false);
      window.location.reload();
    }
  }, [fetcher.state, fetcher.data, setIsModalOpen]);

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">
            {editShareholder ? "Edit Shareholder" : "Add New Shareholder"}
          </h2>

          <fetcher.Form
            ref={formRef}
            method="post"
            className="space-y-6"
          >
            {/* Hidden field for action type */}
            <input
              type="hidden"
              name="_action"
              value={editShareholder ? "update" : "create"}
            />

            {/* Hidden ID field for updates */}
            {editShareholder && (
              <input
                type="hidden"
                name="shareholder_id"
                value={editShareholder.shareholder_id}
              />
            )}

            <div className="space-y-6">
              {/* Personal Information Section */}
              <div>
                <h3 className="text-lg font-medium mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name (English) */}
                  <div>
                    <Label htmlFor="name_english">Name (English) *</Label>
                    <Input
                      id="name_english"
                      name="name_english"
                      defaultValue={editShareholder?.name_english || ''}
                      required
                      className="w-full"
                    />
                  </div>

                  {/* Name (Amharic) */}
                  <div>
                    <Label htmlFor="name_amharic">Name (Amharic)</Label>
                    <Input
                      id="name_amharic"
                      name="name_amharic"
                      defaultValue={editShareholder?.name_amharic || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Gender */}
                  <div>
                    <Label htmlFor="gender">Gender</Label>
                    <select
                      id="gender"
                      name="gender"
                      defaultValue={editShareholder?.gender || ''}
                      className="w-full p-2 border rounded"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Nationality */}
                  <div>
                    <Label htmlFor="nationality">Nationality</Label>
                    <Input
                      id="nationality"
                      name="nationality"
                      defaultValue={editShareholder?.nationality || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Birth Date (English) */}
                  <div>
                    <Label htmlFor="birth_date_english">Birth Date (English)</Label>
                    <Input
                      type="date"
                      id="birth_date_english"
                      name="birth_date_english"
                      defaultValue={editShareholder?.birth_date_english || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Birth Date (Amharic) */}
                  <div>
                    <Label htmlFor="birth_date_amharic">Birth Date (Amharic)</Label>
                    <Input
                      type="text"
                      id="birth_date_amharic"
                      name="birth_date_amharic"
                      defaultValue={editShareholder?.birth_date_amharic || ''}
                      placeholder="YYYY-MM-DD"
                      className="w-full"
                    />
                  </div>

                  {/* National ID Number */}
                  <div>
                    <Label htmlFor="national_id_num">National ID Number</Label>
                    <Input
                      id="national_id_num"
                      name="national_id_num"
                      defaultValue={editShareholder?.national_id_num || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Passport Number */}
                  <div>
                    <Label htmlFor="passport_num">Passport Number</Label>
                    <Input
                      id="passport_num"
                      name="passport_num"
                      defaultValue={editShareholder?.passport_num || ''}
                      className="w-full"
                    />
                  </div>

                  {/* TIN Number */}
                  <div>
                    <Label htmlFor="tin_num">TIN Number</Label>
                    <Input
                      id="tin_num"
                      name="tin_num"
                      defaultValue={editShareholder?.tin_num || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Residency Status */}
                  <div>
                    <Label htmlFor="residency_status">Residency Status</Label>
                    <select
                      id="residency_status"
                      name="residency_status"
                      defaultValue={editShareholder?.residency_status || ''}
                      className="w-full p-2 border rounded"
                    >
                      <option value="">Select status</option>
                      <option value="resident">Resident</option>
                      <option value="non-resident">Non-Resident</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div>
                <h3 className="text-lg font-medium mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Primary Phone */}
                  <div>
                    <Label htmlFor="phone_primary">Primary Phone *</Label>
                    <Input
                      id="phone_primary"
                      name="phone_primary"
                      type="tel"
                      defaultValue={editShareholder?.phone_primary || ''}
                      required
                      className="w-full"
                    />
                  </div>

                  {/* Secondary Phone */}
                  <div>
                    <Label htmlFor="phone_secondary">Secondary Phone</Label>
                    <Input
                      id="phone_secondary"
                      name="phone_secondary"
                      type="tel"
                      defaultValue={editShareholder?.phone_secondary || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Email */}
                  <div className="md:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      defaultValue={editShareholder?.email || ''}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Address Information Section */}
              <div>
                <h3 className="text-lg font-medium mb-4">Address Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* City */}
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      defaultValue={editShareholder?.city || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Sub-City */}
                  <div>
                    <Label htmlFor="sub_city">Sub-City</Label>
                    <Input
                      id="sub_city"
                      name="sub_city"
                      defaultValue={editShareholder?.sub_city || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Wereda */}
                  <div>
                    <Label htmlFor="wereda">Wereda</Label>
                    <Input
                      id="wereda"
                      name="wereda"
                      defaultValue={editShareholder?.wereda || ''}
                      className="w-full"
                    />
                  </div>

                  {/* House Number */}
                  <div>
                    <Label htmlFor="house_num">House Number</Label>
                    <Input
                      id="house_num"
                      name="house_num"
                      defaultValue={editShareholder?.house_num || ''}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Share Information Section */}
              <div>
                <h3 className="text-lg font-medium mb-4">Share Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Subscribed Share */}
                  <div>
                    <Label htmlFor="subscribed_share">Subscribed Share</Label>
                    <Input
                      id="subscribed_share"
                      name="subscribed_share"
                      type="number"
                      defaultValue={editShareholder?.subscribed_share || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Receipt Number */}
                  <div>
                    <Label htmlFor="receipt_num">Receipt Number</Label>
                    <Input
                      id="receipt_num"
                      name="receipt_num"
                      defaultValue={editShareholder?.receipt_num || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Certificate Number */}
                  <div>
                    <Label htmlFor="certificate_num">Certificate Number</Label>
                    <Input
                      id="certificate_num"
                      name="certificate_num"
                      defaultValue={editShareholder?.certificate_num || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Certificate Taken */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="is_certificate_taken"
                      name="is_certificate_taken"
                      defaultChecked={editShareholder?.is_certificate_taken || false}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Label htmlFor="is_certificate_taken" className="ml-2">
                      Certificate Taken
                    </Label>
                  </div>
                </div>
              </div>

              {/* Bank Information Section */}
              <div>
                <h3 className="text-lg font-medium mb-4">Bank Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Dividend Bank Name */}
                  <div>
                    <Label htmlFor="dividend_bank_name">Dividend Bank Name</Label>
                    <Input
                      id="dividend_bank_name"
                      name="dividend_bank_name"
                      defaultValue={editShareholder?.dividend_bank_name || ''}
                      className="w-full"
                    />
                  </div>

                  {/* Dividend Bank Account */}
                  <div>
                    <Label htmlFor="dividend_bank_account">Dividend Bank Account</Label>
                    <Input
                      id="dividend_bank_account"
                      name="dividend_bank_account"
                      defaultValue={editShareholder?.dividend_bank_account || ''}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Comments Section */}
              <div>
                <h3 className="text-lg font-medium mb-4">Comments</h3>
                <div className="space-y-4">
                  {/* Medina Comment */}
                  <div>
                    <Label htmlFor="medina_comment">Medina Comment</Label>
                    <textarea
                      id="medina_comment"
                      name="medina_comment"
                      defaultValue={editShareholder?.medina_comment || ''}
                      rows={3}
                      className="w-full p-2 border rounded"
                    ></textarea>
                  </div>

                  {/* General Comment */}
                  <div>
                    <Label htmlFor="general_comment">General Comment</Label>
                    <textarea
                      id="general_comment"
                      name="general_comment"
                      defaultValue={editShareholder?.general_comment || ''}
                      rows={3}
                      className="w-full p-2 border rounded"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save"}
              </Button>
            </div>
          </fetcher.Form>
        </div>
      </div>
    </div>
  );
}
