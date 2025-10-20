"use client"
import { ReactNode, useState } from "react"
import { Button } from "@/components/ui/button"

type Props = {
  children: ReactNode
}

export default function SidebarLayout({ children }: Props) {
  const [activePage, setActivePage] = useState("Dashboard")

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 flex flex-col">
        <h2 className="text-lg font-bold mb-6">Menu</h2>
        <Button
          className="mb-2 w-full"
          variant={activePage === "Dashboard" ? "default" : "ghost"}
          onClick={() => setActivePage("Dashboard")}
        >
          Dashboard
        </Button>
        <Button
          className="mb-2 w-full"
          variant={activePage === "Submit Incident" ? "default" : "ghost"}
          onClick={() => setActivePage("Submit Incident")}
        >
          Submit Incident
        </Button>
        <Button
          className="mb-2 w-full"
          variant={activePage === "Reports" ? "default" : "ghost"}
          onClick={() => setActivePage("Reports")}
        >
          Reports
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}

