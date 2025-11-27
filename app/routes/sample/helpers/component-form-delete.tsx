import { Trash2 } from "lucide-react";
import { Button } from "~/components/ui/button";

type DeleteFormProps = {
  id: string;
  onDelete: (id: string) => Promise<void>;
};

export function DeleteForm({ id, onDelete }: DeleteFormProps) {
  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to delete this shareholder?")) {
      await onDelete(id);
    }
  };

  return (
    <Button
      variant="destructive"
      size="icon"
      onClick={handleClick}
    >
      <Trash2 className="h-4 w-4" />
      <span className="sr-only">Delete</span>
    </Button>
  );
}