import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-20 grid gap-8 md:grid-cols-2 items-center">
        <div className="space-y-6">
          <h1 className="text-3xl md:text-5xl font-bold text-balance">
            Reliable Electrical Services Across New Zealand & Australia
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Certified electricians for residential, commercial, and industrial installations. On-time, compliant, and
            safety-first.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="bg-sky-600 hover:bg-sky-700">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
          <ul className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
            <li>• Licensed & insured</li>
            <li>• Master Electricians</li>
            <li>• Warranty on workmanship</li>
            <li>• 24/7 emergency support</li>
          </ul>
        </div>
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden border">
          <Image
            alt="Electricians working on a commercial switchboard safely"
            src="/electricians-working-on-commercial-switchboard.jpg"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
