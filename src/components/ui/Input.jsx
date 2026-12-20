import { useId } from 'react'
import { AlertCircle } from 'lucide-react'

/**
 * Reusable MOTRIX form input component.
 *
 * @param {object} props
 * @param {string} [props.id]
 * @param {string} [props.label]
 * @param {string} [props.type='text']
 * @param {string} [props.placeholder]
 * @param {string} [props.helperText]
 * @param {string} [props.error]
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.required=false]
 * @param {React.ReactNode} [props.leftIcon]
 * @param {string} [props.className]
 * @param {string} [props.containerClassName]
 */
export default function Input({
  id,
  label,
  type = 'text',
  placeholder,
  helperText,
  error,
  disabled = false,
  required = false,
  leftIcon,
  className = '',
  containerClassName = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const messageId = `${inputId}-message`
  const hasError = Boolean(error)
  const hasMessage = hasError || Boolean(helperText)

  return (
    <div className={['flex w-full flex-col gap-1.5', containerClassName].filter(Boolean).join(' ')}>
      {label && (
        <label
          htmlFor={inputId}
          className={[
            'text-[13px] font-medium leading-snug',
            disabled ? 'text-text-muted' : 'text-text-primary',
          ].join(' ')}
        >
          {label}
          {required && (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className={[
              'pointer-events-none absolute left-3 inline-flex items-center',
              hasError ? 'text-danger' : 'text-text-muted',
            ].join(' ')}
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={[
            'h-10 w-full rounded-md border bg-surface px-3 text-sm text-text-primary',
            'placeholder:text-text-muted',
            'transition-colors duration-150 ease-out',
            'focus-visible:outline-2 focus-visible:outline-offset-0',
            leftIcon ? 'pl-9' : '',
            hasError
              ? 'border-danger pr-9 focus-visible:border-danger focus-visible:outline-danger/30'
              : 'border-border-strong hover:border-text-muted focus-visible:border-primary focus-visible:outline-accent/40',
            disabled
              ? 'cursor-not-allowed border-border bg-surface-muted text-text-muted hover:border-border'
              : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />

        {hasError && (
          <AlertCircle
            className="pointer-events-none absolute right-3 h-4 w-4 text-danger"
            aria-hidden="true"
          />
        )}
      </div>

      {hasMessage && (
        <p
          id={messageId}
          className={[
            'text-xs leading-snug',
            hasError ? 'font-medium text-danger-text' : 'text-text-secondary',
          ].join(' ')}
          role={hasError ? 'alert' : undefined}
        >
          {hasError ? error : helperText}
        </p>
      )}
    </div>
  )
}
