import type { ContractStatus } from "../types/contract"

export const ACTIONS_BY_STATUS: Record<
  ContractStatus,
  { label: string; nextStatus: ContractStatus }[]
> = {
  CREATED: [
    { label: "Approve", nextStatus: "APPROVED" },
    { label: "Revoke", nextStatus: "REVOKED" }
  ],
  APPROVED: [
    { label: "Send", nextStatus: "SENT" }
  ],
  SENT: [
    { label: "Sign", nextStatus: "SIGNED" },
    { label: "Revoke", nextStatus: "REVOKED" }
  ],
  SIGNED: [
    { label: "Lock", nextStatus: "LOCKED" }
  ],
  LOCKED: [],
  REVOKED: []
}
