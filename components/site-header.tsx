"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu } from "lucide-react"

export function SiteHeader() {
  const pathname = usePathname()

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={cn(
        "px-3 py-2 rounded-md text-sm font-medium transition-colors",
        pathname === href ? "text-sky-700" : "text-foreground/80 hover:text-foreground",
      )}
      aria-current={pathname === href ? "page" : undefined}
    >
      {label}
    </Link>
  )

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="ElectraServe home">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-sky-600 text-white font-bold">
            ES
          </span>
          <span className="font-semibold text-base">ElectraServe</span>
          <span className="sr-only">{"ElectraServe — Electrical Services in New Zealand and Australia"}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <NavLink href="/" label="Home" />
          <NavLink href="/services" label="Services" />
          <NavLink href="/service-areas" label="Service Areas" />
          <NavLink href="/about" label="About" />
          <NavLink href="/blog" label="Blog & Tips" />
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {/* Removed Request a Callback */}
          {/* Keep a single primary action linking to contact */}
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/contact" aria-label="Contact Us">
              Contact Us
            </Link>
          </Button>
        </div>

        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Open Menu" className="p-2 rounded-md border">
              <Menu className="h-5 w-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/">Home</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/services">Services</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/service-areas">Service Areas</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/about">About</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/blog">Blog & Tips</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/contact">Contact Us</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
