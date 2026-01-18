import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getContracts } from "../services/contractService"
import type { Contract } from "../types/contract"

export default function Dashboard() {
  const [contracts, setContracts] = useState<Contract[]>([])

  useEffect(() => {
    getContracts().then(setContracts)
  }, [])

  const total = contracts.length
  const active = contracts.filter(c =>
    ["CREATED", "APPROVED", "SENT"].includes(c.status)
  ).length
  const signed = contracts.filter(c =>
    ["SIGNED", "LOCKED"].includes(c.status)
  ).length

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-xl font-semibold text-slate-900">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500">
          Overview of contract activity
        </p>
      </header>

      {/* Metrics */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Contracts", value: total },
          { label: "Active Contracts", value: active },
          { label: "Signed Contracts", value: signed }
        ].map(item => (
          <div
            key={item.label}
            className="bg-white border border-gray-200 rounded-md p-5"
          >
            <p className="text-sm text-slate-500">
              {item.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* Recent */}
      <section className="bg-white border border-gray-200 rounded-md">
        <div className="px-5 py-4 border-b border-gray-200 flex justify-between">
          <h2 className="text-sm font-semibold text-slate-900">
            Recent Contracts
          </h2>
          <Link
            to="/contracts"
            className="text-sm text-blue-600"
          >
            View all
          </Link>
        </div>

        {contracts.length === 0 ? (
          <div className="p-5 text-sm text-slate-500">
            No contracts created yet.
          </div>
        ) : (
          <ul className="divide-y">
            {contracts.slice(0, 5).map(c => (
              <li key={c._id} className="px-5 py-3">
                <Link
                  to={`/contracts/${c._id}`}
                  className="text-sm text-slate-900 hover:underline"
                >
                  {c.name}
                </Link>
                <p className="text-xs text-slate-500">
                  Created on{" "}
                  {new Date(c.createdAt).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
