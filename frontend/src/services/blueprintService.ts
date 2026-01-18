import { apiGet, apiPost } from "./api"
import type { Blueprint } from "../types/blueprint"

export function getBlueprints() {
  return apiGet<Blueprint[]>("/blueprints")
}

export function createBlueprint(data: {
  name: string
  fields: any[]
}) {
  return apiPost<Blueprint>("/blueprints", data)
}
