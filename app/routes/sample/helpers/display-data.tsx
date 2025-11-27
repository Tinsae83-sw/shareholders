import { useFetcher } from "react-router";
import DisplayShareholders from "./component-list";
import type { Shareholder } from "./component-input";

type DisplayDataProps = {
  shareholders: Shareholder[];
  setEditShareholder: (shareholder: Shareholder) => void;
  setIsModalOpen: (isModalOpen: boolean) => void;
};

export function DisplayData({
  shareholders,
  setEditShareholder,
  setIsModalOpen,
}: DisplayDataProps) {
  const fetcher = useFetcher();
  
  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this shareholder?")) {
      await fetcher.submit(
        { _action: "delete", shareholder_id: id },
        { method: "post" }
      );
      window.location.reload();
    }
  };

  return (
    <div className="space-y-4">
      {shareholders.length > 0 ? (
        <DisplayShareholders
          shareholders={shareholders}
          setEditShareholder={setEditShareholder}
          setIsModalOpen={setIsModalOpen}
          onDelete={handleDelete}
        />
      ) : (
        <p className="text-gray-500">
          No shareholders found. Start by adding one.
        </p>
      )}
    </div>
  );
}