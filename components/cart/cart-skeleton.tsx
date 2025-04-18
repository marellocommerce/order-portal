export default function CartSkeleton() {
  const rowClass =
    'animate-pulse grid grid-cols-2 md:grid-cols-[3fr_0.75fr_0.75fr_160px_1fr_24px] gap-2 md:gap-6';

  const cellClass = 'bg-neutral-200 dark:bg-neutral-800 rounded';

  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[3fr_1fr]">
      <div className="flex flex-col gap-y-4 lg:p-4">
        {/* Header skeleton */}
        <div className={rowClass}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`${cellClass} h-6 md:h-6`} />
          ))}
        </div>

        {/* 3 item rows */}
        {[...Array(3)].map((_, rowIdx) => (
          <div key={rowIdx} className={rowClass}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`${cellClass} h-6 md:h-20`} />
            ))}
          </div>
        ))}
      </div>

      {/* Right column / summary box or similar */}
      <div className="h-40 w-full animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}
