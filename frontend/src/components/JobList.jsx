import JobCard from './JobCard'

export default function JobList({
  jobs,
  loading,
  error,
  onRetry,
  onClearFilters,
}) {
  if (loading) {
    return (
      <div
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
        aria-label="Loading jobs"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-44 rounded-xl border border-neutral-200 bg-neutral-50 p-5"
          >
            <div className="h-5 w-2/3 rounded bg-neutral-200/80" />
            <div className="mt-2 h-4 w-1/3 rounded bg-neutral-200/60" />
            <div className="mt-5 flex gap-2">
              <div className="h-6 w-20 rounded bg-neutral-200/60" />
              <div className="h-6 w-24 rounded bg-neutral-200/60" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50/60 px-6 py-10 text-center"
      >
        <p className="text-sm font-semibold text-neutral-900">
          Unable to load job opportunities
        </p>
        <p className="mt-1 text-sm text-neutral-600">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
        >
          Try again
        </button>
      </div>
    )
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-6 py-12 text-center">
        <p className="text-base font-semibold text-neutral-900">
          No matching opportunities found
        </p>
        <p className="mt-1.5 text-sm text-neutral-600">
          Try adjusting your search keywords or selecting a different city.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-5 inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100"
        >
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
