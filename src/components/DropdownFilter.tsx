import { useEffect, useId, useRef, useState } from 'react'

export const ALL_SPORT_TYPE = 'All'

interface DropdownFilterProps {
  options: string[]
  value: string
  onChange: (value: string) => void
}

export function DropdownFilter({ options, value, onChange }: DropdownFilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const listboxId = useId()

  const allOptions = [ALL_SPORT_TYPE, ...options]

  useEffect(() => {
    if (!isOpen) return

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  function selectOption(option: string) {
    onChange(option)
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Filter by sport type"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-4 text-left text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
      >
        <span className="truncate font-medium">{value}</span>
        <svg
          className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Sport type"
          className="absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-md"
        >
          {allOptions.map((option) => {
            const isSelected = option === value

            return (
              <li key={option} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-label={
                    option === ALL_SPORT_TYPE
                      ? 'All sport types'
                      : `Filter by ${option}`
                  }
                  aria-selected={isSelected}
                  onClick={() => selectOption(option)}
                  className={`flex w-full min-h-11 items-center px-4 py-3 text-left text-sm transition active:bg-gray-100 ${
                    isSelected
                      ? 'bg-indigo-50 font-medium text-indigo-700'
                      : 'text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {option}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
