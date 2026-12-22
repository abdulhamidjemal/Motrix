import { useId } from "react";
import { AlertCircle } from "lucide-react";

export default function Textarea({
  label,
  placeholder,
  value,
  onChange,
  helperText,
  error,
  disabled = false,
  required = false,
  rows = 4,
  className = "",
  containerClassName = "",
  id,
}) {
  const generatedId = useId();
  const textareaId = id || generatedId;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="text-sm font-medium text-text-primary"
        >
          {label}
          {required && <span className="ml-1 text-danger">*</span>}
        </label>
      )}

      <textarea
        id={textareaId}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        rows={rows}
        className={`
          w-full resize-y rounded-md border bg-surface
          px-3 py-2.5 text-sm text-text-primary
          outline-none transition-colors
          placeholder:text-text-muted
          focus:border-accent focus:ring-2 focus:ring-accent/20
          disabled:cursor-not-allowed disabled:bg-surface-muted
          ${error ? "border-danger" : "border-border"}
          ${className}
        `}
      />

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
