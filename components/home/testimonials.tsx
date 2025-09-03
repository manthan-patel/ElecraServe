import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Testimonials() {
  const testimonials = [
    { name: "Amelia, Auckland", quote: "Prompt, professional, and the workmanship was top-notch." },
    { name: "Ben, Sydney", quote: "They upgraded our switchboard with minimal downtime. Highly recommend." },
    { name: "Tiana, Wellington", quote: "Quick install of our heat pump and very tidy finish." },
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-balance">Trusted by Homeowners and Businesses</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.name} className="h-full">
            <CardHeader>
              <CardTitle className="text-base">{t.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {"“"}
                {t.quote}
                {"”"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
