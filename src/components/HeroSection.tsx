import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  ReceiptText,
  RotateCcw,
  Send,
  Smartphone,
  Sparkles,
  Wifi,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import type { ReceiptData } from './ReceiptModal'

interface HeroSectionProps {
  onOpenAppModal: () => void
  onOpenReceipt: (receipt: ReceiptData) => void
}

type QuickActionType = 'send' | 'airtime' | 'data' | 'bills'

interface TransactionItem {
  id: string
  title: string
  subtitle: string
  bankOrProvider: string
  amount: number
  type: 'debit' | 'credit'
  cashback?: string
  time: string
}

const INITIAL_BALANCE = 248590.5

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'PP-DEMO-901245',
    title: 'Transfer to Adaobi O.',
    subtitle: 'Instant Bank Transfer',
    bankOrProvider: 'GTBank (Guaranty Trust)',
    amount: 15000,
    type: 'debit',
    time: 'Today, 10:14 AM',
  },
  {
    id: 'PP-DEMO-884310',
    title: 'MTN 10GB Data Bundle',
    subtitle: 'Airtime & Data',
    bankOrProvider: 'MTN Nigeria',
    amount: 3500,
    type: 'debit',
    cashback: '+₦105 cashback',
    time: 'Yesterday, 6:42 PM',
  },
  {
    id: 'PP-DEMO-771002',
    title: 'Salary Top-Up',
    subtitle: 'Incoming Transfer',
    bankOrProvider: 'Access Bank',
    amount: 185000,
    type: 'credit',
    time: 'Dec 28, 9:00 AM',
  },
]

const QUICK_ACTION_PRESETS: Record<
  QuickActionType,
  {
    label: string
    recipient: string
    bankOrProvider: string
    amount: number
    cashback: string
    description: string
  }
> = {
  send: {
    label: 'Send',
    recipient: 'Chidi Nwosu • Zenith',
    bankOrProvider: 'Zenith Bank',
    amount: 5000,
    cashback: '+₦25 bonus',
    description: 'Zero-fee instant transfer',
  },
  airtime: {
    label: 'Airtime',
    recipient: 'MTN Nigeria • 0803***912',
    bankOrProvider: 'MTN Nigeria',
    amount: 1000,
    cashback: '+₦30 cashback',
    description: '3% instant airtime reward',
  },
  data: {
    label: 'Data',
    recipient: 'Airtel 5GB Monthly',
    bankOrProvider: 'Airtel Nigeria',
    amount: 2000,
    cashback: '+₦60 cashback',
    description: 'Instant bundle activation',
  },
  bills: {
    label: 'Bills',
    recipient: 'IKEDC Prepaid Meter',
    bankOrProvider: 'Ikeja Electric',
    amount: 10000,
    cashback: '+₦100 cashback',
    description: 'Fee-free electricity token',
  },
}

const formatNaira = (value: number) =>
  new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)

