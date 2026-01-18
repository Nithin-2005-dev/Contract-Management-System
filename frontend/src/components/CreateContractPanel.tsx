import { useState } from "react"
import type { Blueprint } from "../types/blueprint"

type Props = {
  blueprints: Blueprint[]
  onCreate: (name: string, blueprintId: string) => void
}

export default function CreateContractPanel({
  blueprints,
  onCreate
}: Props) {
  const [name, setName] = useState("")
  const [blueprintId, setBlueprintId] = useState("")

  const canSubmit = name.trim() !== "" && blueprintId !== ""

  return (
    <div className="flex justify-center">
      <section className="w-full max-w-lg bg-white border border-gray-200 rounded-md p-6">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Create contract
            </h2>
            <p className="text-sm text-slate-500">
              Create a new contract from an existing blueprint
            </p>
          </div>

          {/* Contract name */}
          <div className="space-y-1">
            <label className="text-sm text-slate-600">
              Contract name
            </label>
            <input
              className="border border-gray-200 rounded-md px-3 py-2 w-full text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-600"
              placeholder="Employment Agreement"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          {/* Blueprint selector */}
          <div className="space-y-1">
            <label className="text-sm text-slate-600">
              Blueprint
            </label>
            <select
              className="border border-gray-200 rounded-md px-3 py-2 w-full text-sm text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-600"
              value={blueprintId}
              onChange={e => setBlueprintId(e.target.value)}
            >
              <option value="">
                Select a blueprint
              </option>
              {blueprints.map(bp => (
                <option key={bp._id} value={bp._id}>
                  {bp.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-400">
              The blueprint defines the contract structure
            </p>
          </div>

          {/* Action */}
          <div className="pt-2">
            <button
              onClick={() => onCreate(name, blueprintId)}
              disabled={!canSubmit}
              className={`text-sm font-medium px-4 py-2 rounded-md transition-colors ${
                canSubmit
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              Create contract
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
