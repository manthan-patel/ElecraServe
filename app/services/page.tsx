import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Services | ElectraServe",
  description:
    "Residential, commercial, and industrial electrical services across NZ & AU: wiring, lighting, switchboards, data cabling, HVAC, EV chargers.",
}

type Item = { title: string; desc: string }
function Section({
  id,
  title,
  items,
}: {
  id: string
  title: string
  items: Item[]
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="text-xl md:text-2xl font-semibold mb-3">{title}</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
        {items.map((it) => (
          <li key={it.title} className="h-full">
            <Card className="h-full">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{it.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">{it.desc}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function ServicesPage() {
  return (
    <main>
      <div className="bg-sky-50 border-b">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-3xl font-bold">Our Services</h1>
          <p className="text-muted-foreground">
            Professional electrical solutions tailored to homes, businesses, and industry.
          </p>
        </div>
      </div>

      <Section
        id="residential"
        title="Residential Services"
        items={[
          {
            title: "New Build House Wiring",
            desc: "Full wiring for new residential builds with code compliance and inspections.",
          },
          {
            title: "Lighting & PowerPoint Installations",
            desc: "LED upgrades, feature lighting, and safe power outlet additions.",
          },
          {
            title: "Switchboard Upgrades",
            desc: "Modernize switchboards for safety and capacity with RCD protection.",
          },
          { title: "Home Ventilation Systems", desc: "Healthy home ventilation installs and maintenance." },
          {
            title: "Heat Pump Installation & Service",
            desc: "Energy-efficient heating/cooling systems with certified installs.",
          },
        ]}
      />

      <Section
        id="commercial"
        title="Commercial Services"
        items={[
          { title: "Switchboard Upgrades", desc: "Capacity upgrades, safety compliance, and labeling." },
          {
            title: "Lighting & PowerPoint Installations",
            desc: "Fit-outs, office lighting, and energy-efficient solutions.",
          },
          { title: "Data Networking & Cabling", desc: "Structured cabling, patch panels, and network testing." },
          { title: "Commercial HVAC Systems", desc: "HVAC electrical installs and control systems." },
        ]}
      />

      <Section
        id="industrial"
        title="Industrial Services"
        items={[
          { title: "Industrial Wiring & Upgrades", desc: "Heavy-duty wiring, MCCs, and plant upgrades." },
          { title: "Data Networking & Cabling", desc: "Industrial-grade cabling and network infrastructure." },
          { title: "EV Charger Installations", desc: "Design and install EV charging for fleets and facilities." },
          { title: "Industrial Heat Pump Systems", desc: "Large-scale heat pump installs with control integration." },
        ]}
      />
    </main>
  )
}
