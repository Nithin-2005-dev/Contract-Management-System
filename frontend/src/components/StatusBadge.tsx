import type { ContractStatus } from "../types/contract"

const STATUS_STYLES: Record<ContractStatus, string> = {
  CREATED: "bg-gray-200 text-gray-800",
  APPROVED: "bg-blue-200 text-blue-800",
  SENT: "bg-yellow-200 text-yellow-800",
  SIGNED: "bg-green-200 text-green-800",
  LOCKED: "bg-green-700 text-white",
  REVOKED: "bg-red-200 text-red-800"
}

export default function StatusBadge({
  status
}: {
  status: ContractStatus
}) {
  return (
    <span
      className={`px-2 py-1 rounded text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  )
}
