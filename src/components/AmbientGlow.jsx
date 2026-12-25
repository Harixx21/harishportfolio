/**
 * Ambient multi-tone radial lighting layer for cinematic 3D depth.
 */
export function AmbientGlow({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden ${className}`}
    >
      <div className="absolute -top-40 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-600/18 blur-[140px] sm:h-[36rem] sm:w-[36rem]" />
      <div className="absolute top-1/3 right-0 h-[24rem] w-[24rem] translate-x-1/3 rounded-full bg-sky-500/15 blur-[140px] sm:h-[34rem] sm:w-[34rem]" />
      <div className="absolute bottom-1/4 left-0 h-[22rem] w-[22rem] -translate-x-1/3 rounded-full bg-fuchsia-600/10 blur-[150px]" />
      <div className="absolute bottom-0 left-1/2 h-[22rem] w-[30rem] -translate-x-1/2 translate-y-1/3 rounded-full bg-emerald-500/10 blur-[150px]" />
    </div>
  );
}
