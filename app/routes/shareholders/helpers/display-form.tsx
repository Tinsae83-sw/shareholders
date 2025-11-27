import { useEffect, useRef } from "react";
import { useFetcher } from "react-router";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { InputAction, InputId, InputNameAmharic, InputNameEnglish, InputPhonePrimary, InputEmail, InputSubscribedShare, InputGeneralComment } from "./component-input";
import type { Shareholder } from "./validation";

type FormDialogProps = {
  shareholder: Shareholder | null;
  isModalOpen: boolean;
  setShareholder: (shareholder: Shareholder | null) => void;
  setIsModalOpen: (isOpen: boolean) => void;
};

export function DisplayForm({
  shareholder,
  isModalOpen,
  setShareholder,
  setIsModalOpen,
}: FormDialogProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state === "submitting";
  const isEdit = !!shareholder?.shareholder_id;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setShareholder(null);
      formRef.current?.reset();
    }
    setIsModalOpen(open);
  };

  useEffect(() => {
    if (fetcher.data?.success) {
      setIsModalOpen(false);
      setShareholder(null);
      formRef.current?.reset();
    }
  }, [fetcher.data, setIsModalOpen, setShareholder]);

  return (
    <Dialog open={isModalOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit Shareholder" : "Add New Shareholder"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update the shareholder details below."
              : "Fill in the details to add a new shareholder."}
          </DialogDescription>
        </DialogHeader>

        <fetcher.Form
          ref={formRef}
          method="post"
          className="space-y-6 py-4"
          encType="multipart/form-data"
        >
          {isEdit && (
            <>
              <InputId defaultValue={shareholder.shareholder_id} />
              <InputAction action={isEdit ? "update" : "create"} />
            </>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Personal Information</h3>
              <InputNameAmharic 
                defaultValue={shareholder?.name_amharic || ""} 
              />
              <InputNameEnglish 
                defaultValue={shareholder?.name_english || ""} 
              />
              <InputPhonePrimary 
                defaultValue={shareholder?.phone_primary || ""} 
              />
              <InputEmail 
                defaultValue={shareholder?.email || ""} 
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Share Information</h3>
              <InputSubscribedShare 
                defaultValue={shareholder?.subscribed_share || 0} 
              />
              
              <h3 className="text-lg font-medium pt-4">Additional Information</h3>
              <InputGeneralComment 
                defaultValue={shareholder?.general_comment || ""} 
              />
            </div>
          </div>

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <InputSubmit 
              isSubmitting={isSubmitting} 
              label={isEdit ? "Update Shareholder" : "Add Shareholder"} 
            />
          </DialogFooter>
        </fetcher.Form>
      </DialogContent>
    </Dialog>
  );
}
