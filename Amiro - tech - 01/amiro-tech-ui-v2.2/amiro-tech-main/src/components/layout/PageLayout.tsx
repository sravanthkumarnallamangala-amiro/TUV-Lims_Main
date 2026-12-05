import type { ReactNode } from 'react'
import { ChatAssistant } from '../chat/ChatAssistant'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { useMotion } from './useMotion'

type PageLayoutProps = {
  activePath?: string
  children?: ReactNode
  className?: string
}

export function PageLayout({ activePath = '/', children, className }: PageLayoutProps) {
  useMotion()
  return (
    <div className={['app-shell', className].filter(Boolean).join(' ')}>
      <Navbar activePath={activePath} />
      <main className="app-shell__main" id="main-content">
        {children}
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  )
}
