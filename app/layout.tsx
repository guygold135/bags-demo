import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Heebo, Assistant } from 'next/font/google'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

const heebo = Heebo({
  variable: '--font-heebo',
  subsets: ['hebrew', 'latin'],
})
const assistant = Assistant({
  variable: '--font-assistant',
  subsets: ['hebrew', 'latin'],
})

export const metadata: Metadata = {
  title: 'loop & sun | תיקי קרושה בעבודת יד',
  description:
    'לופ אנד סאן — בוטיק לתיקי קרושה סרוגים בעבודת יד. כל תיק נתפר באופן אישי מחומרי גלם איכותיים.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${assistant.variable}`}>
      <body className="min-h-screen bg-[#FBF9F6] font-sans text-[#1C1C1C] antialiased">
        <Navbar />
        {children}
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
