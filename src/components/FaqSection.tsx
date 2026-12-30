import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const FAQS = [
  {
    question: 'Is this an official PalmPay website?',
    answer:
      'No. PayPulse is an unofficial educational and portfolio UI demonstration inspired by modern Nigerian mobile-wallet experiences. It does not process real payments, collect credentials, or represent PalmPay.',
  },
  {
    question: 'How do instant transfers, bank verification, and receipts work in the demo?',
    answer:
      'The hero wallet, Bank Name Verifier, and Quick Bill Preview run 100% client-side in your browser using mock Naira (₦) balances and deterministic sample names. You can generate and download a mock receipt from any simulated transaction.',
  },
  {
    question: 'Are the Savings & Cashback Estimator rates real financial offers?',
    answer:
      'The 14% and 18% annual rates shown in the estimator are purely illustrative examples to demonstrate interactive range sliders and real-time projection math.',
  },
  {
    question: 'What security practices does this fintech UI highlight?',
    answer:
      'The interface models standard fintech safeguards including biometric/PIN confirmation prompts, masked account balances, encrypted session indicators, and 24/7 support access.',
  },
  {
    question: 'Can I deploy or customize this project for my own portfolio?',
    answer:
      'Yes! The project is built with React, Vite, TypeScript, Tailwind CSS, Lucide React, and Framer Motion, and includes a GitHub Actions workflow for automated GitHub Pages deployment.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-16 transition-colors dark:bg-[#0B0F19] sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#6324F5] dark:text-[#A78BFA]">
            FAQ
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-[#4B5563] dark:text-gray-300">
            Quick answers about fees, transfers, bank verification, receipts, and this demo.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#6324F5]/40 bg-[#F5F2FF]/50 dark:border-[#A78BFA]/40 dark:bg-gray-900'
                    : 'border-gray-200 bg-white hover:border-[#6324F5]/30 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-[#A78BFA]/30'
                }`}
              >
                <button
                  type="button"
                  id={`faq-toggle-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-[#111827] dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#6324F5] transition-transform duration-200 dark:text-[#A78BFA] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#4B5563] dark:text-gray-300">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
