import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  step?: string;
  children?: React.ReactNode;
}

export function FormField({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  step,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-sm font-medium text-foreground"
      >
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </label>
      {children ? (
        children
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          step={step}
          className={cn(
            "rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground",
            "placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary",
            "transition-colors"
          )}
        />
      )}
    </div>
  );
}

export function FormSelect({
  label,
  name,
  required = false,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-sm font-medium text-foreground"
      >
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        className={cn(
          "rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground",
          "focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary",
          "transition-colors"
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
