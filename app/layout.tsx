import type React from "react"
import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import ClientLayout from "./client-layout"

const arrayFont = {
  variable: "--font-array",
  style: {
    fontFamily: "Array, system-ui, sans-serif",
  },
}

export const metadata: Metadata = {
  title: "Portfolio - UI/UX Designer & Blockchain Developer",
  description: "Modern portfolio showcasing UI/UX design and blockchain development work",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=array@400,500,600,700&display=swap" rel="stylesheet" />
      </head>
      <body className={`font-sans ${arrayFont.variable} ${GeistMono.variable} antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
