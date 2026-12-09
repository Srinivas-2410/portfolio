/**
 * Four hairline corner brackets — the "tech frame" motif from plivo.com.
 * Drawn with borders only, so it inherits the current text colour.
 */
export default function CornerFrame({ className = "", tone = "border-foreground/25" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <span className={`corner -left-px -top-px border-l border-t ${tone}`} />
      <span className={`corner -right-px -top-px border-r border-t ${tone}`} />
      <span className={`corner -bottom-px -left-px border-b border-l ${tone}`} />
      <span className={`corner -bottom-px -right-px border-b border-r ${tone}`} />
    </div>
  )
}
