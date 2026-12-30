import { motion } from 'framer-motion'
import {
  ArrowLeftRight,
  CreditCard,
  Gift,
  PiggyBank,
  ReceiptText,
  Store,
} from 'lucide-react'

const SERVICES = [
  {
    id: 'transfers',
    icon: ArrowLeftRight,
    title: 'Instant Bank Transfers',
    description:
      'Send money to any Nigerian bank account in seconds with clear receipts and smart beneficiary shortcuts.',
    highlight: 'Up to 30 free transfers/mo (demo)',
  },
  {
    id: 'bills',
    icon: ReceiptText,
    title: 'Airtime, Data & Utility Bills',
    description:
      'Top up MTN, Airtel, Glo, or 9mobile, renew cable TV, and settle prepaid electricity meters with zero extra fees.',
    highlight: 'Zero convenience fees',
  },
  {
    id: 'savings',
    icon: PiggyBank,
    title: 'Flexible Savings & Target Goals',
    description:
      'Build emergency funds or save toward rent and gadgets with automated rules and daily interest previews.',
    highlight: 'Withdraw anytime',
  },
  {
    id: 'cashback',
    icon: Gift,
    title: 'Cashback & Rewards',
    description:
      'Earn instant bonus points on everyday airtime, data, and utility purchases that convert directly to Naira.',
    highlight: 'Up to 6% instant rewards',
  },
  {
    id: 'cards',
    icon: CreditCard,
    title: 'Virtual & Physical Debit Cards',
    description:
      'Create virtual cards for online subscriptions or request a physical card with freeze/unfreeze controls.',
    highlight: 'Instant card freeze',
  },
  {
    id: 'business',
    icon: Store,
    title: 'Merchant POS & Business Accounts',
    description:
      'Equip retail shops and growing teams with instant settlement terminals, staff permissions, and daily sales logs.',
    highlight: 'Real-time settlement',
  },
]

export function ServicesGrid() {
  return (
    <section id="personal" className="bg-white py-16 transition-colors dark:bg-[#0B0F19] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#6324F5] dark:text-[#A78BFA]">
            Everyday Finance
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
            Everything your money needs in one place
          </h2>
          <p className="mt-3 text-base text-[#4B5563] dark:text-gray-300">
            Designed for personal convenience and growing merchants alike—fast, transparent, and
            built around daily Nigerian payments.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            const isBusiness = service.id === 'business'
            return (
              <motion.article
                key={service.id}
                id={isBusiness ? 'business' : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group flex flex-col justify-between rounded-3xl border border-[#E9E4FF] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#6324F5]/35 hover:shadow-[0_18px_40px_-15px_rgba(99,36,245,0.16)] dark:border-gray-800 dark:bg-gray-900 dark:hover:border-[#A78BFA]/40"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F2FF] text-[#6324F5] transition-colors group-hover:bg-[#6324F5] group-hover:text-white dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#111827] dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-gray-300">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-4 dark:border-gray-800">
                  <span className="inline-flex items-center rounded-lg bg-[#F5F2FF] px-2.5 py-1 text-xs font-semibold text-[#6324F5] dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]">
                    {service.highlight}
                  </span>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
