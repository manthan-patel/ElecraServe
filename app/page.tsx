import type { Metadata } from "next"
import { Hero } from "@/components/home/hero"
import { ServicesSnapshot } from "@/components/home/services-snapshot"
import { Testimonials } from "@/components/home/testimonials"
import { CtaBanner } from "@/components/shared/cta-banner"

export const metadata: Metadata = {
  title: "Electrical Services in New Zealand & Australia | ElectraServe",
  description:
    "Certified residential, commercial, and industrial electrical services across NZ & AU. Switchboard upgrades, wiring, lighting, data cabling, heat pumps, EV chargers.",
  keywords: [
    "electrical services New Zealand",
    "electrician Australia",
    "residential electrical wiring",
    "heat pump installation NZ",
    "EV charger installation Australia",
  ],
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ServicesSnapshot />
      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-2">Why Choose Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            We prioritize safety, compliance, and clear communication. Our team is fully licensed and insured,
            delivering reliable results on time and within budget.
          </p>
        </div>
        <div className="rounded-lg border p-4 bg-card">
          <h3 className="font-semibold mb-2">Certifications</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Master Electricians (NZ)</li>
            <li>• Electrical Contractors License (AU)</li>
            <li>• Site Safe & Working at Heights</li>
          </ul>
        </div>
      </section>
      <Testimonials />
      <CtaBanner />
    </main>
  )
}
