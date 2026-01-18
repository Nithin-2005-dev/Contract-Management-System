export const allowedTransitions: Record<string, string[]> = {
  CREATED: ["APPROVED", "REVOKED"],
  APPROVED: ["SENT"],
  SENT: ["SIGNED", "REVOKED"],
  SIGNED: ["LOCKED"],
  LOCKED: [],
  REVOKED: []
}
import { Contract } from "../models/Contract"

export async function transitionContract(
  contractId: string,
  nextStatus: string
) {
  const contract = await Contract.findById(contractId)

  if (!contract) {
    throw new Error("Contract not found")
  }

  const currentStatus = contract.status
  const allowed = allowedTransitions[currentStatus]

  if (!allowed.includes(nextStatus)) {
    throw new Error(
      `Invalid transition from ${currentStatus} to ${nextStatus}`
    )
  }

  contract.status = nextStatus
  await contract.save()

  return contract
}
