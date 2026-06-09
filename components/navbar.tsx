"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "קולקציה", href: "/collection" },
  { label: "עיצוב אישי", href: "/custom" },
  { label: "צרי קשר", href: "/contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E4DE]/80 bg-[#FBF9F6]/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-heading text-2xl font-semibold tracking-tight text-[#1C1C1C] lowercase transition-opacity duration-300 hover:opacity-70"
        >
          loop & sun
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors duration-300 ${
                    active
                      ? "text-[#C4956A] font-medium"
                      : "text-[#1C1C1C]/75 hover:text-[#C4956A]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center justify-center rounded-md p-1.5 text-[#1C1C1C] transition-colors hover:text-[#C4956A] md:hidden"
          aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-[#E8E4DE]/80 transition-all duration-300 md:hidden ${
          open ? "max-h-56" : "max-h-0 border-t-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2 py-3 text-base transition-colors ${
                    active
                      ? "bg-[#F0EBE3] text-[#C4956A] font-medium"
                      : "text-[#1C1C1C]/75 hover:bg-[#F0EBE3] hover:text-[#C4956A]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </header>
  )
}
