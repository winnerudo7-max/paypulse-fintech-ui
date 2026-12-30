import { AnimatePresence, motion } from 'framer-motion'
import { QrCode, Smartphone, X } from 'lucide-react'

interface GetAppModalProps {
  open: boolean
  onClose: () => void
}

export function GetAppModal({ open, onClose }: GetAppModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="get-app-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111827]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#E2DAFF] bg-white p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 cursor-pointer rounded-xl p-1.5 text-gray-400 transition-colors hover:bg-[#F5F2FF] hover:text-[#6324F5]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F2FF] text-[#6324F5]">
              <Smartphone className="h-6 w-6" />
            </div>

            <h3
              id="get-app-modal-title"
              className="mt-4 font-display text-2xl font-extrabold text-[#111827]"
            >
              PayPulse Mobile Demo
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              This is an interactive web portfolio demonstration. You can test the live wallet
              mockup directly in the hero section without downloading an app.
            </p>

            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[#E9E4FF] bg-[#F5F2FF]/70 p-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white text-[#6324F5] shadow-xs">
                <QrCode className="h-10 w-10" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#111827]">Portfolio UI Showcase</p>
                <p className="mt-0.5 text-xs text-[#4B5563]">
                  Unofficial demo/portfolio project. Not affiliated with PalmPay.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full cursor-pointer rounded-2xl bg-[#6324F5] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5218DA]"
            >
              Try Interactive Wallet
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
