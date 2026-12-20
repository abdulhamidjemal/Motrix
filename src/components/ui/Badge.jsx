const VARIANT_CLASSES = {
  default: 'bg-surface-muted text-text-primary border-border',
  success: 'bg-success-soft text-success-text border-success-border',
  warning: 'bg-warning-soft text-warning-text border-warning-border',
  danger: 'bg-danger-soft text-danger-text border-danger-border',
  info: 'bg-info-soft text-info-text border-info-border',
}

const DOT_CLASSES = {
  default: 'bg-text-secondary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
}

const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-[11px] gap-1.5',
  md: 'px-2.5 py-1 text-xs gap-1.5',
}

/**
 * Reusable MOTRIX status badge.
 *
 * @param {object} props
 * @param {'default'|'success'|'warning'|'danger'|'info'} [props.variant='default']
 * @param {'sm'|'md'} [props.size='md']
 * @param {boolean} [props.dot=false]
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function Badge({
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default
  const dotClass = DOT_CLASSES[variant] || DOT_CLASSES.default
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md

  return (
    <span
      className={[
        'inline-flex shrink-0 items-center rounded-sm border font-medium leading-none whitespace-nowrap',
        variantClass,
        sizeClass,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
