import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Blog & Tips | ElectraServe",
  description: "Electrical safety tips, energy efficiency, EV charging, smart home insights, and industry updates.",
}

const posts = [
  {
    slug: "electrical-safety-checklist",
    title: "Home Electrical Safety Checklist",
    excerpt: "Simple steps to reduce risk and ensure your home meets current safety standards.",
    tags: ["Safety", "Residential"],
  },
  {
    slug: "heat-pump-installation-nz",
    title: "Heat Pump Installation in NZ: What to Expect",
    excerpt: "From sizing to placement—how we ensure an efficient, quiet system for your home.",
    tags: ["Heat Pumps", "NZ"],
  },
  {
    slug: "ev-charger-installation-au",
    title: "EV Charger Installation in Australia",
    excerpt: "Choosing the right charger, site assessment basics, and compliance considerations.",
    tags: ["EV", "Australia"],
  },
]

export default function BlogPage() {
  return (
    <main>
      <div className="bg-sky-50 border-b">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-3xl font-bold">Blog & Tips</h1>
          <p className="text-muted-foreground">Safety, efficiency, new tech, and regulatory updates.</p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-4 md:grid-cols-3">
        {posts.map((p) => (
          <Card key={p.slug} className="h-full">
            <CardHeader>
              <CardTitle className="text-base">{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs rounded bg-amber-100 text-amber-900 px-2 py-0.5">
                    {t}
                  </span>
                ))}
              </div>
              <Link href={`/blog/${p.slug}`} className="text-sky-700 hover:underline text-sm">
                Read more →
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}
