import Image from "next/image"
import { ArrowLeft } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Text column */}
        <div className="order-2 flex flex-col items-start gap-6 md:order-1">
          <span className="rounded-full bg-secondary px-4 py-1.5 text-xs tracking-widest text-secondary-foreground uppercase">
            boutique crochet
          </span>
          <h1 className="font-heading text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            תיקים סרוגים
            <br />
            בעבודת יד
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            כל פיסה נתפרת באופן ייחודי במיוחד עבורך, מחומרי גלם איכותיים ובאהבה
            רבה. תיק אחד, סיפור אחד — בדיוק כמוך.
          </p>
          <a
            href="#studio"
            className="group mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:gap-3.5 hover:shadow-md hover:brightness-105"
          >
            לעיצוב התיק שלך
            <ArrowLeft className="size-5 transition-transform duration-300 group-hover:-translate-x-1" />
          </a>
        </div>

        {/* Image column */}
        <div className="order-1 md:order-2">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-secondary shadow-xl">
            <Image
              src="/hero-bag.png"
              alt="תיק קרושה שמנת בעבודת יד מוחזק על ידי אישה בשמלת קיץ"
              fill
              priority
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
