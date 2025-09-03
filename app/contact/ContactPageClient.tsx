"use client"

import { MapEmbed } from "@/components/contact/map-embed"

export default function ContactPageClient() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Get in touch</h2>
          <div className="rounded-lg border p-6 bg-muted/10">
            <p className="text-sm">
              <span className="font-medium">Name:</span> Manthan Patel
            </p>
            <p className="text-sm">
              <span className="font-medium">Phone:</span>{" "}
              <a className="text-primary underline underline-offset-4" href="tel:+910123456789">
                +910123456789
              </a>
            </p>
            <p className="text-sm">
              <span className="font-medium">Email:</span>{" "}
              <a className="text-primary underline underline-offset-4" href="mailto:testbymanthan@gmail.com">
                testbymanthan@gmail.com
              </a>
            </p>
            <p className="text-sm mt-4 text-muted-foreground">
              I’m here to help with quick estimates, bookings, and any questions. Call or email anytime and I’ll get
              back to you promptly.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3">Our Service Areas</h2>
          <MapEmbed />
        </div>
      </section>
    </main>
  )
}
