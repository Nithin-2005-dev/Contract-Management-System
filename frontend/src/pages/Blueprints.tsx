import { useEffect, useState } from "react"
import {
  getBlueprints,
  createBlueprint
} from "../services/blueprintService"
import type { Blueprint } from "../types/blueprint"
import AlertBanner from "../components/AlertBanner"
import BlueprintCreateForm from "../components/BlueprintCreateForm"
import BlueprintTable from "../components/BlueprintTable"

export default function Blueprints() {
  const [blueprints, setBlueprints] = useState<Blueprint[]>([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState<{
    message: string
    type?: "success" | "error"
  } | null>(null)

  useEffect(() => {
    getBlueprints()
      .then(setBlueprints)
      .catch(err =>
        setAlert({
          message:
            err.message || "Failed to load blueprints",
          type: "error"
        })
      )
      .finally(() => setLoading(false))
  }, [])

  async function handleCreate(
    name: string,
    fields: any[]
  ) {
    if (!name.trim()) {
      setAlert({
        message: "Blueprint name is required",
        type: "error"
      })
      return
    }

    if (fields.length === 0) {
      setAlert({
        message:
          "At least one field is required",
        type: "error"
      })
      return
    }

    try {
      const blueprint = await createBlueprint({
        name,
        fields
      })

      setBlueprints(prev => [...prev, blueprint])
      setAlert({
        message: "Blueprint created successfully",
        type: "success"
      })
    } catch (err: any) {
      setAlert({
        message:
          err.message ||
          "Failed to create blueprint",
        type: "error"
      })
    }
  }

  if (loading) {
    return (
      <div className="p-6 text-sm text-slate-500">
        Loading blueprints…
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <header>
        <h1 className="text-xl font-semibold text-slate-900">
          Blueprints
        </h1>
        <p className="text-sm text-slate-500">
          Define reusable contract templates
        </p>
      </header>

      {alert && (
        <AlertBanner
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      <BlueprintCreateForm
        onCreate={handleCreate}
      />

      <BlueprintTable blueprints={blueprints} />
    </div>
  )
}
