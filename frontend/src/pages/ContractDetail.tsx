import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

import type { Contract } from "../types/contract"
import { apiGet } from "../services/api"
import { updateContractField } from "../services/contractService"

import StatusBadge from "../components/StatusBadge"
import AlertBanner from "../components/AlertBanner"

export default function ContractDetail() {
  const { id } = useParams<{ id: string }>()
  const [contract, setContract] = useState<Contract | null>(null)

  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [savingField, setSavingField] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    apiGet<Contract>(`/contracts/${id}`)
      .then(setContract)
      .catch(err => setError(err.message))
  }, [id])

  async function handleSave(fieldLabel: string, value: any) {
    if (!id) return

    try {
      setSavingField(fieldLabel)
      setSuccess(null)

      const updated = await updateContractField(
        id,
        fieldLabel,
        value
      )

      setContract(updated)
      setSuccess(`“${fieldLabel}” saved successfully`)
    } catch (err: any) {
      setError(err.message || "Failed to save field")
    } finally {
      setSavingField(null)
    }
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <AlertBanner
          message={error}
          type="error"
          onClose={() => setError(null)}
        />
      </div>
    )
  }

  if (!contract) {
    return (
      <div className="p-6 text-sm text-slate-500">
        Loading contract…
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      {/* Header */}
      <header>
        <h1 className="text-xl font-semibold text-slate-900">
          {contract.name}
        </h1>
        <div className="mt-1">
          <StatusBadge status={contract.status} />
        </div>
      </header>

      {/* Alerts */}
      {success && (
        <AlertBanner
          message={success}
          type="success"
          onClose={() => setSuccess(null)}
        />
      )}

      {/* Fields */}
      <section className="bg-white border border-gray-200 rounded-md p-6 space-y-6">
        <h2 className="text-sm font-semibold text-slate-900">
          Contract fields
        </h2>

        {contract.fields.map(field => {
          const isEditable =
            contract.status === "CREATED"
          const isSaving =
            savingField === field.label

          return (
            <div
              key={field.label}
              className="flex items-end gap-4"
            >
              {/* Input */}
              <div className="flex-1 space-y-1">
                <label className="text-sm text-slate-600">
                  {field.label}
                </label>
                <input
                  className="border border-gray-200 rounded-md px-3 py-2 w-full text-sm text-slate-900 disabled:bg-slate-50 disabled:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  disabled={!isEditable}
                  value={field.value ?? ""}
                  onChange={e => {
                    const newValue = e.target.value
                    setSuccess(null)

                    setContract(prev =>
                      prev
                        ? {
                            ...prev,
                            fields: prev.fields.map(f =>
                              f.label ===
                              field.label
                                ? {
                                    ...f,
                                    value: newValue
                                  }
                                : f
                            )
                          }
                        : prev
                    )
                  }}
                />
              </div>

              {/* Action */}
              {isEditable && (
                <button
                  onClick={() =>
                    handleSave(
                      field.label,
                      field.value
                    )
                  }
                  disabled={isSaving}
                  className={`text-sm px-3 py-2 rounded-md border ${
                    isSaving
                      ? "border-gray-200 text-slate-400 cursor-not-allowed"
                      : "border-blue-600 text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  {isSaving ? "Saving…" : "Save"}
                </button>
              )}
            </div>
          )
        })}
      </section>
    </div>
  )
}
