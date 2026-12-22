import { useId } from "react";
import { ChevronDown, AlertCircle } from "lucide-react";

export default function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
  helperText,
  error,
  disabled = false,
  required = false,
  className = "",
  containerClassName = "",
  id,
}) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-text-primary"
        >
          {label}
          {required && <span className="ml-1 text-danger">*</span>}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`
            w-full appearance-none rounded-md border bg-surface
            px-3 py-2.5 pr-10 text-sm text-text-primary
            outline-none transition-colors
            focus:border-accent focus:ring-2 focus:ring-accent/20
            disabled:cursor-not-allowed disabled:bg-surface-muted
            ${error ? "border-danger" : "border-border"}
            ${className}
          `}
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
      </div>

      {error ? (
        <p className="flex items-center gap-1 text-xs text-danger">
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-text-secondary">{helperText}</p>
      ) : null}
    </div>
  );
}
