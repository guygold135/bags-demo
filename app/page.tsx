import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { HeroCarousel } from "@/components/hero-carousel"

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-28 md:pb-32">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
          <div className="order-2 flex flex-col items-start gap-7 md:order-1">
            <span className="rounded-full border border-[#E8E4DE] bg-white/60 px-4 py-1.5 text-xs tracking-[0.2em] text-[#1C1C1C]/55 uppercase">
              loop & sun · boutique
            </span>

            <h1 className="font-heading text-balance text-4xl font-bold leading-[1.15] text-[#1C1C1C] sm:text-5xl lg:text-[3.25rem]">
              תיקים סרוגים
              <br />
              בעבודת יד
            </h1>

            <p className="max-w-md text-pretty text-lg leading-relaxed text-[#1C1C1C]/65">
              בלופ אנד סאן, אנחנו יוצרות תיקי קרושה ייחודיים — כל אחד
              נסרג בעבודת יד, מחומרי גלם פרימיום, בקצב איטי ומדויק. אין שני
              תיקים זהים; כל יצירה נולדת מתוך סיפור, צבע ותחושה — בדיוק
              בשבילך.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/custom"
                className="group inline-flex items-center gap-2 rounded-full bg-[#C4956A] px-8 py-4 text-base font-medium text-white shadow-sm transition-all duration-300 hover:gap-3.5 hover:bg-[#B8875C] hover:shadow-md"
              >
                לעיצוב התיק שלך
                <ArrowLeft className="size-5 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/collection"
                className="inline-flex items-center rounded-full border border-[#1C1C1C]/15 bg-white/50 px-8 py-4 text-base font-medium text-[#1C1C1C] transition-all duration-300 hover:border-[#C4956A]/40 hover:bg-white hover:text-[#C4956A]"
              >
                צפייה בקולקציה
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <HeroCarousel />
          </div>
        </div>
      </section>
    </main>
  )
}
