import type { Metadata } from "next"
import ContactPageClient from "./contact-page-client"

export const metadata: Metadata = {
  title: "Contact Us | ElectraServe",
  description: "Reach out directly to Manthan Patel for quick assistance. Serving NZ and AU.",
}

export default function ContactPage() {
  return (
    <main>
      <div className="bg-sky-50 border-b">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-3xl font-bold">Contact Us</h1>
          <p className="text-muted-foreground">Reach out directly to Manthan Patel for quick assistance.</p>
        </div>
      </div>
      <ContactPageClient />
    </main>
  )
}
