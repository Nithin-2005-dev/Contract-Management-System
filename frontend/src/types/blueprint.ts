export interface BlueprintField {
  type: "text" | "date" | "signature" | "checkbox"
  label: string
  position: { x: number; y: number }
}

export interface Blueprint {
  _id: string
  name: string
  fields: BlueprintField[]
}
