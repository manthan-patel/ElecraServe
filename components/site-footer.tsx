import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-4">
        <div className="space-y-2">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded bg-sky-600 text-white font-bold">
            ES
          </div>
          <p className="text-sm text-muted-foreground">Reliable electrical services across New Zealand & Australia.</p>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="hover:text-foreground" href="/services#residential">
                Residential
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/services#commercial">
                Commercial
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/services#industrial">
                Industrial
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="hover:text-foreground" href="/about">
                About Us
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/service-areas">
                Service Areas
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/blog">
                Blog & Tips
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-muted-foreground">New Zealand: +64 9 123 4567</p>
          <p className="text-muted-foreground">Australia: +61 2 9876 5432</p>
          <p className="text-muted-foreground mt-2">support@electraserve.co</p>
          <p className="text-muted-foreground mt-2">Mon–Fri, 8:00–18:00</p>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground flex items-center justify-between">
          <p>
            {"© "}
            {new Date().getFullYear()}
            {" ElectraServe. All rights reserved."}
          </p>
          <div className="flex gap-3">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
