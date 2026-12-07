export default function CityFilter({
  cities,
  selectedCity,
  onSelectCity,
  allLabel = 'All Cities',
}) {
  const options = [allLabel, ...cities]

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filter jobs by city"
    >
      {options.map((city) => {
        const isActive = selectedCity === city
        return (
          <button
            key={city}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectCity(city)}
            className={`min-h-[36px] cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
              isActive
                ? 'border-neutral-900 bg-neutral-900 text-white'
                : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            {city}
          </button>
        )
      })}
    </div>
  )
}
