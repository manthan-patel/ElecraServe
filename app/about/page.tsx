import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About Us | ElectraServe",
  description: "Learn about our history, values, certifications, and team serving New Zealand and Australia.",
}

function TeamCard({ name, role, query }: { name: string; role: string; query: string }) {
  return (
    <div className="rounded-lg border p-4">
      <div className="relative aspect-square rounded-md overflow-hidden border mb-3">
        <Image
          alt={`${name}, ${role}`}
          src={`/abstract-geometric-shapes.png?height=400&width=400&query=${encodeURIComponent(query)}`}
          fill
          className="object-cover"
        />
      </div>
      <h3 className="font-semibold">{name}</h3>
      <p className="text-sm text-muted-foreground">{role}</p>
    </div>
  )
}

export default function AboutPage() {
  return (
    <main>
      <div className="bg-sky-50 border-b">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-3xl font-bold">About ElectraServe</h1>
          <p className="text-muted-foreground">Committed to safe, efficient, and reliable electrical solutions.</p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded by master electricians, ElectraServe has grown from a small local team to a trusted provider across
            New Zealand and Australia. Our mission is to deliver compliant, high-quality work with transparent
            communication and a safety-first mindset.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-2">Certifications & Affiliations</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Master Electricians (NZ)</li>
            <li>• Electrical Contractors License (AU)</li>
            <li>• Site Safe, EWRB, Working at Heights</li>
            <li>• HVAC Electrical Accreditation</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <h2 className="text-2xl font-semibold mb-4">Our Team</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <TeamCard
            name="Ava Thompson"
            role="Director / Master Electrician"
            query="Professional portrait electrician director"
          />
          <TeamCard name="Liam Patel" role="Senior Electrical Technician" query="Electrician portrait in uniform" />
          <TeamCard name="Mia Chen" role="Project Manager" query="Project manager portrait construction" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-semibold mb-2">Service Regions</h2>
        <p className="text-muted-foreground mb-4">We serve major regions across New Zealand and Australia.</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold mb-2">New Zealand</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Auckland, Hamilton, Wellington, Christchurch</li>
              <li>• Tauranga, Dunedin, Palmerston North</li>
            </ul>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold mb-2">Australia</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Sydney, Melbourne, Brisbane, Perth</li>
              <li>• Adelaide, Canberra, Gold Coast</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
