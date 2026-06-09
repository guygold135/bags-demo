"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const HERO_IMAGES = [
  {
    src: "/hero/hero-1.png",
    alt: "תיקי קרושה loop & sun עם שקיות ממותגות",
  },
  {
    src: "/hero/hero-2.png",
    alt: "מגוון תיקי קרושה צבעוניים בעבודת יד",
  },
  {
    src: "/hero/hero-3.png",
    alt: "תיק קרושה ירוק ליד בריכה בסגנון ריזורט",
  },
] as const

const INTERVAL_MS = 4000

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_IMAGES.length)
    }, INTERVAL_MS)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="group relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2rem] bg-[#F0EBE3] shadow-[0_24px_64px_-12px_rgba(28,28,28,0.12)]">
      {HERO_IMAGES.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          priority={index === 0}
          className={`object-cover transition-all duration-1000 ease-in-out ${
            index === activeIndex
              ? "scale-100 opacity-100"
              : "scale-[1.02] opacity-0"
          } group-hover:scale-[1.03]`}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/10 via-transparent to-transparent" />

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {HERO_IMAGES.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`תמונה ${index + 1}`}
            onClick={() => setActiveIndex(index)}
            className={`size-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-6 bg-white"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
