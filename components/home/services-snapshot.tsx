import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Factory, Building2 } from "lucide-react"
import Link from "next/link"

export function ServicesSnapshot() {
  const items = [
    {
      href: "/services#residential",
      title: "Residential",
      icon: Home,
      desc: "New builds, lighting, power points, heat pumps.",
    },
    {
      href: "/services#commercial",
      title: "Commercial",
      icon: Building2,
      desc: "Switchboards, data cabling, lighting, HVAC.",
    },
    {
      href: "/services#industrial",
      title: "Industrial",
      icon: Factory,
      desc: "Upgrades, EV chargers, networking, heat pumps.",
    },
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-2xl md:text-3xl font-semibold text-balance mb-6">Electrical Services for Every Need</h2>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map(({ href, title, icon: Icon, desc }) => (
          <Link key={href} href={href} className="group block h-full">
            <Card className="h-full transition-transform group-hover:-translate-y-0.5">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="h-10 w-10 rounded bg-sky-50 text-sky-700 flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-base">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
