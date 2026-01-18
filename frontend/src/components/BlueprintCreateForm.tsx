import { useState } from "react"
import type { BlueprintField } from "../types/blueprint"

type Props = {
  onCreate: (
    name: string,
    fields: BlueprintField[]
  ) => Promise<void>
}

export default function BlueprintCreateForm({
  onCreate
}: Props) {
  const [name, setName] = useState("")
  const [fields, setFields] = useState<BlueprintField[]>([])

  const [fieldLabel, setFieldLabel] = useState("")
  const [fieldType, setFieldType] = useState<
    "text" | "date" | "signature" | "checkbox"
  >("text")

  function addField() {
    if (!fieldLabel.trim()) return

    setFields(prev => [
      ...prev,
      {
        label: fieldLabel,
        type: fieldType,
        position: {
          x: 0,
          y: prev.length * 40
        }
      }
    ])

    setFieldLabel("")
    setFieldType("text")
  }

  async function handleSubmit() {
    await onCreate(name, fields)
    setName("")
    setFields([])
  }

  return (
    <section className="bg-white border border-gray-200 rounded-md p-6 space-y-6">
      <h2 className="text-sm font-semibold text-slate-900">
        Create Blueprint
      </h2>

      {/* Blueprint name */}
      <div className="space-y-1">
        <label className="text-sm text-slate-600">
          Blueprint name
        </label>
        <input
          className="border border-gray-200 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
          placeholder="Employment Agreement"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>

      {/* Add field */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
        <div className="space-y-1">
          <label className="text-sm text-slate-600">
            Field label
          </label>
          <input
            className="border border-gray-200 rounded-md px-3 py-2 w-full text-sm"
            value={fieldLabel}
            onChange={e =>
              setFieldLabel(e.target.value)
            }
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-slate-600">
            Field type
          </label>
          <select
            className="border border-gray-200 rounded-md px-3 py-2 w-full text-sm"
            value={fieldType}
            onChange={e =>
              setFieldType(e.target.value as any)
            }
          >
            <option value="text">Text</option>
            <option value="date">Date</option>
            <option value="signature">
              Signature
            </option>
            <option value="checkbox">
              Checkbox
            </option>
          </select>
        </div>

        <button
          onClick={addField}
          className="border border-gray-200 rounded-md px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
        >
          Add field
        </button>
      </div>

      {/* Field preview */}
      {fields.length > 0 && (
        <div className="border border-gray-200 rounded-md p-4">
          <p className="text-sm font-medium text-slate-700 mb-2">
            Fields
          </p>
          <ul className="space-y-1 text-sm text-slate-600">
            {fields.map((f, i) => (
              <li key={i}>
                {f.label} · {f.type}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-md hover:bg-blue-700"
      >
        Create blueprint
      </button>
    </section>
  )
}
