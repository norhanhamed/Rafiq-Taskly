
export default function EpicsSkeleton() {
  return (
    <div className="flex flex-col gap-10 p-8 animate-pulse">

      {/* Header Skeleton */}
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-4">
          <div className="h-4 w-32 rounded bg-[var(--Palette-Color-002)]" />
          <div className="h-8 w-48 rounded bg-[var(--Palette-Color-002)]" />
        </div>

        <div className="flex gap-8">
          <div className="h-12 w-[300px] rounded bg-[var(--Palette-Color-002)]" />
          <div className="h-12 w-40 rounded bg-[var(--Palette-Color-002)]" />
        </div>
      </div>

      {/* Epics Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-6 rounded-[8px] border-l-4 border-l-[var(--Palette-Color-002)] shadow-[0_1px_2px_0_#0000000D] p-4 bg-[var(--Background-Default)]"
          >

            <div className="flex justify-between items-center">
              <div className="h-5 w-32 rounded bg-[var(--Palette-Color-002)]" />
              <div className="size-6 rounded-full bg-[var(--Palette-Color-002)]" />
            </div>

            <div className="h-5 w-full rounded bg-[var(--Palette-Color-002)]" />

            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-[var(--Palette-Color-002)]" />
              <div className="h-4 w-28 rounded bg-[var(--Palette-Color-002)]" />
            </div>

            <div className="flex justify-between border-t border-t-[var(--Palette-Color-003)] pt-4">
              <div className="h-4 w-32 rounded bg-[var(--Palette-Color-002)]" />
              <div className="h-4 w-24 rounded bg-[var(--Palette-Color-002)]" />
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
