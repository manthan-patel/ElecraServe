import type { Metadata } from "next"
import { notFound } from "next/navigation"

const posts: Record<string, { title: string; body: string }> = {
  "electrical-safety-checklist": {
    title: "Home Electrical Safety Checklist",
    body:
      "Regularly test your RCDs, avoid overloading outlets, and replace damaged cords immediately. " +
      "Hire licensed electricians for inspections and upgrades.",
  },
  "heat-pump-installation-nz": {
    title: "Heat Pump Installation in NZ: What to Expect",
    body:
      "Site assessment, correct sizing, and professional installation ensure performance and longevity. " +
      "Routine servicing keeps systems efficient and quiet.",
  },
  "ev-charger-installation-au": {
    title: "EV Charger Installation in Australia",
    body:
      "Choose appropriate charger type, assess electrical capacity, and ensure compliance with local standards. " +
      "We provide end-to-end installation and testing.",
  },
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = posts[params.slug]
  if (!post) return { title: "Blog | ElectraServe" }
  return { title: `${post.title} | ElectraServe` }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts[params.slug]
  if (!post) return notFound()
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-muted-foreground leading-relaxed">{post.body}</p>
    </main>
  )
}
