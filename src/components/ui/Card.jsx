const PADDING_CLASSES = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

/**
 * Reusable MOTRIX surface container.
 * Supports either prop-based `header`/`footer` slots or direct `children` composition.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.header]
 * @param {React.ReactNode} [props.footer]
 * @param {'none'|'sm'|'md'|'lg'} [props.padding='md']
 * @param {boolean} [props.interactive=false]
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function Card({
  header,
  footer,
  padding = 'md',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const paddingClass = PADDING_CLASSES[padding] ?? PADDING_CLASSES.md

  return (
    <div
      className={[
        'flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card',
        interactive
          ? 'transition-[border-color,box-shadow] duration-200 ease-out hover:border-border-strong hover:shadow-dropdown'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {header && (
        <div className="border-b border-border px-5 py-4 sm:px-6">{header}</div>
      )}

      <div className={['flex-1', paddingClass].filter(Boolean).join(' ')}>{children}</div>

      {footer && (
        <div className="border-t border-border bg-background/60 px-5 py-3.5 sm:px-6">
          {footer}
        </div>
      )}
    </div>
  )
}
