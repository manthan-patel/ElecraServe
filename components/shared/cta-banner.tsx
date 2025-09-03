import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-lg border bg-sky-50 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-balance">Need a certified electrician?</h3>
          <p className="text-muted-foreground">Request a free quote and we’ll get back to you within 1 business day.</p>
        </div>
        <div className="flex gap-3">
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/contact">Contact Us</Link>
          </Button>
          {/* Removed Request a Callback button */}
        </div>
      </div>
    </section>
  )
}
