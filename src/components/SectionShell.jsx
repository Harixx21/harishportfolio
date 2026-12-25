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
      className={`relative border-b border-white/[0.06] py-14 sm:py-16 md:py-12 lg:py-14 ${
        fullHeight ? 'flex min-h-[100dvh] items-center' : ''
      } ${className}`}
    >
      {children}
    </section>
  );
}
