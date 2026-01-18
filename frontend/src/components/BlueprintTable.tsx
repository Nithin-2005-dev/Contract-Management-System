import type { Blueprint } from "../types/blueprint"

type Props = {
  blueprints: Blueprint[]
}

export default function BlueprintTable({
  blueprints
}: Props) {
  return (
    <section className="bg-white border border-gray-200 rounded-md">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-slate-900">
          Existing blueprints
        </h2>
      </div>

      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="p-3 text-left font-medium">
              Name
            </th>
            <th className="p-3 text-left font-medium">
              Fields
            </th>
          </tr>
        </thead>
        <tbody>
          {blueprints.map(bp => (
            <tr
              key={bp._id}
              className="border-t border-gray-200"
            >
              <td className="p-3 text-slate-900">
                {bp.name}
              </td>
              <td className="p-3 text-slate-600">
                {bp.fields.length}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
