"use client"

import { useState } from "react"
import { Check } from "lucide-react"

const sizes = ["Mini", "Medium", "Maxi"]
const colors = [
  { name: "שמנת", swatch: "oklch(0.94 0.02 80)" },
  { name: "כתום קיץ", swatch: "oklch(0.7 0.15 50)" },
  { name: "ירוק מרווה", swatch: "oklch(0.68 0.05 140)" },
  { name: "שוקולד", swatch: "oklch(0.4 0.04 50)" },
]
const straps = ["רצועת כתף סרוגה", "ידיות אחיזה"]

function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

export function Studio() {
  const [size, setSize] = useState(sizes[1])
  const [color, setColor] = useState(colors[0].name)
  const [strap, setStrap] = useState(straps[0])

  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(
    `היי loop & sun! אשמח להזמין תיק קרושה בעיצוב אישי:\nגודל: ${size}\nצבע: ${color}\nרצועה: ${strap}`,
  )}`

  return (
    <section id="studio" className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="text-xs tracking-widest text-primary uppercase">
            custom studio
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            סטודיו לעיצוב אישי
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-muted-foreground">
            בנו את התיק המושלם עבורכם — בחרו גודל, צבע וסוג רצועה, ושלחו לנו בקשה
            בלחיצה אחת.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Selectors */}
          <div className="flex flex-col gap-8 lg:col-span-3">
            {/* Size */}
            <div>
              <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">
                בחר גודל
              </h3>
              <div className="flex flex-wrap gap-3">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-full border px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                      size === s
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-card text-foreground/80 hover:border-primary/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">
                בחר צבע
              </h3>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                      color === c.name
                        ? "border-primary bg-secondary text-foreground shadow-sm"
                        : "border-border bg-card text-foreground/80 hover:border-primary/50"
                    }`}
                  >
                    <span
                      className="size-5 rounded-full border border-border/60"
                      style={{ backgroundColor: c.swatch }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Strap */}
            <div>
              <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">
                סוג רצועה
              </h3>
              <div className="flex flex-wrap gap-3">
                {straps.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStrap(s)}
                    className={`rounded-full border px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                      strap === s
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-card text-foreground/80 hover:border-primary/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary card */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 flex flex-col gap-5 rounded-3xl border border-border/60 bg-card p-7 shadow-sm">
              <h3 className="font-heading text-xl font-semibold text-foreground">
                התיק שלך
              </h3>
              <ul className="flex flex-col gap-3 text-sm">
                <li className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                  <span className="text-muted-foreground">גודל</span>
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <Check className="size-4 text-primary" />
                    {size}
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                  <span className="text-muted-foreground">צבע</span>
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <Check className="size-4 text-primary" />
                    {color}
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                  <span className="text-muted-foreground">רצועה</span>
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <Check className="size-4 text-primary" />
                    {strap}
                  </span>
                </li>
              </ul>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-4 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:shadow-md hover:brightness-105"
              >
                <WhatsappIcon className="size-5" />
                שליחת בקשה בוואטסאפ
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
