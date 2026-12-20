/**
 * Reusable MOTRIX section heading with optional eyebrow label, description, and action area.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {string} [props.eyebrow]
 * @param {React.ReactNode} [props.action]
 * @param {'h1'|'h2'|'h3'} [props.as='h2']
 * @param {string} [props.className]
 */
export default function SectionHeading({
  title,
  description,
  eyebrow,
  action,
  as: HeadingTag = 'h2',
  className = '',
}) {
  const headingClass =
    HeadingTag === 'h1'
      ? 'motrix-page-title'
      : HeadingTag === 'h3'
        ? 'motrix-card-title'
        : 'motrix-section-title'

  return (
    <div
      className={[
        'flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0 space-y-1">
        {eyebrow && (
          <p className="text-[11px] font-semibold tracking-[0.08em] text-accent-hover uppercase">
            {eyebrow}
          </p>
        )}
        <HeadingTag className={headingClass}>{title}</HeadingTag>
        {description && (
          <p className="motrix-supporting max-w-2xl">{description}</p>
        )}
      </div>

      {action && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{action}</div>
      )}
    </div>
  )
}
