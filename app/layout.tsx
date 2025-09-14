import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Providers } from "@/components/providers"
import { Navbar } from "@/components/layout/navbar"
import "./globals.css"

export const metadata: Metadata = {
  title: "FreshCart - E-commerce Store",
  description: "Your one-stop shop for fresh products",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Providers>
            <Navbar />
            <div className="lg:max-w-screen-xl container mx-auto mt-10">{children}</div>
          </Providers>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
