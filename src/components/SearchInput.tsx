import type { Ref } from 'react'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  ref?: Ref<HTMLInputElement>
}

export function SearchInput({ value, onChange, ref }: SearchInputProps) {
  return (
    <div className="relative w-full sm:max-w-md">
      <svg
        className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-slate-500 dark:text-slate-400"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.45 4.39l3.08 3.08a.75.75 0 1 1-1.06 1.06l-3.08-3.08A7 7 0 0 1 2 9Z"
          clipRule="evenodd"
        />
      </svg>
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search characters by name..."
        aria-label="Search characters by name"
        autoComplete="off"
        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-base text-slate-900 shadow-sm placeholder:text-slate-500 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-none dark:placeholder:text-slate-400 dark:focus:border-emerald-400 dark:focus:ring-emerald-500/30"
      />
    </div>
  )
}
