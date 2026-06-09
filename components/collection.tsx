import Image from "next/image"
import { ArrowLeft } from "lucide-react"

const products = [
  {
    title: "תיק כתף קלאסי",
    desc: "רצועה סרוגה רחבה, מושלם ליומיום",
    image: "/bag-classic.png",
  },
  {
    title: "קלאץ' בוהו-שיק",
    desc: "קלאץ' בגוון טרקוטה לערב מושלם",
    image: "/bag-boho.png",
  },
  {
    title: "מיני עם ידיות עץ",
    desc: "תיק קטן בירוק מרווה עם ידיות אחיזה",
    image: "/bag-mini.png",
  },
  {
    title: "תיק חוף מקסי",
    desc: "טוטה מרווח בגוון שוקולד לחופשה",
    image: "/bag-maxi.png",
  },
  {
    title: "באקט כתום קיץ",
    desc: "צבע נועז ותוסס לקיץ הישראלי",
    image: "/bag-orange.png",
  },
]

export function Collection() {
  return (
    <section id="collection" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="text-xs tracking-widest text-primary uppercase">
            הקולקציה
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            תיקים שנסרגו באהבה
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-muted-foreground">
            מבחר דגמים מוכנים — וכל אחד מהם ניתן להזמנה גם בצבעים ובמידות לבחירתך.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  {product.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {product.desc}
                </p>
                <a
                  href="#studio"
                  className="group/btn mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all hover:gap-2.5"
                >
                  לפרטים והזמנה
                  <ArrowLeft className="size-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
