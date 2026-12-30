import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  Bell,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Gift,
  Home,
  Landmark,
  PiggyBank,
  Plus,
  QrCode,
  ReceiptText,
  RotateCcw,
  Send,
  Smartphone,
  Sparkles,
  Tv,
  User,
  Wallet,
  Wifi,
  Zap,
} from 'lucide-react'
import { useRef, useState } from 'react'
import type { ReceiptData } from './ReceiptModal'

interface HeroSectionProps {
  onOpenAppModal: () => void
  onOpenReceipt: (receipt: ReceiptData) => void
}

type QuickActionType = 'send' | 'airtime' | 'data' | 'bills'
type PhoneTab = 'home' | 'finance' | 'rewards' | 'me'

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

const QUICK_ACTION_PRESETS: Record<
  QuickActionType,
  {
    label: string
    recipient: string
    bankOrProvider: string
    amount: number
    cashbackValue: number
    cashbackText: string
    description: string
  }
> = {
  send: {
    label: 'To Bank',
    recipient: 'Chidi Nwosu • Zenith',
    bankOrProvider: 'Zenith Bank',
    amount: 5000,
    cashbackValue: 25,
    cashbackText: '+₦25 bonus',
    description: 'Zero-fee instant transfer',
  },
  airtime: {
    label: 'Airtime',
    recipient: 'MTN Nigeria • 0803***912',
    bankOrProvider: 'MTN Nigeria',
    amount: 1000,
    cashbackValue: 30,
    cashbackText: '+₦30 cashback',
    description: '3% instant airtime reward',
  },
  data: {
    label: 'Data',
    recipient: 'Airtel 5GB Monthly',
    bankOrProvider: 'Airtel Nigeria',
    amount: 2000,
    cashbackValue: 60,
    cashbackText: '+₦60 cashback',
    description: 'Instant bundle activation',
  },
  bills: {
    label: 'Electricity',
    recipient: 'IKEDC Prepaid Meter',
    bankOrProvider: 'Ikeja Electric',
    amount: 10000,
    cashbackValue: 100,
    cashbackText: '+₦100 cashback',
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
  const [balance, setBalance] = useState(0)
  const [cashbackBalance, setCashbackBalance] = useState(0)
  const [transactions, setTransactions] = useState<TransactionItem[]>([])
  const [activeAction, setActiveAction] = useState<QuickActionType | null>(null)
  const [showAddMoney, setShowAddMoney] = useState(false)
  const [addAmountInput, setAddAmountInput] = useState('10000')
  const [phoneTab, setPhoneTab] = useState<PhoneTab>('home')
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [toastType, setToastType] = useState<'success' | 'warn'>('success')
  const [lastTx, setLastTx] = useState<TransactionItem | null>(null)

  const txSeqRef = useRef(100000)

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

  const showToast = (msg: string, type: 'success' | 'warn', tx: TransactionItem | null = null) => {
    setToastMessage(msg)
    setToastType(type)
    setLastTx(tx)
    setTimeout(() => setToastMessage(null), 5000)
  }

  const handleAddMoney = (customVal?: number) => {
    const parsed = customVal ?? Number(addAmountInput.replace(/\D/g, ''))
    if (!parsed || parsed < 100) {
      showToast('Enter at least ₦100 to add to your demo wallet.', 'warn')
      return
    }
    txSeqRef.current += 1
    const newTx: TransactionItem = {
      id: `PP-TOPUP-${txSeqRef.current}`,
      title: 'Wallet Top-Up (User Added)',
      subtitle: 'Add Money • Card / Bank',
      bankOrProvider: 'PalmPay Demo Wallet',
      amount: parsed,
      type: 'credit',
      time: 'Just now',
    }
    setBalance((prev) => prev + parsed)
    setTransactions((prev) => [newTx, ...prev.slice(0, 4)])
    setShowAddMoney(false)
    showToast(`Added ₦${parsed.toLocaleString()} to your balance!`, 'success', newTx)
  }

  const handleSimulateAction = (actionKey: QuickActionType) => {
    const preset = QUICK_ACTION_PRESETS[actionKey]
    if (balance < preset.amount) {
      setActiveAction(null)
      setShowAddMoney(true)
      showToast(
        `Insufficient balance (₦${formatNaira(balance)}). Add money first to simulate this payment.`,
        'warn',
      )
      return
    }
    txSeqRef.current += 1
    const newTx: TransactionItem = {
      id: `PP-DEMO-${txSeqRef.current}`,
      title: preset.recipient,
      subtitle: preset.description,
      bankOrProvider: preset.bankOrProvider,
      amount: preset.amount,
      type: 'debit',
      cashback: preset.cashbackText,
      time: 'Just now',
    }
    setBalance((prev) => prev - preset.amount)
    setCashbackBalance((prev) => prev + preset.cashbackValue)
    setTransactions((prev) => [newTx, ...prev.slice(0, 4)])
    setActiveAction(null)
    showToast(`Simulated ₦${preset.amount.toLocaleString()} ${preset.label.toLowerCase()}!`, 'success', newTx)
  }

  const handleResetDemo = () => {
    setBalance(0)
    setCashbackBalance(0)
    setTransactions([])
    setActiveAction(null)
    setShowAddMoney(false)
    setPhoneTab('home')
    showToast('Dashboard cleared back to ₦0.00', 'success')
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
            PalmPay — The smarter way to bank, pay bills, and save.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] dark:text-gray-300 sm:text-lg">
            Explore an interactive PalmPay-style dashboard starting at{' '}
            <strong className="text-[#111827] dark:text-white">₦0.00</strong>. Tap{' '}
            <strong className="text-[#6324F5] dark:text-[#C4B5FD]">+ Add Money</strong> inside the
            app preview to fund your wallet, send instant transfers, and generate digital receipts.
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
                ₦0.00
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4B5563] dark:text-gray-400">
                Starts empty until funded
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-[#6324F5] tabular-nums dark:text-[#A78BFA]">
                Up to 22%
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4B5563] dark:text-gray-400">
                SmartEarn / Cashbox demo
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-[#111827] tabular-nums dark:text-white">
                Free
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4B5563] dark:text-gray-400">
                Transfers & bill preview
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Updated PalmPay App Interface Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="relative w-full max-w-[400px]">
            <div className="overflow-hidden rounded-[2.25rem] border border-[#E2DAFF] bg-[#F8F7FC] shadow-[0_24px_64px_-16px_rgba(99,36,245,0.24)] transition-colors dark:border-gray-800 dark:bg-gray-900">
              <div className="p-4 sm:p-5">
                {/* PalmPay Top App Bar */}
                <div className="mb-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#6324F5] to-[#7B3FF2] font-display text-xs font-bold text-white shadow-xs">
                      PP
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#111827] dark:text-white">
                        Hi, User
                      </p>
                      <p className="text-[10px] font-medium text-[#4B5563] dark:text-gray-400">
                        PalmPay Demo App
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPhoneTab('me')}
                      title="QR Code"
                      className="cursor-pointer rounded-lg p-1.5 text-[#4B5563] hover:bg-white hover:text-[#6324F5] dark:text-gray-400 dark:hover:bg-gray-800"
                    >
                      <QrCode className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('No new notifications in demo mode.', 'success')}
                      title="Notifications"
                      className="cursor-pointer rounded-lg p-1.5 text-[#4B5563] hover:bg-white hover:text-[#6324F5] dark:text-gray-400 dark:hover:bg-gray-800"
                    >
                      <Bell className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      id="wallet-reset-btn"
                      onClick={handleResetDemo}
                      title="Clear dashboard back to ₦0.00"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-semibold text-[#4B5563] shadow-2xs transition-colors hover:text-[#6324F5] dark:bg-gray-800 dark:text-gray-300"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>
                </div>

                {/* Tab Content */}
                {phoneTab === 'home' && (
                  <>
                    {/* PalmPay Signature Purple Balance Card */}
                    <div className="rounded-2xl bg-gradient-to-br from-[#6324F5] to-[#7B3FF2] p-4 text-white shadow-lg shadow-[#6324F5]/25">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-medium text-white/85">
                            Available Balance
                          </span>
                          <button
                            type="button"
                            id="wallet-toggle-balance"
                            onClick={() => setBalanceVisible((v) => !v)}
                            className="cursor-pointer rounded-md p-0.5 text-white/85 hover:bg-white/15 hover:text-white"
                            aria-label={balanceVisible ? 'Hide balance' : 'Show balance'}
                          >
                            {balanceVisible ? (
                              <Eye className="h-3.5 w-3.5" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                        <span className="text-[10px] font-medium text-white/80">
                          Transaction History ›
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div
                          id="wallet-balance-display"
                          className="font-display text-2xl font-extrabold tracking-tight tabular-nums sm:text-[1.7rem]"
                        >
                          {balanceVisible ? `₦${formatNaira(balance)}` : '₦ ••••••'}
                        </div>

                        <button
                          type="button"
                          id="wallet-add-money-btn"
                          onClick={() => {
                            setShowAddMoney((prev) => !prev)
                            setActiveAction(null)
                          }}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#6324F5] shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Money
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] text-white/90">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="h-3 w-3 text-[#DDD6FE]" />
                          Cashback: <strong className="tabular-nums">₦{formatNaira(cashbackBalance)}</strong>
                        </span>
                        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                          NGN Wallet
                        </span>
                      </div>
                    </div>

                    {/* Inline Add Money Drawer */}
                    <AnimatePresence>
                      {showAddMoney && (
                        <motion.div
                          id="wallet-add-money-drawer"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 rounded-2xl border border-[#6324F5]/25 bg-white p-3.5 shadow-sm dark:border-[#7B3FF2]/40 dark:bg-gray-800">
                            <p className="text-xs font-bold text-[#111827] dark:text-white">
                              Add Money to Demo Wallet
                            </p>
                            <div className="mt-2 grid grid-cols-3 gap-1.5">
                              {[5000, 10000, 50000].map((preset) => (
                                <button
                                  key={preset}
                                  type="button"
                                  onClick={() => handleAddMoney(preset)}
                                  className="cursor-pointer rounded-xl border border-[#E2DAFF] bg-[#F5F2FF] py-1.5 text-[11px] font-bold text-[#6324F5] transition-colors hover:bg-[#6324F5] hover:text-white dark:border-gray-700 dark:bg-gray-900 dark:text-[#C4B5FD]"
                                >
                                  +₦{preset.toLocaleString()}
                                </button>
                              ))}
                            </div>
                            <div className="mt-2.5 flex gap-2">
                              <div className="relative flex-1">
                                <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-xs font-bold text-gray-500">
                                  ₦
                                </span>
                                <input
                                  id="wallet-add-amount-input"
                                  type="text"
                                  inputMode="numeric"
                                  value={addAmountInput}
                                  onChange={(e) =>
                                    setAddAmountInput(e.target.value.replace(/\D/g, ''))
                                  }
                                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-1.5 pr-2 pl-6 text-xs font-bold text-[#111827] tabular-nums focus:border-[#6324F5] focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                                  placeholder="Amount"
                                />
                              </div>
                              <button
                                type="button"
                                id="wallet-confirm-add-btn"
                                onClick={() => handleAddMoney()}
                                className="cursor-pointer rounded-xl bg-[#6324F5] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#5218DA]"
                              >
                                Add
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* PalmPay Money Transfer Row */}
                    <div className="mt-3.5 rounded-2xl bg-white p-3 shadow-2xs dark:bg-gray-800/80">
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          id="wallet-action-send"
                          onClick={() => {
                            setActiveAction(activeAction === 'send' ? null : 'send')
                            setShowAddMoney(false)
                          }}
                          className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl p-2 transition-colors ${
                            activeAction === 'send'
                              ? 'bg-[#6324F5] text-white'
                              : 'hover:bg-[#F5F2FF] dark:hover:bg-gray-700'
                          }`}
                        >
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                              activeAction === 'send'
                                ? 'bg-white/20 text-white'
                                : 'bg-[#F5F2FF] text-[#6324F5] dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]'
                            }`}
                          >
                            <Send className="h-4 w-4" />
                          </div>
                          <span className="text-[11px] font-semibold">To Bank</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setActiveAction(activeAction === 'send' ? null : 'send')
                            setShowAddMoney(false)
                          }}
                          className="flex cursor-pointer flex-col items-center gap-1 rounded-xl p-2 transition-colors hover:bg-[#F5F2FF] dark:hover:bg-gray-700"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F2FF] text-[#6324F5] dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]">
                            <Building2 className="h-4 w-4" />
                          </div>
                          <span className="text-[11px] font-semibold text-[#111827] dark:text-gray-200">
                            To PalmPay
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPhoneTab('finance')}
                          className="flex cursor-pointer flex-col items-center gap-1 rounded-xl p-2 transition-colors hover:bg-[#F5F2FF] dark:hover:bg-gray-700"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F2FF] text-[#6324F5] dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]">
                            <PiggyBank className="h-4 w-4" />
                          </div>
                          <span className="text-[11px] font-semibold text-[#111827] dark:text-gray-200">
                            CashBox
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* PalmPay 4x2 Services Grid */}
                    <div className="mt-3 rounded-2xl bg-white p-3 shadow-2xs dark:bg-gray-800/80">
                      <div className="grid grid-cols-4 gap-2">
                        {(
                          [
                            { key: 'airtime', icon: Smartphone, label: 'Airtime', tag: '3% off' },
                            { key: 'data', icon: Wifi, label: 'Data', tag: 'Hot' },
                            { key: 'bills', icon: Zap, label: 'Electricity', tag: 'Free' },
                            { key: 'tv', icon: Tv, label: 'Cable TV', tag: '' },
                          ] as const
                        ).map(({ key, icon: Icon, label, tag }) => {
                          const actionKey: QuickActionType =
                            key === 'tv' ? 'bills' : (key as QuickActionType)
                          const isActive = activeAction === actionKey && key !== 'tv'
                          return (
                            <button
                              key={key}
                              type="button"
                              id={`wallet-action-${key}`}
                              onClick={() => {
                                setActiveAction(isActive ? null : actionKey)
                                setShowAddMoney(false)
                              }}
                              className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-xl p-2 transition-colors ${
                                isActive
                                  ? 'bg-[#6324F5] text-white'
                                  : 'text-[#111827] hover:bg-[#F5F2FF] dark:text-gray-200 dark:hover:bg-gray-700'
                              }`}
                            >
                              {tag && (
                                <span className="absolute -top-0.5 right-0.5 rounded-full bg-rose-500 px-1.5 py-0.2 text-[8px] font-bold text-white">
                                  {tag}
                                </span>
                              )}
                              <Icon
                                className={`h-4 w-4 ${
                                  isActive ? 'text-white' : 'text-[#6324F5] dark:text-[#C4B5FD]'
                                }`}
                              />
                              <span className="text-[10px] font-semibold">{label}</span>
                            </button>
                          )
                        })}
                      </div>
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
                          <div className="mt-3 rounded-2xl border border-[#6324F5]/20 bg-white p-3.5 shadow-sm dark:border-[#7B3FF2]/40 dark:bg-gray-800">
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
                                {QUICK_ACTION_PRESETS[activeAction].cashbackText}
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
                          className={`mt-3 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                            toastType === 'warn'
                              ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                              : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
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

                    {/* Transaction History (Empty by default until user adds money) */}
                    <div className="mt-3.5">
                      <div className="mb-2 flex items-center justify-between px-1">
                        <span className="text-xs font-bold text-[#111827] dark:text-white">
                          Recent Transactions
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6324F5] dark:text-[#C4B5FD]">
                          <Flame className="h-3 w-3" />
                          {transactions.length > 0 ? 'Tap item for receipt' : '₦0.00 default'}
                        </span>
                      </div>

                      {transactions.length === 0 ? (
                        <div
                          id="wallet-empty-state"
                          className="rounded-2xl border border-dashed border-[#D8CEFF] bg-white/80 px-4 py-5 text-center dark:border-gray-700 dark:bg-gray-800/40"
                        >
                          <Wallet className="mx-auto h-6 w-6 text-[#6324F5]/60 dark:text-[#C4B5FD]/60" />
                          <p className="mt-2 text-xs font-semibold text-[#111827] dark:text-gray-200">
                            No cash on dashboard yet
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#4B5563] dark:text-gray-400">
                            Tap <strong>+ Add Money</strong> above to fund your demo balance.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {transactions.map((tx) => (
                            <button
                              key={tx.id}
                              type="button"
                              onClick={() => openTxReceipt(tx)}
                              className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-gray-100 bg-white px-3 py-2.5 text-left transition-colors hover:border-[#6324F5]/30 hover:bg-[#F5F2FF]/60 dark:border-gray-800 dark:bg-gray-800/70 dark:hover:border-[#A78BFA]/40"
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
                      )}
                    </div>
                  </>
                )}

                {phoneTab === 'finance' && (
                  <div className="space-y-3 py-2">
                    <div className="rounded-2xl bg-gradient-to-br from-[#6324F5] to-[#7B3FF2] p-4 text-white">
                      <p className="text-xs text-white/80">Total Savings (Demo)</p>
                      <p className="mt-1 font-display text-2xl font-extrabold tabular-nums">
                        ₦0.00
                      </p>
                      <p className="mt-1 text-[11px] text-white/80">
                        Earn up to 22% p.a. illustrative yield with SmartEarn.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 dark:bg-gray-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#111827] dark:text-white">
                          CashBox Vault
                        </span>
                        <span className="rounded-md bg-[#F5F2FF] px-2 py-0.5 text-[10px] font-bold text-[#6324F5]">
                          20% p.a.
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#4B5563] dark:text-gray-400">
                        Flexible goal savings with anytime withdrawal.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 dark:bg-gray-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#111827] dark:text-white">
                          SmartEarn
                        </span>
                        <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          22% p.a.
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#4B5563] dark:text-gray-400">
                        Daily interest preview with zero redemption fee.
                      </p>
                    </div>
                  </div>
                )}

                {phoneTab === 'rewards' && (
                  <div className="space-y-3 py-2">
                    <div className="rounded-2xl bg-white p-4 text-center dark:bg-gray-800">
                      <Gift className="mx-auto h-8 w-8 text-[#6324F5] dark:text-[#C4B5FD]" />
                      <p className="mt-2 text-xs text-[#4B5563] dark:text-gray-400">
                        PalmPoints / Cashback Earned
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-[#111827] tabular-nums dark:text-white">
                        ₦{formatNaira(cashbackBalance)}
                      </p>
                      <p className="mt-2 text-[11px] text-[#4B5563] dark:text-gray-400">
                        Add money on Home and pay bills to earn instant cashback rewards.
                      </p>
                    </div>
                  </div>
                )}

                {phoneTab === 'me' && (
                  <div className="space-y-3 py-2">
                    <div className="rounded-2xl bg-white p-4 dark:bg-gray-800">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6324F5] font-display text-sm font-bold text-white">
                          PP
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#111827] dark:text-white">
                            PalmPay Demo User
                          </p>
                          <p className="font-mono text-xs text-[#4B5563] dark:text-gray-400">
                            Acct: 810 000 0000
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs dark:border-gray-700">
                        <span className="text-[#4B5563] dark:text-gray-400">Wallet Balance</span>
                        <span className="font-bold text-[#6324F5] tabular-nums dark:text-[#C4B5FD]">
                          ₦{formatNaira(balance)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* PalmPay Bottom Navigation Bar */}
              <div className="grid grid-cols-4 border-t border-[#E9E4FF] bg-white px-2 py-2 dark:border-gray-800 dark:bg-gray-950">
                {(
                  [
                    { key: 'home', icon: Home, label: 'Home' },
                    { key: 'finance', icon: Landmark, label: 'Finance' },
                    { key: 'rewards', icon: Banknote, label: 'Rewards' },
                    { key: 'me', icon: User, label: 'Me' },
                  ] as const
                ).map(({ key, icon: Icon, label }) => {
                  const active = phoneTab === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPhoneTab(key)}
                      className={`flex cursor-pointer flex-col items-center gap-0.5 py-1 transition-colors ${
                        active
                          ? 'text-[#6324F5] dark:text-[#C4B5FD]'
                          : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-[10px] font-semibold">{label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
