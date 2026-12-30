export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="fixed inset-x-0 top-0 z-[9999] h-[3px] overflow-hidden bg-transparent pointer-events-none"
    >
      <div className="h-full w-1/3 animate-pulse bg-[linear-gradient(90deg,#00ff87_0%,#1d6fff_100%)]" />
    </div>
  );
}