export function HeroSection({ onOpenAppModal, onOpenReceipt }: HeroSectionProps) {
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [balance, setBalance] = useState(INITIAL_BALANCE)
  const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS)
  const [activeAction, setActiveAction] = useState<QuickActionType | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [lastTx, setLastTx] = useState<TransactionItem | null>(null)

  const openTxReceipt = (tx: TransactionItem) => {
    onOpenReceipt({
      id: tx.id,
      title: tx.title,
      category: tx.subtitle,
      recipient: tx.title,
      bankOrProvider: tx.bankOrProvider,
      amount: tx.amount,
      fee: 0,
      cashback: tx.cashback,
      timestamp: tx.time,
      status: 'Successful',
    })
  }

  const handleSimulateAction = (actionKey: QuickActionType) => {
    const preset = QUICK_ACTION_PRESETS[actionKey]
    if (balance < preset.amount) {
      setToastMessage('Demo balance too low — tap Reset to restore.')
      setLastTx(null)
      return
    }
    const newTx: TransactionItem = {
      id: `PP-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      title: preset.recipient,
      subtitle: preset.description,
      bankOrProvider: preset.bankOrProvider,
      amount: preset.amount,
      type: 'debit',
      cashback: preset.cashback,
      time: 'Just now',
    }
    setBalance((prev) => prev - preset.amount)
    setTransactions((prev) => [newTx, ...prev.slice(0, 3)])
    setActiveAction(null)
    setLastTx(newTx)
    setToastMessage(`Simulated ₦${preset.amount.toLocaleString()} ${preset.label.toLowerCase()}!`)
    setTimeout(() => setToastMessage(null), 5000)
  }

  const handleResetDemo = () => {
    setBalance(INITIAL_BALANCE)
    setTransactions(INITIAL_TRANSACTIONS)
    setActiveAction(null)
    setLastTx(null)
    setToastMessage('Wallet demo reset')
    setTimeout(() => setToastMessage(null), 2000)
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F2FF] via-[#FAF8FF] to-white pt-10 pb-16 transition-colors dark:from-[#120E24] dark:via-[#0E1120] dark:to-[#0B0F19] sm:pt-16 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#7B3FF2]/10 blur-3xl dark:bg-[#7B3FF2]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#6324F5]/8 blur-3xl dark:bg-[#6324F5]/15"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#111827] dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            Fast transfers, instant bills, and cashback on every payment.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] dark:text-gray-300 sm:text-lg">
            Experience seamless Naira transfers, zero-fee utility payments, recipient name
            verification, and instant digital receipts—all inside one clean mobile wallet demo.
          </p>

          {/* Store CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              id="hero-appstore-btn"
              onClick={onOpenAppModal}
              className="inline-flex cursor-pointer items-center gap-3 rounded-2xl bg-[#111827] px-5 py-3.5 text-left text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#1F2937] dark:bg-white dark:text-[#111827] dark:hover:bg-gray-100"
            >
              <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.07-.52 2.71-1.3z" />
              </svg>
              <span>
                <span className="block text-[10px] font-medium uppercase tracking-wider opacity-75">
                  Download on the
                </span>
                <span className="block text-sm font-semibold">App Store</span>
              </span>
            </button>

            <button
              type="button"
              id="hero-googleplay-btn"
              onClick={onOpenAppModal}
              className="inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-3.5 text-left text-[#111827] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#6324F5]/40 hover:bg-[#F5F2FF]/60 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:border-[#A78BFA]/50 dark:hover:bg-gray-800"
            >
              <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none">
                <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5Z" fill="#6324F5" />
                <path d="M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12Z" fill="#7B3FF2" />
                <path d="M20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.5 12.92 20.16 13.19L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81Z" fill="#A78BFA" />
                <path d="M6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z" fill="#4C1D95" />
              </svg>
              <span>
                <span className="block text-[10px] font-medium uppercase tracking-wider text-[#4B5563] dark:text-gray-400">
                  Get it on
                </span>
                <span className="block text-sm font-semibold">Google Play</span>
              </span>
            </button>
          </div>

          {/* Concise Value Metrics */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E9E4FF] pt-7 dark:border-gray-800">
            <div>
              <p className="font-display text-2xl font-extrabold text-[#111827] tabular-nums dark:text-white">
                &lt; 5s
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4B5563] dark:text-gray-400">
                Mock transfer speed
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-[#6324F5] tabular-nums dark:text-[#A78BFA]">
                Up to 6%
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4B5563] dark:text-gray-400">
                Cashback on bills
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-[#111827] tabular-nums dark:text-white">
                ₦0 Fee
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4B5563] dark:text-gray-400">
                Utility bill preview
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive Mobile Wallet Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="relative w-full max-w-[390px]">
            <div className="rounded-[2.25rem] border border-[#E2DAFF] bg-white p-4 shadow-[0_24px_64px_-16px_rgba(99,36,245,0.22)] transition-colors dark:border-gray-800 dark:bg-gray-900 sm:p-5">
              {/* Top status bar inside phone */}
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F2FF] font-display text-xs font-bold text-[#6324F5] dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]">
                    TO
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#111827] dark:text-white">Hi, Tunde</p>
                    <p className="text-[11px] text-[#4B5563] dark:text-gray-400">
                      Interactive Wallet Demo
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  title="Reset demo balance"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[#4B5563] transition-colors hover:bg-[#F5F2FF] hover:text-[#6324F5] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-[#C4B5FD]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Balance Card */}
              <div className="rounded-2xl bg-gradient-to-br from-[#6324F5] to-[#7B3FF2] p-5 text-white shadow-lg shadow-[#6324F5]/25">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-white/80">Available Balance</span>
                  <button
                    type="button"
                    id="wallet-toggle-balance"
                    onClick={() => setBalanceVisible((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/15 px-2 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white/25"
                    aria-label={balanceVisible ? 'Hide balance' : 'Show balance'}
                  >
                    {balanceVisible ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Hide
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Show
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-2 font-display text-3xl font-extrabold tracking-tight tabular-nums">
                  {balanceVisible ? `₦${formatNaira(balance)}` : '₦ ••••••••'}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-xs text-white/90">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-[#DDD6FE]" />
                    Cashback Earned: <strong className="tabular-nums">₦1,420.00</strong>
                  </span>
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                    NGN
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {(
                  [
                    { key: 'send', icon: Send, label: 'Send' },
                    { key: 'airtime', icon: Smartphone, label: 'Airtime' },
                    { key: 'data', icon: Wifi, label: 'Data' },
                    { key: 'bills', icon: Zap, label: 'Bills' },
                  ] as const
                ).map(({ key, icon: Icon, label }) => {
                  const isActive = activeAction === key
                  return (
                    <button
                      key={key}
                      type="button"
                      id={`wallet-action-${key}`}
                      onClick={() => setActiveAction(isActive ? null : key)}
                      className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition-all ${
                        isActive
                          ? 'border-[#6324F5] bg-[#6324F5] text-white shadow-sm'
                          : 'border-[#E9E4FF] bg-[#F5F2FF]/70 text-[#111827] hover:border-[#6324F5]/40 hover:bg-[#F5F2FF] dark:border-gray-800 dark:bg-gray-800/80 dark:text-gray-200 dark:hover:border-[#A78BFA]/40'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? 'text-white' : 'text-[#6324F5] dark:text-[#C4B5FD]'
                        }`}
                      />
                      <span className="text-[11px] font-semibold">{label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Inline Quick Action Simulation Drawer */}
              <AnimatePresence>
                {activeAction && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-2xl border border-[#6324F5]/20 bg-[#F5F2FF] p-3.5 dark:border-[#7B3FF2]/40 dark:bg-gray-800">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-[#111827] dark:text-white">
                            {QUICK_ACTION_PRESETS[activeAction].recipient}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-gray-300">
                            {QUICK_ACTION_PRESETS[activeAction].description}
                          </p>
                        </div>
                        <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                          {QUICK_ACTION_PRESETS[activeAction].cashback}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSimulateAction(activeAction)}
                        className="mt-3 w-full cursor-pointer rounded-xl bg-[#6324F5] py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5218DA]"
                      >
                        Simulate ₦{QUICK_ACTION_PRESETS[activeAction].amount.toLocaleString()} Payment
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Feedback Toast with Receipt CTA */}
              <AnimatePresence>
                {toastMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{toastMessage}</span>
                    </span>
                    {lastTx && (
                      <button
                        type="button"
                        id="wallet-toast-receipt-btn"
                        onClick={() => openTxReceipt(lastTx)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-emerald-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                      >
                        <ReceiptText className="h-3 w-3" />
                        Receipt
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sample Transaction History */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-[#111827] dark:text-white">
                    Recent Activity
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6324F5] dark:text-[#C4B5FD]">
                    <Flame className="h-3 w-3" /> Tap any item for receipt
                  </span>
                </div>
                <div className="space-y-2">
                  {transactions.map((tx) => (
                    <button
                      key={tx.id}
                      type="button"
                      onClick={() => openTxReceipt(tx)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-gray-100 bg-gray-50/70 px-3 py-2.5 text-left transition-colors hover:border-[#6324F5]/30 hover:bg-[#F5F2FF]/60 dark:border-gray-800 dark:bg-gray-800/60 dark:hover:border-[#A78BFA]/40 dark:hover:bg-gray-800"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            tx.type === 'credit'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
                              : 'bg-[#F5F2FF] text-[#6324F5] dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]'
                          }`}
                        >
                          {tx.type === 'credit' ? (
                            <ArrowDownLeft className="h-4 w-4" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#111827] dark:text-gray-100">
                            {tx.title}
                          </p>
                          <p className="truncate text-[10px] text-[#4B5563] dark:text-gray-400">
                            {tx.time}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 pl-2 text-right">
                        <p
                          className={`text-xs font-bold tabular-nums ${
                            tx.type === 'credit'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-[#111827] dark:text-gray-100'
                          }`}
                        >
                          {tx.type === 'credit' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                        </p>
                        {tx.cashback && (
                          <p className="text-[10px] font-medium text-[#6324F5] dark:text-[#C4B5FD]">
                            {tx.cashback}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
