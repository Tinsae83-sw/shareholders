import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { validateShareholderField } from "./validation";

type InputProps = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string | number | boolean;
  disabled?: boolean;
  className?: string;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

export function InputField({
  name,
  label,
  type = "text",
  placeholder = "",
  required = false,
  defaultValue = "",
  disabled = false,
  className = "",
  error,
  onChange,
  onBlur,
}: InputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-red-500">*</span>}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        disabled={disabled}
        className={className}
        onChange={onChange}
        onBlur={onBlur}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}

export function TextareaField({
  name,
  label,
  placeholder = "",
  required = false,
  defaultValue = "",
  disabled = false,
  className = "",
  error,
  onChange,
  onBlur,
}: Omit<InputProps, 'type'>) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-red-500">*</span>}
      </Label>
      <Textarea
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue as string}
        disabled={disabled}
        className={`min-h-[100px] ${className}`}
        onChange={onChange}
        onBlur={onBlur}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}

export function InputId({ defaultValue = "" }) {
  return <input type="hidden" name="shareholder_id" defaultValue={defaultValue} />;
}

export function InputAction({ action }: { action: string }) {
  return <input type="hidden" name="_action" value={action} />;
}

export function InputSubmit({ isSubmitting, label = "Submit" }: { isSubmitting: boolean; label?: string }) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isSubmitting ? 'Saving...' : label}
    </button>
  );
}

// Specific field components for shareholder form
export function InputNameAmharic({ defaultValue = "" }) {
  return (
    <InputField
      name="name_amharic"
      label="Name (Amharic)"
      placeholder="ስም (በአማርኛ)"
      required
      defaultValue={defaultValue}
    />
  );
}

export function InputNameEnglish({ defaultValue = "" }) {
  return (
    <InputField
      name="name_english"
      label="Name (English)"
      placeholder="Name in English"
      required
      defaultValue={defaultValue}
    />
  );
}

export function InputPhonePrimary({ defaultValue = "" }) {
  return (
    <InputField
      name="phone_primary"
      label="Primary Phone"
      type="tel"
      placeholder="+251911223344"
      required
      defaultValue={defaultValue}
    />
  );
}

export function InputEmail({ defaultValue = "" }) {
  return (
    <InputField
      name="email"
      label="Email"
      type="email"
      placeholder="email@example.com"
      defaultValue={defaultValue}
    />
  );
}

export function InputSubscribedShare({ defaultValue = 0 }) {
  return (
    <InputField
      name="subscribed_share"
      label="Subscribed Share"
      type="number"
      step="0.01"
      placeholder="0.00"
      defaultValue={defaultValue}
    />
  );
}

export function InputGeneralComment({ defaultValue = "" }) {
  return (
    <TextareaField
      name="general_comment"
      label="General Comment"
      placeholder="Any additional comments..."
      defaultValue={defaultValue}
    />
  );
}
