import type { Metadata } from "next"
import { Open_Sans } from "next/font/google"
import "./globals.css"

const openSans = Open_Sans({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CLM Horas - Control de Horas Docentes",
  description: "Sistema de control de horas docentes del Centro de Lenguas Modernas",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={openSans.className}>{children}</body>
    </html>
  )
}
