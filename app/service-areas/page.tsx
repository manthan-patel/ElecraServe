import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Service Areas | ElectraServe",
  description: "Find electrical services near you in New Zealand and Australia.",
}

const areas = [
  {
    region: "New Zealand — North Island",
    cities: ["Auckland", "Hamilton", "Tauranga", "Wellington"],
    note: "Same-week bookings in major centers.",
  },
  {
    region: "New Zealand — South Island",
    cities: ["Christchurch", "Dunedin"],
    note: "Coverage expanding—contact us for availability.",
  },
  {
    region: "Australia — East Coast",
    cities: ["Sydney", "Melbourne", "Brisbane", "Gold Coast"],
    note: "Full commercial and residential services.",
  },
  { region: "Australia — West Coast", cities: ["Perth"], note: "Call for industrial availability and scheduling." },
]

export default function ServiceAreasPage() {
  return (
    <main>
      <div className="bg-sky-50 border-b">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-3xl font-bold">Service Areas</h1>
          <p className="text-muted-foreground">Local teams across NZ & AU. See if we serve your area.</p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-4 md:grid-cols-2">
        {areas.map((a) => (
          <Card key={a.region} className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">{a.region}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-2">
                <span className="font-medium">Cities:</span> {a.cities.join(", ")}
              </p>
              <p className="text-sm text-muted-foreground">{a.note}</p>
              <div className="mt-4">
                <Link href="/contact" className="text-sky-700 hover:underline">
                  Contact Us →
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}
