export default function Loading() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#2b1b14] px-6 pt-32 pb-24 text-[#f8eae0] sm:pt-36">
      <div className="mx-auto max-w-5xl">
        {/* Top bar skeleton */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="h-9 w-48 animate-pulse rounded-full bg-[#f8eae0]/10" />
          <div className="h-10 w-56 animate-pulse rounded-full bg-[#f8eae0]/10" />
        </div>

        {/* Center live loading status */}
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-[#f8eae0]/12 bg-[#1a1009]/75 px-8 py-16 text-center backdrop-blur-md">
          <span className="relative flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e3c1ad] opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full bg-[#e3c1ad]" />
          </span>
          <p className="mt-5 font-display text-2xl tracking-[0.04em] text-[#f8eae0] uppercase">
            FETCHING LIVE MENU
          </p>
          <p className="mt-2 text-sm font-light text-[#e3c1ad]">
            กำลังโหลดข้อมูล...
          </p>
        </div>

        {/* 3-card skeleton */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-64 animate-pulse rounded-2xl border border-[#f8eae0]/10 bg-[#1a1009]/55"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
