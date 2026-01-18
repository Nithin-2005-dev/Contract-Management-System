import { Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Blueprints from "./pages/Blueprints"
import Contracts from "./pages/Contracts"
import Navbar from "./components/Navbar"
import ContractDetail from "./pages/ContractDetail"

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar/>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blueprints" element={<Blueprints />} />
        <Route path="/contracts" element={<Contracts />} />
        <Route path="/contracts/:id" element={<ContractDetail />} />

      </Routes>
    </div>
  )
}

export default App
