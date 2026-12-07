export default function Header({ totalCount = 0, loading = false }) {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-xs font-bold tracking-tight text-white"
          >
            PK
          </span>
          <div>
            <span className="text-base font-semibold tracking-tight text-neutral-900 sm:text-lg">
              Pehla Kadam
            </span>
            <span className="ml-2 hidden rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600 sm:inline-block">
              Fresher Job Board
            </span>
          </div>
        </div>

        <div className="text-xs font-medium text-neutral-600 sm:text-sm">
          {loading ? 'Loading roles...' : `${totalCount} fresher roles`}
        </div>
      </div>
    </header>
  )
}
