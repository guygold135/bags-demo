import { Mail, Phone } from "lucide-react"
import Link from "next/link"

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

export default function ContactPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block text-xs tracking-[0.2em] text-[#1C1C1C]/45 uppercase">
            צרי קשר
          </span>
          <h1 className="font-heading text-balance text-4xl font-bold text-[#1C1C1C] md:text-5xl">
            נשמח לשמוע ממך
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#1C1C1C]/65">
            יש לך שאלה, רעיון לעיצוב או הזמנה מיוחדת? אנחנו כאן בשבילך.
            נחזור אליך בהקדם האפשרי.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ContactCard
            href="tel:+972500000000"
            icon={<Phone className="size-5" />}
            label="טלפון"
            value="050-000-0000"
          />
          <ContactCard
            href="mailto:hello@loopandsun.co.il"
            icon={<Mail className="size-5" />}
            label="אימייל"
            value="hello@loopandsun.co.il"
          />
          <ContactCard
            href="https://instagram.com/loopandsun"
            icon={<InstagramIcon className="size-5" />}
            label="אינסטגרם"
            value="@loopandsun"
            external
          />
        </div>

        <div className="mx-auto mt-10 max-w-md text-center">
          <p className="text-sm text-[#1C1C1C]/55">
            מעדיפה WhatsApp? עברי ל
            <Link
              href="/custom"
              className="mx-1 font-medium text-[#C4956A] transition-colors hover:text-[#B8875C]"
            >
              סטודיו העיצוב האישי
            </Link>
            ושלחי הודעה מוכנה.
          </p>
        </div>
      </section>
    </main>
  )
}

function ContactCard({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string
  icon: React.ReactNode
  label: string
  value: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noreferrer" }
        : {})}
      className="group flex flex-col items-center gap-4 rounded-2xl border border-[#E8E4DE] bg-white/60 px-8 py-10 text-center transition-all duration-300 hover:border-[#C4956A]/35 hover:bg-white hover:shadow-[0_16px_48px_-12px_rgba(28,28,28,0.08)]"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-[#F0EBE3] text-[#C4956A] transition-colors duration-300 group-hover:bg-[#C4956A]/15">
        {icon}
      </span>
      <div>
        <p className="text-xs tracking-widest text-[#1C1C1C]/45 uppercase">
          {label}
        </p>
        <p className="mt-1 font-medium text-[#1C1C1C]">{value}</p>
      </div>
    </a>
  )
}
