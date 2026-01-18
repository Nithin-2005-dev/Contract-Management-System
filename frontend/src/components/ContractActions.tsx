import type { Contract } from "../types/contract"
import { ACTIONS_BY_STATUS } from "../utils/lifecycle"
import { transitionContract } from "../services/contractService"

interface Props {
  contract: Contract
  onUpdated: (contract: Contract) => void
  onActionComplete: (
    message: string,
    type?: "success" | "error"
  ) => void
}

export default function ContractActions({
  contract,
  onUpdated,
  onActionComplete
}: Props) {
  const actions = ACTIONS_BY_STATUS[contract.status]

  if (!actions.length) return null

  async function handleAction(
    label: string,
    nextStatus: string
  ) {
    try {
      const updated = await transitionContract(
        contract._id,
        nextStatus
      )

      onUpdated(updated)

      onActionComplete(
        `${label} successful`,
        "success"
      )
    } catch (err: any) {
      onActionComplete(
        err.message || "Action failed",
        "error"
      )
    }
  }

  return (
    <div className="flex gap-2">
      {actions.map(action => (
        <button
          key={action.label}
          onClick={() =>
            handleAction(
              action.label,
              action.nextStatus
            )
          }
          className="px-3 py-1 text-sm border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50"
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}
