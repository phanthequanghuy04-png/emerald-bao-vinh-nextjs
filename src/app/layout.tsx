import type { Metadata } from 'next'
import './globals.css'
import Shell from '@/components/Shell'

export const metadata: Metadata = {
  title: 'Emerald Bao Vinh — Nhà phố 3 tầng | Hóa Châu, TP Huế',
  description:
    'Emerald Bao Vinh — Nhà phố 3 tầng tại Hóa Châu, TP Huế. Booking 50 triệu, chiết khấu 2%, MB vay tới 70%, sổ hồng riêng từng căn.',
  icons: { icon: '/images/logo.png' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <head>
        {/* Fonts: Archivo, Muli, Mulish (Google Fonts) — same as the Vite version. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700;800;900&family=Muli:wght@400;600;700;800&family=Mulish:wght@400;600;700;800&display=swap"
        />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  )
}
