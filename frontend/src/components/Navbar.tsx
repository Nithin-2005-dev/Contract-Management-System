import { NavLink } from "react-router-dom"

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <span className="text-sm font-semibold tracking-tight text-slate-900">
          Contract Manager
        </span>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          {[
            { to: "/dashboard", label: "Dashboard" },
            { to: "/blueprints", label: "Blueprints" },
            { to: "/contracts", label: "Contracts" }
          ].map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  "relative text-sm font-medium transition-colors",
                  isActive
                    ? "text-slate-900"
                    : "text-slate-500 hover:text-slate-800"
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
