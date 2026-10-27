import type { Metadata } from 'next'
import '../styles/globals.css'
import { SessionProviderWrapper } from '../components/SessionProviderWrapper'
import Navbar from '../components/layout/Navbar'
import { Toast } from '../components/ui/Toast'
import { CompareBar } from '../components/compare/CompareBar'
import { ChatWidget } from '../components/chat/ChatWidget'
import { SavedLoader } from '../components/SavedLoader'
export const metadata: Metadata = {
  title: 'EduFind — College Discovery Platform',
  description: 'Search and compare 25+ colleges across India.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <SessionProviderWrapper>
          <Navbar />
          <main>{children}</main>
          <CompareBar />
          <Toast />
          <ChatWidget />
          <SavedLoader />
          <ChatWidget />
        </SessionProviderWrapper>
      </body>
    </html>
  )
}