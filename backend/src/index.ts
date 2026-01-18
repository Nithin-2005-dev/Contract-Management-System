import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./config/db"
import blueprintRoutes from "./routes/blueprints"
import contractRoutes from "./routes/contracts"
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

connectDB()

app.use("/api/blueprints", blueprintRoutes)

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" })
})

app.use("/api/contracts", contractRoutes)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`)
})
