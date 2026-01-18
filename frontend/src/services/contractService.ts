import type { Contract } from "../types/contract"
import { apiGet, apiPost, apiPatch } from "./api"

// Fetch all contracts
export function getContracts(): Promise<Contract[]> {
  return apiGet<Contract[]>("/contracts")
}

// Create a new contract from a blueprint
export function createContract(data: {
  name: string
  blueprintId: string
}): Promise<Contract> {
  return apiPost<Contract>("/contracts", data)
}

// Lifecycle transition (CREATED → APPROVED → ...)
export function transitionContract(
  id: string,
  status: string
): Promise<Contract> {
  return apiPost<Contract>(`/contracts/${id}/transition`, { status })
}

// Update a single contract field (PATCH — partial update)
export function updateContractField(
  id: string,
  fieldLabel: string,
  value: any
): Promise<Contract> {
  return apiPatch<Contract>(`/contracts/${id}/fields`, {
    fieldLabel,
    value
  })
}
