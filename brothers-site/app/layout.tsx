import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Brothers Agronegócio',
  description: 'Site institucional da Brothers Corretora de Cereais LTDA',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
