/**
 * Reusable section wrapper providing consistent vertical rhythm, anchor IDs, and hairline dividers.
 */
export function SectionShell({
  id,
  label,
  children,
  className = '',
  fullHeight = false,
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative border-b border-white/[0.06] py-16 sm:py-20 md:py-16 lg:py-20 ${
        fullHeight ? 'flex min-h-[100dvh] items-center' : ''
      } ${className}`}
    >
      {children}
    </section>
  );
}
