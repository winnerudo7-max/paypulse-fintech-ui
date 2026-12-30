import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ReceiptText, Smartphone, Tv, Wifi, Zap } from 'lucide-react'
import { useState } from 'react'
import type { ReceiptData } from './ReceiptModal'

interface QuickBillPreviewProps {
  onOpenReceipt: (receipt: ReceiptData) => void
}

type BillCategory = 'airtime' | 'data' | 'electricity' | 'cable'

interface BillConfig {
  label: string
  icon: typeof Smartphone
  providers: string[]
  presets: { label: string; price: number }[]
  cashbackRate: number
}

const BILL_CATEGORIES: Record<BillCategory, BillConfig> = {
  airtime: {
    label: 'Airtime',
    icon: Smartphone,
    providers: ['MTN', 'Airtel', 'Glo', '9mobile'],
    presets: [
      { label: '₦500', price: 500 },
      { label: '₦1,000', price: 1000 },
      { label: '₦2,000', price: 2000 },
      { label: '₦5,000', price: 5000 },
    ],
    cashbackRate: 0.03,
  },
  data: {
    label: 'Data',
    icon: Wifi,
    providers: ['MTN Data', 'Airtel Data', 'Glo Data', '9mobile Data'],
    presets: [
      { label: '1.5GB • ₦1,000', price: 1000 },
      { label: '4.5GB • ₦2,000', price: 2000 },
      { label: '10GB • ₦3,500', price: 3500 },
      { label: '25GB • ₦7,500', price: 7500 },
    ],
    cashbackRate: 0.03,
  },
  electricity: {
    label: 'Electricity',
    icon: Zap,
    providers: ['IKEDC Prepaid', 'EKEDC Prepaid', 'AEDC Prepaid', 'IBEDC Prepaid'],
    presets: [
      { label: '₦5,000', price: 5000 },
      { label: '₦10,000', price: 10000 },
      { label: '₦20,000', price: 20000 },
      { label: '₦50,000', price: 50000 },
    ],
    cashbackRate: 0.015,
  },
  cable: {
    label: 'Cable TV',
    icon: Tv,
    providers: ['DStv', 'GOtv', 'Startimes', 'Showmax'],
    presets: [
      { label: 'Compact • ₦15,700', price: 15700 },
      { label: 'Confam • ₦9,300', price: 9300 },
      { label: 'Jolli • ₦4,850', price: 4850 },
      { label: 'Basic • ₦3,300', price: 3300 },
    ],
    cashbackRate: 0.02,
  },
}

