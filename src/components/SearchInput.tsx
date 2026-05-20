import debounce from 'lodash.debounce'
import { useRef, useState } from 'react'

interface SearchInputProps {
  value: string | null
  onChange: (value: string | null) => void
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  const [inputValue, setInputValue] = useState(value ?? '')

  const handleChange = useRef(
    debounce((next: string) => {
      onChange(next === '' ? null : next)
    }, 300),
  ).current;

  return (
    <input
      type="search"
      aria-label="Search leagues"
      value={inputValue}
      onChange={(event) => {
        const next = event.target.value
        setInputValue(next)
        handleChange(next)
      }}
      placeholder="Search leagues…"
      className="h-11 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
    />
  )
}
