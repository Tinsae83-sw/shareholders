import { DeleteForm } from "./component-form-delete";
import { DisplayDescription, DisplayName } from "./component-data";
import { EditButton } from "./component-input";
import type { Shareholder } from "./component-input";

type DisplayShareholdersProps = {
  shareholders: Shareholder[];
  setEditShareholder: (shareholder: Shareholder) => void;
  setIsModalOpen: (isModalOpen: boolean) => void;
  onDelete: (id: string) => Promise<void>;
};

export default function DisplayShareholders({
  shareholders,
  setEditShareholder,
  setIsModalOpen,
  onDelete,
}: DisplayShareholdersProps) {
  const handleEdit = (shareholder: Shareholder) => {
    setEditShareholder(shareholder);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {shareholders.map((shareholder) => (
        <div
          key={shareholder.shareholder_id}
          className="border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-medium">{shareholder.name_english}</h3>
                  <p className="text-gray-600">{shareholder.name_amharic}</p>
                </div>
                <div className="text-sm text-gray-500">
                  <p>ID: {shareholder.shareholder_id}</p>
                  <p>Gender: {shareholder.gender || 'N/A'}</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-gray-600">
                <div className="space-y-1">
                  <p><span className="font-medium">Phone:</span> {shareholder.phone_primary}</p>
                  {shareholder.phone_secondary && <p><span className="font-medium">Alt. Phone:</span> {shareholder.phone_secondary}</p>}
                  {shareholder.email && <p><span className="font-medium">Email:</span> {shareholder.email}</p>}
                </div>
                <div className="space-y-1">
                  <p><span className="font-medium">Nationality:</span> {shareholder.nationality || 'N/A'}</p>
                  <p><span className="font-medium">ID Number:</span> {shareholder.national_id_num || 'N/A'}</p>
                  <p><span className="font-medium">TIN:</span> {shareholder.tin_num || 'N/A'}</p>
                </div>
                <div className="space-y-1">
                  <p><span className="font-medium">City:</span> {shareholder.city || 'N/A'}</p>
                  <p><span className="font-medium">Sub-city:</span> {shareholder.sub_city || 'N/A'}</p>
                  <p><span className="font-medium">Woreda:</span> {shareholder.wereda || 'N/A'}</p>
                  <p><span className="font-medium">House #:</span> {shareholder.house_num || 'N/A'}</p>
                </div>
                <div className="space-y-1">
                  <p><span className="font-medium">Bank:</span> {shareholder.dividend_bank_name || 'N/A'}</p>
                  <p><span className="font-medium">Account #:</span> {shareholder.dividend_bank_account || 'N/A'}</p>
                  <p><span className="font-medium">Shares:</span> {shareholder.subscribed_share?.toLocaleString() || '0'}</p>
                </div>
                <div className="space-y-1">
                  <p><span className="font-medium">Certificate #:</span> {shareholder.certificate_num || 'N/A'}</p>
                  <p><span className="font-medium">Certificate Taken:</span> {shareholder.is_certificate_taken ? 'Yes' : 'No'}</p>
                  <p><span className="font-medium">Receipt #:</span> {shareholder.receipt_num || 'N/A'}</p>
                </div>
              </div>
              {(shareholder.medina_comment || shareholder.general_comment) && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  {shareholder.medina_comment && (
                    <p className="text-sm"><span className="font-medium">Medina Comment:</span> {shareholder.medina_comment}</p>
                  )}
                  {shareholder.general_comment && (
                    <p className="text-sm mt-1"><span className="font-medium">General Comment:</span> {shareholder.general_comment}</p>
                  )}
                </div>
              )}
            </div>
            <div className="flex space-x-2">
              <EditButton shareholder={shareholder} handleEdit={() => handleEdit(shareholder)} />
              <DeleteForm id={shareholder.shareholder_id} onDelete={onDelete} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}