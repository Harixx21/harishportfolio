/**
 * Responsive horizontal container for consistent content alignment across viewports.
 */
export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
