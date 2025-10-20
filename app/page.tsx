// frontend/app/page.tsx
import Hero from "@/components/landing/Hero"
import Features from "@/components/landing/Features"
import Workflow from "@/components/landing/Workflow"
import DashboardPreview from "@/components/landing/DashboardPreview"
import AuthModal from "@/components/auth/AuthModal"



export const metadata = {
  title: "City Issue Reporter",
  description: "Report municipal issues quickly — streamlined reporting, real-time tracking, and transparent resolution.",
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[color:var(--color-background)] text-[color:var(--color-text)]">
      <Hero />
      <Features />
      <Workflow />
      <DashboardPreview />
    </main>
  )
}

