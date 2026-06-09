"use client"

import { usePathname } from "next/navigation"
import { Mail, Phone } from "lucide-react"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function Footer() {
  const pathname = usePathname()
  const hideContact = pathname === "/contact"

  return (
    <footer className="border-t border-[#E8E4DE]/80 bg-[#FBF9F6]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div
          className={`flex flex-col gap-10 ${
            hideContact ? "" : "md:flex-row md:items-start md:justify-between"
          }`}
        >
          <div className="flex flex-col gap-4">
            <span className="font-heading text-2xl font-semibold lowercase text-[#1C1C1C]">
              loop & sun
            </span>
            <p className="max-w-xs text-pretty leading-relaxed text-[#1C1C1C]/60">
              תיקי קרושה סרוגים בעבודת יד, בעיצוב אישי ובאהבה.
            </p>
          </div>

          {!hideContact && (
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-sm font-semibold tracking-widest text-[#1C1C1C] uppercase">
                צרי קשר
              </h3>
              <a
                href="tel:+972500000000"
                className="flex items-center gap-2.5 text-[#1C1C1C]/60 transition-colors duration-300 hover:text-[#C4956A]"
              >
                <Phone className="size-4" />
                050-000-0000
              </a>
              <a
                href="mailto:hello@loopandsun.co.il"
                className="flex items-center gap-2.5 text-[#1C1C1C]/60 transition-colors duration-300 hover:text-[#C4956A]"
              >
                <Mail className="size-4" />
                hello@loopandsun.co.il
              </a>
              <a
                href="https://instagram.com/loopandsun"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-[#1C1C1C]/60 transition-colors duration-300 hover:text-[#C4956A]"
              >
                <InstagramIcon className="size-4" />
                @loopandsun
              </a>
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-[#E8E4DE]/80 pt-8 text-center sm:text-start">
          <p className="text-sm text-[#1C1C1C]/45">
            © {new Date().getFullYear()} loop & sun
          </p>
        </div>
      </div>
    </footer>
  )
}
