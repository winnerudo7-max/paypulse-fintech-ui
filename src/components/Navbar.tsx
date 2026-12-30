import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Smartphone, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { BrandLogo } from './BrandLogo'

interface NavbarProps {
  onOpenAppModal: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { label: 'Personal', href: '#personal' },
  { label: 'Bank Verifier', href: '#verifier' },
  { label: 'Bills & Data', href: '#bills-data' },
  { label: 'Savings', href: '#savings' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar({ onOpenAppModal, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#E9E4FF]/80 bg-white/90 backdrop-blur-md transition-colors dark:border-gray-800 dark:bg-[#0B0F19]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#6324F5] dark:text-gray-300 dark:hover:text-[#A78BFA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E2DAFF] bg-[#F5F2FF]/70 text-[#6324F5] transition-colors hover:bg-[#EBE4FF] dark:border-gray-700 dark:bg-gray-800 dark:text-[#C4B5FD] dark:hover:bg-gray-700"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            id="nav-get-app-btn"
            onClick={onOpenAppModal}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6324F5] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#6324F5]/25 transition-all hover:bg-[#5218DA] active:scale-[0.98]"
          >
            <Smartphone className="h-4 w-4" />
            Get the App
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            id="mobile-theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E2DAFF] bg-[#F5F2FF]/70 text-[#6324F5] dark:border-gray-700 dark:bg-gray-800 dark:text-[#C4B5FD]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-gray-200 p-2 text-[#111827] transition-colors hover:bg-[#F5F2FF] dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E9E4FF] bg-white dark:border-gray-800 dark:bg-[#0B0F19] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F5F2FF] hover:text-[#6324F5] dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-[#A78BFA]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenAppModal()
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#6324F5] px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-[#6324F5]/25"
              >
                <Smartphone className="h-4 w-4" />
                Get the App
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
