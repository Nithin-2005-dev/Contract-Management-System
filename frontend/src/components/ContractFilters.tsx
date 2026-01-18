type Filter = "ALL" | "ACTIVE" | "SIGNED" | "REVOKED"

type Props = {
  value: Filter
  onChange: (value: Filter) => void
}

export default function ContractFilters({
  value,
  onChange
}: Props) {
  const filters: Filter[] = [
    "ALL",
    "ACTIVE",
    "SIGNED",
    "REVOKED"
  ]

  return (
    <div className="flex gap-6 text-sm">
      {filters.map(filter => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={
            value === filter
              ? "text-slate-900 font-medium"
              : "text-slate-500 hover:text-slate-800"
          }
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
