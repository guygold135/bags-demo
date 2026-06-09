import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const WHATSAPP_NUMBER = "972500000000"

function getOrderUrl(productName: string, price: string) {
  const message = `היי, אשמח להזמין את ${productName} מהקולקציה (${price}).`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

const collectionItems = [
  {
    name: "תיק שמש — ירוק ותכלת",
    description: "רשת סרוגה אוורירית — מושלם לימי בריכה וחוף.",
    price: "₪170",
    image: "/collection/collection-1.png",
  },
  {
    name: "תיק חוף — אדום ולבן",
    description: "פסים נועזים בסגנון ים תיכוני, לקיץ על החוף.",
    price: "₪180",
    image: "/collection/collection-2.png",
  },
  {
    name: "תיק יום — ירוק מרווה",
    description: "מרווח, נוח ומלא סטייל לעיר.",
    price: "₪150",
    image: "/collection/collection-3.png",
  },
  {
    name: "תיק ערב — שוקולד",
    description: "אלגנטי ועשיר, ללילות קיץ ארוכים.",
    price: "₪190",
    image: "/collection/collection-4.png",
  },
  {
    name: "תיק צהריים — כחול כהה",
    description: "קלאסי ונוח — מלווה אותך בכל יום.",
    price: "₪155",
    image: "/collection/collection-5.png",
  },
  {
    name: "תיק יום — פסים ירוקים",
    description: "טבעי ומרגיע, בסגנון ים תיכוני.",
    price: "₪165",
    image: "/collection/collection-6.png",
  },
]

export default function CollectionPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-14 max-w-2xl">
          <span className="mb-4 inline-block text-xs tracking-[0.2em] text-[#1C1C1C]/45 uppercase">
            הקולקציה
          </span>
          <h1 className="font-heading text-balance text-4xl font-bold text-[#1C1C1C] md:text-5xl">
            תיקים שנולדו מהידיים שלנו
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#1C1C1C]/65">
            כל פריט בקולקציה נסרג בעבודת יד, בכמויות מוגבלות. לא מצאת
            משהו בדיוק בשבילך? לעיצוב מותאם אישית עברי לסטודיו.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {collectionItems.map((item) => (
            <article
              key={item.image}
              className="group overflow-hidden rounded-2xl border border-[#E8E4DE] bg-white/60 transition-all duration-500 hover:border-[#C4956A]/30 hover:shadow-[0_20px_48px_-12px_rgba(28,28,28,0.1)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#F0EBE3]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-heading text-xl font-semibold text-[#1C1C1C]">
                    {item.name}
                  </h2>
                  <p className="shrink-0 font-heading text-lg font-semibold text-[#C4956A]">
                    {item.price}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/60">
                  {item.description}
                </p>
                <a
                  href={getOrderUrl(item.name, item.price)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#C4956A] px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#B8875C] hover:shadow-sm"
                >
                  הזמיני
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/custom"
            className="group inline-flex items-center gap-2 rounded-full bg-[#C4956A] px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:gap-3 hover:bg-[#B8875C]"
          >
            רוצה משהו ייחודי? לעיצוב אישי
            <ArrowLeft className="size-5 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  )
}
