/**
 * Kicker strip + display heading, the recurring rhythm on plivo.com:
 *   01 ── projects ──────────────────────────────────────
 *   Big Sora headline, light weight, tight tracking.
 */
export default function SectionHeading({
  index,
  label,
  title,
  description,
  actions,
  className = "",
}) {
  return (
    <div className={className}>
      {/* kicker */}
      <div className="flex items-center gap-3">
        <span className="mono-ui text-[11px] tabular-nums text-muted-foreground/70">
          {index}
        </span>
        <span className="h-px w-5 bg-border" />
        <span className="label text-muted-foreground">{label}</span>
        <span className="h-px flex-1 border-t border-dashed border-border" />
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-[2rem] leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[2.5rem] md:text-[2.75rem]">
            {title}
          </h2>
          {description && (
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
    </div>
  )
}
