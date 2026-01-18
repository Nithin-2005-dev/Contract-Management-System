import { Link } from "react-router-dom"
import type { Contract } from "../types/contract"
import ContractActions from "./ContractActions"
import StatusBadge from "./StatusBadge"

type Props = {
  contracts: Contract[]
  onUpdated: (contract: Contract) => void
  onActionComplete: (
    message: string,
    type?: "success" | "error"
  ) => void
}

export default function ContractsTable({
  contracts,
  onUpdated,
  onActionComplete
}: Props) {
  return (
    <section className="bg-white border border-gray-200 rounded-md">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="p-3 text-left font-medium">
              Contract
            </th>
            <th className="p-3 text-left font-medium">
              Blueprint
            </th>
            <th className="p-3 text-left font-medium">
              Status
            </th>
            <th className="p-3 text-left font-medium">
              Created
            </th>
            <th className="p-3 text-left font-medium">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {contracts.map(contract => (
            <tr
              key={contract._id}
              className="border-t border-gray-200"
            >
              <td className="p-3">
                <Link
                  to={`/contracts/${contract._id}`}
                  className="text-slate-900 hover:underline"
                >
                  {contract.name}
                </Link>
              </td>

              <td className="p-3 text-slate-600">
                {contract.blueprintId?.name || "—"}
              </td>

              <td className="p-3">
                <StatusBadge status={contract.status} />
              </td>

              <td className="p-3 text-slate-600">
                {new Date(
                  contract.createdAt
                ).toLocaleDateString()}
              </td>

              <td className="p-3">
                <ContractActions
                  contract={contract}
                  onUpdated={onUpdated}
                  onActionComplete={onActionComplete}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
