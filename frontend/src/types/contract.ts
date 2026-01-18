export type ContractStatus =
  | "CREATED"
  | "APPROVED"
  | "SENT"
  | "SIGNED"
  | "LOCKED"
  | "REVOKED"

export interface ContractField {
  type: "text" | "date" | "signature" | "checkbox"
  label: string
  position: { x: number; y: number }
  value: any
}

export interface Contract {
  _id: string
  name: string
  status: ContractStatus
  blueprintId: {
    _id: string
    name: string
  }
  fields: ContractField[]
  createdAt: string
}
