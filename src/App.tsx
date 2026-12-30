import { useEffect, useState } from 'react'
import { BankNameVerifier } from './components/BankNameVerifier'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { GetAppModal } from './components/GetAppModal'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { QuickBillPreview } from './components/QuickBillPreview'
import { type ReceiptData, ReceiptModal } from './components/ReceiptModal'
import { SavingsEstimator } from './components/SavingsEstimator'
import { SecuritySection } from './components/SecuritySection'
import { ServicesGrid } from './components/ServicesGrid'

export function App() {
  const [appModalOpen, setAppModalOpen] = useState(false)
  const [activeReceipt, setActiveReceipt] = useState<ReceiptData | null>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = window.localStorage.getItem('paypulse-theme')
    if (stored === 'dark' || stored === 'light') return stored
    return 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    window.localStorage.setItem('paypulse-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="min-h-screen bg-white text-[#111827] transition-colors duration-200 dark:bg-[#0B0F19] dark:text-gray-100">
      <Navbar
        onOpenAppModal={() => setAppModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        <HeroSection
          onOpenAppModal={() => setAppModalOpen(true)}
          onOpenReceipt={(receipt) => setActiveReceipt(receipt)}
        />
        <ServicesGrid />
        <BankNameVerifier onOpenReceipt={(receipt) => setActiveReceipt(receipt)} />
        <QuickBillPreview onOpenReceipt={(receipt) => setActiveReceipt(receipt)} />
        <SavingsEstimator />
        <SecuritySection />
        <FaqSection />
      </main>
      <Footer />
      <GetAppModal open={appModalOpen} onClose={() => setAppModalOpen(false)} />
      <ReceiptModal receipt={activeReceipt} onClose={() => setActiveReceipt(null)} />
    </div>
  )
}

export default App
