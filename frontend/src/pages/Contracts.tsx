import { useEffect, useState } from "react"

import type { Contract } from "../types/contract"
import type { Blueprint } from "../types/blueprint"

import {
  getContracts,
  createContract
} from "../services/contractService"
import { getBlueprints } from "../services/blueprintService"

import AlertBanner from "../components/AlertBanner"
import CreateContractPanel from "../components/CreateContractPanel"
import ContractFilters from "../components/ContractFilters"
import ContractsTable from "../components/ContractTable"

type Filter = "ALL" | "ACTIVE" | "SIGNED" | "REVOKED"

export default function Contracts() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [blueprints, setBlueprints] = useState<Blueprint[]>([])
  const [loading, setLoading] = useState(true)

  // page-level error (initial load)
  const [error, setError] = useState<string | null>(null)

  // action-level alerts (create / approve / send / sign)
  const [alert, setAlert] = useState<{
    message: string
    type?: "error" | "success"
  } | null>(null)

  const [showCreate, setShowCreate] = useState(false)
  const [filter, setFilter] = useState<Filter>("ALL")

  useEffect(() => {
    Promise.all([getContracts(), getBlueprints()])
      .then(([contractsData, blueprintsData]) => {
        setContracts(contractsData)
        setBlueprints(blueprintsData)
      })
      .catch(err => {
        setError(
          err.message || "Failed to load contracts"
        )
      })
      .finally(() => setLoading(false))
  }, [])

  const filteredContracts = contracts.filter(contract => {
    if (filter === "ALL") return true
    if (filter === "ACTIVE") {
      return ["CREATED", "APPROVED", "SENT"].includes(
        contract.status
      )
    }
    if (filter === "SIGNED") {
      return ["SIGNED", "LOCKED"].includes(
        contract.status
      )
    }
    if (filter === "REVOKED") {
      return contract.status === "REVOKED"
    }
    return true
  })

  if (loading) {
    return (
      <div className="p-6 text-sm text-slate-500">
        Loading contracts…
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Contracts
          </h1>
          <p className="text-sm text-slate-500">
            Manage and track contract lifecycle
          </p>
        </div>

        <button
          onClick={() => setShowCreate(!showCreate)}
          className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Create contract
        </button>
      </header>

      {/* PAGE ERROR */}
      {error && (
        <AlertBanner
          message={error}
          type="error"
          onClose={() => setError(null)}
        />
      )}

      {/* ACTION ALERT */}
      {alert && (
        <AlertBanner
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      {/* CREATE CONTRACT */}
      {showCreate && (
        <CreateContractPanel
          blueprints={blueprints}
          onCreate={async (name, blueprintId) => {
            try {
              const created = await createContract({
                name,
                blueprintId
              })

              setContracts(prev => [
                ...prev,
                created
              ])
              setShowCreate(false)

              setAlert({
                message:
                  "Contract created successfully",
                type: "success"
              })
            } catch (err: any) {
              setAlert({
                message:
                  err.message ||
                  "Failed to create contract",
                type: "error"
              })
            }
          }}
        />
      )}

      {/* FILTERS */}
      <ContractFilters
        value={filter}
        onChange={setFilter}
      />

      {/* TABLE */}
      <ContractsTable
        contracts={filteredContracts}
        onUpdated={(updated: Contract) =>
          setContracts(prev =>
            prev.map(c =>
              c._id === updated._id
                ? updated
                : c
            )
          )
        }
        onActionComplete={(message, type) =>
          setAlert({
            message,
            type
          })
        }
      />
    </div>
  )
}
