import './globals.css'
import { ReactNode } from 'react'
import { CartProvider } from '../components/cart/cartContext'
import MiniCart from '../components/cart/MiniCart'
import ChatBubble from '../components/ChatBubble'
import Analytics from '../components/Analytics'
import Footer from '../components/Footer'
import dynamic from 'next/dynamic'

const AbandonedCartTracker = dynamic(() => import('../components/AbandonedCartTracker'), { ssr: false })

export const metadata = {
  title: 'CozyFlame - Home',
  description: 'Turn your home into a cozy winter escape.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Analytics />
          <AbandonedCartTracker />
          <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">{children}</main>
          <Footer />
          <MiniCart />
          <ChatBubble />
        </CartProvider>
      </body>
    </html>
  )
}
