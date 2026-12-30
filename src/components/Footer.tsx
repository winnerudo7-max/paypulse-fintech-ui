import { CheckCircle2, Globe, Mail, Send, Share2 } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { BrandLogo } from './BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-[#E9E4FF] bg-[#FAF8FF] pt-16 pb-10 transition-colors dark:border-gray-800 dark:bg-[#080B13]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4B5563] dark:text-gray-400">
              A clean, mobile-first fintech UI inspired by modern African payment apps. Built with
              React, TypeScript, Tailwind CSS, and Framer Motion.
            </p>

            {/* Newsletter Mockup */}
            <div className="mt-6 max-w-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-gray-200">
                Product Updates (Demo)
              </p>
              <form onSubmit={handleSubscribe} className="mt-2.5 flex gap-2">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setSubscribed(false)
                    }}
                    placeholder="you@example.com"
                    aria-label="Email address for demo newsletter"
                    className="w-full rounded-xl border border-[#E2DAFF] bg-white py-2.5 pr-3 pl-10 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#6324F5] focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#6324F5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5218DA]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Join
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Subscribed in demo mode (no data sent).
                </p>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-display text-sm font-bold text-[#111827] dark:text-white">
                Personal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-gray-400">
                <li>
                  <a href="#personal" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Instant Transfers
                  </a>
                </li>
                <li>
                  <a href="#verifier" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Bank Name Verifier
                  </a>
                </li>
                <li>
                  <a href="#bills-data" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Airtime & Data
                  </a>
                </li>
                <li>
                  <a href="#savings" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Flexible Savings
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-[#111827] dark:text-white">
                Business
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-gray-400">
                <li>
                  <a href="#business" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Merchant POS
                  </a>
                </li>
                <li>
                  <a href="#business" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Business Accounts
                  </a>
                </li>
                <li>
                  <a href="#bills-data" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Utility Collections
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-[#111827] dark:text-white">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-gray-400">
                <li>
                  <a href="#faq" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Wallet Demo
                  </a>
                </li>
                <li>
                  <a href="#savings" className="hover:text-[#6324F5] dark:hover:text-[#A78BFA]">
                    Savings Estimator
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Socials */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E9E4FF] pt-8 dark:border-gray-800 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#111827] dark:text-gray-200">
              Unofficial demo/portfolio project. Not affiliated with PalmPay.
            </p>
            <p className="text-xs text-[#4B5563] dark:text-gray-400">
              © {CURRENT_YEAR} PayPulse UI Demo. All mock figures are for educational
              demonstration only.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#top"
              aria-label="Website"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2DAFF] bg-white text-[#4B5563] transition-colors hover:border-[#6324F5] hover:text-[#6324F5] dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA]"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/winnerudo7-max/paypulse-fintech-ui"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Repository"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2DAFF] bg-white text-[#4B5563] transition-colors hover:border-[#6324F5] hover:text-[#6324F5] dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a
              href="#top"
              aria-label="Share"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2DAFF] bg-white text-[#4B5563] transition-colors hover:border-[#6324F5] hover:text-[#6324F5] dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA]"
            >
              <Share2 className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
