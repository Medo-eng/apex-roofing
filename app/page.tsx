import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustBadges } from "@/components/trust-badges"
import { Services } from "@/components/services"
import { InspectionForm } from "@/components/inspection-form"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <Services />
        <InspectionForm />
      </main>
      <Footer />
    </div>
  )
}