export function QuickBillPreview({ onOpenReceipt }: QuickBillPreviewProps) {
  const [category, setCategory] = useState<BillCategory>('airtime')
  const [providerIdx, setProviderIdx] = useState(0)
  const [presetIdx, setPresetIdx] = useState(1)
  const [previewDone, setPreviewDone] = useState(false)

  const config = BILL_CATEGORIES[category]
  const selectedProvider = config.providers[providerIdx] ?? config.providers[0]
  const selectedPreset = config.presets[presetIdx] ?? config.presets[0]
  const cashback = Math.round(selectedPreset.price * config.cashbackRate)

  const handleCategoryChange = (next: BillCategory) => {
    setCategory(next)
    setProviderIdx(0)
    setPresetIdx(1)
    setPreviewDone(false)
  }

  const handleViewBillReceipt = () => {
    onOpenReceipt({
      id: `PP-BILL-${Math.floor(100000 + Math.random() * 900000)}`,
      title: `${selectedProvider} (${selectedPreset.label})`,
      category: `${config.label} Payment`,
      recipient: selectedProvider,
      bankOrProvider: selectedProvider,
      amount: selectedPreset.price,
      fee: 0,
      cashback: `+₦${cashback} cashback`,
      timestamp: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      status: 'Successful',
    })
  }

  return (
    <section
      id="bills-data"
      className="bg-white py-16 transition-colors dark:bg-[#0B0F19] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#6324F5] dark:text-[#A78BFA]">
              Quick Bill Preview
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
              Pay utility bills with zero convenience fees
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-gray-300">
              Switch between Airtime, Data, Electricity, and Cable TV to preview instant fee-free
              checkouts, cashback rewards, and digital receipts—100% client-side.
            </p>

            <div className="mt-8 space-y-3">
              {[
                '₦0.00 convenience fee across all bill categories',
                'Instant cashback credited to your demo rewards wallet',
                'Downloadable mock receipt after every preview',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-[#111827] dark:text-gray-200"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#6324F5] dark:text-[#A78BFA]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive Bill Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#E2DAFF] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(99,36,245,0.16)] dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              {/* Category Tabs */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F5F2FF] p-1.5 dark:bg-gray-800 sm:grid-cols-4">
                {(Object.keys(BILL_CATEGORIES) as BillCategory[]).map((key) => {
                  const TabIcon = BILL_CATEGORIES[key].icon
                  const isActive = category === key
                  return (
                    <button
                      key={key}
                      type="button"
                      id={`bill-tab-${key}`}
                      onClick={() => handleCategoryChange(key)}
                      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                        isActive
                          ? 'bg-[#6324F5] text-white shadow-sm'
                          : 'text-[#4B5563] hover:text-[#111827] dark:text-gray-300 dark:hover:text-white'
                      }`}
                    >
                      <TabIcon className="h-4 w-4" />
                      {BILL_CATEGORIES[key].label}
                    </button>
                  )
                })}
              </div>

              {/* Provider Chips */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400">
                  Select Provider
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {config.providers.map((provider, idx) => (
                    <button
                      key={provider}
                      type="button"
                      onClick={() => {
                        setProviderIdx(idx)
                        setPreviewDone(false)
                      }}
                      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                        providerIdx === idx
                          ? 'border-[#6324F5] bg-[#F5F2FF] text-[#6324F5] dark:border-[#A78BFA] dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]'
                          : 'border-gray-200 bg-white text-[#4B5563] hover:border-[#6324F5]/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
                      }`}
                    >
                      {provider}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount / Plan Presets */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400">
                  Select Package / Amount
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {config.presets.map((preset, idx) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setPresetIdx(idx)
                        setPreviewDone(false)
                      }}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-xs font-bold tabular-nums transition-all ${
                        presetIdx === idx
                          ? 'border-[#6324F5] bg-[#6324F5] text-white shadow-sm'
                          : 'border-gray-200 bg-gray-50/70 text-[#111827] hover:border-[#6324F5]/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fee-Free Breakdown */}
              <div className="mt-6 rounded-2xl border border-[#E9E4FF] bg-[#F5F2FF]/60 p-4 dark:border-gray-800 dark:bg-gray-800/60">
                <div className="flex items-center justify-between text-xs text-[#4B5563] dark:text-gray-400">
                  <span>Provider</span>
                  <span className="font-semibold text-[#111827] dark:text-white">
                    {selectedProvider}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[#4B5563] dark:text-gray-400">
                  <span>Convenience Fee</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ₦0.00 (Free)
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[#4B5563] dark:text-gray-400">
                  <span>Estimated Cashback</span>
                  <span className="font-bold text-[#6324F5] tabular-nums dark:text-[#C4B5FD]">
                    +₦{cashback}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#E2DAFF] pt-3 text-sm font-bold text-[#111827] dark:border-gray-700 dark:text-white">
                  <span>Total Preview</span>
                  <span className="font-display text-lg text-[#6324F5] tabular-nums dark:text-[#C4B5FD]">
                    ₦{selectedPreset.price.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Preview Action */}
              <div className="mt-5">
                <button
                  type="button"
                  id="bill-preview-btn"
                  onClick={() => setPreviewDone(true)}
                  className="w-full cursor-pointer rounded-2xl bg-[#6324F5] py-3.5 text-sm font-semibold text-white shadow-md shadow-[#6324F5]/20 transition-all hover:bg-[#5218DA] active:scale-[0.99]"
                >
                  Preview Fee-Free Checkout
                </button>
              </div>

              <AnimatePresence>
                {previewDone && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 sm:flex-row sm:items-center"
                  >
                    <span className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        Demo preview ready: <strong>{selectedProvider}</strong> for{' '}
                        <strong>₦{selectedPreset.price.toLocaleString()}</strong> with{' '}
                        <strong>₦0.00 fee</strong> and <strong>+₦{cashback}</strong> cashback.
                      </span>
                    </span>
                    <button
                      type="button"
                      id="bill-receipt-btn"
                      onClick={handleViewBillReceipt}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <ReceiptText className="h-3.5 w-3.5" />
                      View Receipt
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
