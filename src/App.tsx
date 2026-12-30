import { useState } from 'react'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { GetAppModal } from './components/GetAppModal'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { QuickBillPreview } from './components/QuickBillPreview'
import { SavingsEstimator } from './components/SavingsEstimator'
import { SecuritySection } from './components/SecuritySection'
import { ServicesGrid } from './components/ServicesGrid'

export function App() {
  const [appModalOpen, setAppModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar onOpenAppModal={() => setAppModalOpen(true)} />
      <main>
        <HeroSection onOpenAppModal={() => setAppModalOpen(true)} />
        <ServicesGrid />
        <SavingsEstimator />
        <QuickBillPreview />
        <SecuritySection />
        <FaqSection />
      </main>
      <Footer />
      <GetAppModal open={appModalOpen} onClose={() => setAppModalOpen(false)} />
    </div>
  )
}

export default App
