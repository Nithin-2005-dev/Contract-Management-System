import { Router, Request, Response } from "express"
import { Blueprint } from "../models/Blueprint"
import { Contract } from "../models/Contract"
import { transitionContract } from "../services/lifecycleServices"

const router = Router()

/**
 * CREATE CONTRACT
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, blueprintId } = req.body

    if (!name || !blueprintId) {
      return res
        .status(400)
        .json({ error: "name and blueprintId required" })
    }

    const blueprint = await Blueprint.findById(blueprintId)
    if (!blueprint) {
      return res
        .status(404)
        .json({ error: "Blueprint not found" })
    }

    const copiedFields = blueprint.fields.map(field => ({
      type: field.type,
      label: field.label,
      position: field.position,
      value: null
    }))

    const contract = await Contract.create({
      name,
      blueprintId,
      fields: copiedFields,
      status: "CREATED"
    })

    res.status(201).json(contract)
  } catch {
    res.status(500).json({
      error: "Failed to create contract"
    })
  }
})

/**
 * GET ALL CONTRACTS
 */
router.get("/", async (_req: Request, res: Response) => {
  try {
    const contracts = await Contract.find()
      .populate("blueprintId", "name")

    res.json(contracts)
  } catch {
    res.status(500).json({
      error: "Failed to fetch contracts"
    })
  }
})

/**
 * GET CONTRACT BY ID
 */
router.get(
  "/:id",
  async (
    req: Request<{ id: string }>,
    res: Response
  ) => {
    try {
      const { id } = req.params

      const contract = await Contract.findById(id)
        .populate("blueprintId", "name")

      if (!contract) {
        return res
          .status(404)
          .json({ error: "Contract not found" })
      }

      res.json(contract)
    } catch {
      res.status(500).json({
        error: "Failed to fetch contract"
      })
    }
  }
)

/**
 * LIFECYCLE TRANSITION
 */
router.post(
  "/:id/transition",
  async (
    req: Request<{ id: string }>,
    res: Response
  ) => {
    try {
      const { status } = req.body
      const { id } = req.params

      if (!status) {
        return res
          .status(400)
          .json({ error: "status is required" })
      }

      const allowedStatuses = [
        "CREATED",
        "APPROVED",
        "SENT",
        "SIGNED",
        "LOCKED",
        "REVOKED"
      ]

      if (!allowedStatuses.includes(status)) {
        return res
          .status(400)
          .json({ error: "Invalid status" })
      }

      const updatedContract = await transitionContract(
        id,
        status
      )

      res.json(updatedContract)
    } catch (error: any) {
      res.status(400).json({
        error: error.message
      })
    }
  }
)

/**
 * UPDATE CONTRACT FIELD
 */
router.patch(
  "/:id/fields",
  async (
    req: Request<{ id: string }>,
    res: Response
  ) => {
    try {
      const { id } = req.params
      const { fieldLabel, value } = req.body

      if (!fieldLabel) {
        return res
          .status(400)
          .json({ error: "fieldLabel is required" })
      }

      const contract = await Contract.findById(id)

      if (!contract) {
        return res
          .status(404)
          .json({ error: "Contract not found" })
      }

      if (contract.status !== "CREATED") {
        return res.status(403).json({
          error: `Contract cannot be edited in ${contract.status} state`
        })
      }

      const field = contract.fields.find(
        (f: any) => f.label === fieldLabel
      )

      if (!field) {
        return res
          .status(404)
          .json({ error: "Field not found" })
      }

      field.value = value
      await contract.save()

      res.json(contract)
    } catch {
      res.status(500).json({
        error: "Failed to update field"
      })
    }
  }
)

/**
 * REVOKE CONTRACT
 */
router.post(
  "/:id/revoke",
  async (
    req: Request<{ id: string }>,
    res: Response
  ) => {
    try {
      const { id } = req.params

      const contract = await Contract.findById(id)

      if (!contract) {
        return res
          .status(404)
          .json({ error: "Contract not found" })
      }

      if (!["CREATED", "SENT"].includes(contract.status)) {
        return res.status(403).json({
          error: `Contract cannot be revoked in ${contract.status} state`
        })
      }

      contract.status = "REVOKED"
      await contract.save()

      res.json(contract)
    } catch {
      res.status(500).json({
        error: "Failed to revoke contract"
      })
    }
  }
)

export default router
