import './globals.css'
import { MotionConfig } from 'framer-motion'
import PageTransition from '@/components/PageTransition'

export const metadata = {
  title: 'YNG Worldwide',
  description: 'YNG Worldwide. Meet the members.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionConfig reducedMotion="user">
          {children}
          <PageTransition />
        </MotionConfig>
      </body>
    </html>
  )
}
