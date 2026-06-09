"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Check } from "lucide-react"

const SIZES = ["Mini", "Medium", "Maxi"] as const
const STRAPS = ["רצועת כתף סרוגה", "ידיות אחיזה קצרות"] as const

const COLORS = [
  { label: "שמנת", swatch: "bg-[#F5F0E8]", ring: "ring-[#E8DFD0]" },
  { label: "כתום קיץ", swatch: "bg-[#E8A87C]", ring: "ring-[#D9956A]" },
  { label: "ירוק מרווה", swatch: "bg-[#7A9E7E]", ring: "ring-[#6A8E6E]" },
  { label: "שוקולד", swatch: "bg-[#5C4033]", ring: "ring-[#4A3328]" },
] as const

const WHATSAPP_NUMBER = "972500000000"

type Size = (typeof SIZES)[number]
type Strap = (typeof STRAPS)[number]
type ColorLabel = (typeof COLORS)[number]["label"]

function SelectionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border px-5 py-3.5 text-sm font-medium transition-all duration-300 ${
        selected
          ? "border-[#C4956A] bg-[#C4956A]/10 text-[#1C1C1C] shadow-sm"
          : "border-[#E8E4DE] bg-white/60 text-[#1C1C1C]/70 hover:border-[#C4956A]/35 hover:bg-white"
      }`}
    >
      {children}
    </button>
  )
}

export default function CustomPage() {
  const [size, setSize] = useState<Size>("Medium")
  const [color, setColor] = useState<ColorLabel>("שמנת")
  const [strap, setStrap] = useState<Strap>("רצועת כתף סרוגה")

  const selectedColor = COLORS.find((c) => c.label === color)!

  const whatsappUrl = useMemo(() => {
    const message = `היי דנה ועמית, אשמח להזמין תיק בעיצוב אישי:\nגודל: ${size}\nצבע: ${color}\nרצועה: ${strap}`
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  }, [size, color, strap])

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-14 max-w-2xl">
          <span className="mb-4 inline-block text-xs tracking-[0.2em] text-[#1C1C1C]/45 uppercase">
            סטודיו לעיצוב אישי
          </span>
          <h1 className="font-heading text-balance text-4xl font-bold text-[#1C1C1C] md:text-5xl">
            בואי נעצב את התיק שלך
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#1C1C1C]/65">
            בחרי גודל, צבע וסוג רצועה — ונציג לך סיכום מסודר לפני ששולחים
            הודעה לדנה ועמית.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="flex flex-col gap-10">
            <fieldset className="flex flex-col gap-4">
              <legend className="font-heading text-lg font-semibold text-[#1C1C1C]">
                גודל
              </legend>
              <div className="flex flex-wrap gap-3">
                {SIZES.map((option) => (
                  <SelectionButton
                    key={option}
                    selected={size === option}
                    onClick={() => setSize(option)}
                  >
                    {option}
                  </SelectionButton>
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-4">
              <legend className="font-heading text-lg font-semibold text-[#1C1C1C]">
                צבע
              </legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {COLORS.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => setColor(option.label)}
                    className={`group flex flex-col items-center gap-3 rounded-xl border p-4 transition-all duration-300 ${
                      color === option.label
                        ? "border-[#C4956A] bg-[#C4956A]/5 shadow-sm"
                        : "border-[#E8E4DE] bg-white/60 hover:border-[#C4956A]/35"
                    }`}
                  >
                    <span
                      className={`size-12 rounded-full ${option.swatch} ring-2 ring-offset-2 ring-offset-[#FBF9F6] transition-transform duration-300 group-hover:scale-105 ${
                        color === option.label ? option.ring : "ring-transparent"
                      }`}
                    />
                    <span className="text-sm font-medium text-[#1C1C1C]/80">
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-4">
              <legend className="font-heading text-lg font-semibold text-[#1C1C1C]">
                רצועה
              </legend>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {STRAPS.map((option) => (
                  <SelectionButton
                    key={option}
                    selected={strap === option}
                    onClick={() => setStrap(option)}
                  >
                    {option}
                  </SelectionButton>
                ))}
              </div>
              <div className="rounded-xl border border-[#C4956A]/30 bg-[#C4956A]/10 px-5 py-4 shadow-sm">
                <p className="text-base font-medium leading-relaxed text-[#1C1C1C]/85">
                  את מוזמנת להתייעץ איתנו ישירות ו
                  <Link
                    href="/contact"
                    className="mx-1 font-semibold text-[#C4956A] underline decoration-[#C4956A]/40 underline-offset-4 transition-colors duration-300 hover:text-[#B8875C] hover:decoration-[#B8875C]"
                  >
                    ליצור קשר
                  </Link>
                </p>
              </div>
            </fieldset>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-[#E8E4DE] bg-white/70 shadow-[0_16px_48px_-12px_rgba(28,28,28,0.08)] backdrop-blur-sm">
              <div className="border-b border-[#E8E4DE] bg-[#F0EBE3]/50 px-6 py-5">
                <h2 className="font-heading text-xl font-semibold text-[#1C1C1C]">
                  סיכום העיצוב
                </h2>
                <p className="mt-1 text-sm text-[#1C1C1C]/55">
                  התיק שלך, בדיוק כפי שבחרת
                </p>
              </div>

              <div className="flex flex-col gap-5 px-6 py-6">
                <SummaryRow label="גודל" value={size} />
                <SummaryRow
                  label="צבע"
                  value={color}
                  swatch={selectedColor.swatch}
                />
                <SummaryRow label="רצועה" value={strap} />

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-base font-medium text-white shadow-sm transition-all duration-300 hover:bg-[#1FB855] hover:shadow-md"
                >
                  <WhatsAppIcon className="size-5" />
                  שליחה ב-WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

function SummaryRow({
  label,
  value,
  swatch,
}: {
  label: string
  value: string
  swatch?: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#E8E4DE]/80 pb-4 last:border-0 last:pb-0">
      <span className="text-sm text-[#1C1C1C]/55">{label}</span>
      <span className="flex items-center gap-2 text-sm font-medium text-[#1C1C1C]">
        {swatch && (
          <span className={`size-4 rounded-full ${swatch} ring-1 ring-[#E8E4DE]`} />
        )}
        {value}
        <Check className="size-3.5 text-[#C4956A]" />
      </span>
    </div>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
