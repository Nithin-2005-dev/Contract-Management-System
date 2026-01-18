import { Router, Request, Response } from "express"
import { Blueprint } from "../models/Blueprint"

const router = Router()

/**
 * CREATE BLUEPRINT
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, fields } = req.body

    if (!name || !Array.isArray(fields)) {
      return res.status(400).json({
        error: "name and fields are required"
      })
    }

    const blueprint = await Blueprint.create({
      name,
      fields
    })

    res.status(201).json(blueprint)
  } catch {
    res.status(400).json({
      error: "Invalid blueprint data"
    })
  }
})

/**
 * GET ALL BLUEPRINTS
 */
router.get("/", async (_req: Request, res: Response) => {
  try {
    const blueprints = await Blueprint.find()
    res.json(blueprints)
  } catch {
    res.status(500).json({
      error: "Failed to fetch blueprints"
    })
  }
})

export default router
