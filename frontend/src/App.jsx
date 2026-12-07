import { useEffect, useMemo, useState } from 'react'
import CityFilter from './components/CityFilter'
import Header from './components/Header'
import JobList from './components/JobList'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'

const ALL_CITIES = 'All Cities'
const DEFAULT_PAGE_SIZE = 10

export default function App() {
  const [jobs, setJobs] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCity, setSelectedCity] = useState(ALL_CITIES)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadJobs() {
      try {
        const response = await fetch('/jobs.json', { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json()
        setJobs(Array.isArray(data) ? data : [])
        setLoading(false)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not fetch jobs dataset.')
          setLoading(false)
        }
      }
    }

    loadJobs()
    return () => controller.abort()
  }, [reloadKey])

  const handleRetry = () => {
    setLoading(true)
    setError(null)
    setReloadKey((prev) => prev + 1)
  }

  const cities = useMemo(() => {
    const unique = new Set(jobs.map((job) => job.city).filter(Boolean))
    return Array.from(unique).sort((a, b) => a.localeCompare(b))
  }, [jobs])

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return jobs.filter((job) => {
      const matchesCity =
        selectedCity === ALL_CITIES || job.city === selectedCity
      if (!matchesCity) return false

      if (!query) return true
      const titleMatch = job.title?.toLowerCase().includes(query)
      const companyMatch = job.company?.toLowerCase().includes(query)
      return titleMatch || companyMatch
    })
  }, [jobs, searchQuery, selectedCity])

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / pageSize))
  const safePage = currentPage > totalPages ? 1 : currentPage

  const paginatedJobs = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return filteredJobs.slice(start, start + pageSize)
  }, [filteredJobs, safePage, pageSize])

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCity !== ALL_CITIES

  const handleSearchChange = (value) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const handleCitySelect = (city) => {
    setSelectedCity(city)
    setCurrentPage(1)
  }

  const handlePageSizeChange = (size) => {
    setPageSize(size)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    const clamped = Math.max(1, Math.min(page, totalPages))
    setCurrentPage(clamped)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setSelectedCity(ALL_CITIES)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Header totalCount={jobs.length} loading={loading} />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
        <section className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Your first step towards something great.
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Discover opportunities built for fresh graduates and early-career
            talent.
          </p>
          {!loading && !error && (
            <p className="mt-3 text-xs font-medium text-neutral-500 sm:text-sm">
              {hasActiveFilters
                ? `Showing ${filteredJobs.length} of ${jobs.length} fresher opportunities`
                : `${jobs.length} fresher opportunities available, newest first`}
            </p>
          )}
        </section>

        <section
          aria-label="Search and filter jobs"
          className="mb-6 space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 sm:p-5"
        >
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            onClear={() => handleSearchChange('')}
          />
          <CityFilter
            cities={cities}
            selectedCity={selectedCity}
            onSelectCity={handleCitySelect}
            allLabel={ALL_CITIES}
          />
        </section>

        <section aria-label="Job listings">
          <JobList
            jobs={paginatedJobs}
            loading={loading}
            error={error}
            onRetry={handleRetry}
            onClearFilters={handleClearFilters}
          />
          {!loading && !error && filteredJobs.length > 0 && (
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={filteredJobs.length}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          )}
        </section>
      </main>
    </div>
  )
}
