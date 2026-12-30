import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Smartphone, Tv, Wifi, Zap } from 'lucide-react'
import { useState } from 'react'

type BillCategory = 'airtime' | 'data' | 'electricity' | 'cable'

interface BillConfig {
  label: string
  icon: typeof Smartphone
  providers: string[]
  presets: { label: string; price: number }[]
  cashbackRate: number
  identifierLabel: string
  identifierPlaceholder: string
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
    identifierLabel: 'Phone Number (Demo)',
    identifierPlaceholder: '0803 000 0000',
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
    identifierLabel: 'Phone Number (Demo)',
    identifierPlaceholder: '0802 000 0000',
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
    identifierLabel: 'Meter Number (Demo)',
    identifierPlaceholder: '4501 2345 678',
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
    identifierLabel: 'Smartcard / IUC (Demo)',
    identifierPlaceholder: '7023 4567 89',
  },
}

export function QuickBillPreview() {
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

  return (
    <section id="bills-data" className="bg-white py-16 sm:py-24">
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
            <p className="text-xs font-bold uppercase tracking-widest text-[#6324F5]">
              Quick Bill Preview
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Pay utility bills with zero convenience fees
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              Switch between Airtime, Data, Electricity, and Cable TV to preview instant fee-free
              checkouts and cashback rewards—100% client-side, no real payment details required.
            </p>

            <div className="mt-8 space-y-3">
              {[
                '₦0.00 convenience fee across all bill categories',
                'Instant cashback credited to your demo rewards wallet',
                'Clear itemized preview before confirmation',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-medium text-[#111827]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#6324F5]" />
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
            <div className="rounded-3xl border border-[#E2DAFF] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(99,36,245,0.16)] sm:p-8">
              {/* Category Tabs */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F5F2FF] p-1.5 sm:grid-cols-4">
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
                          : 'text-[#4B5563] hover:text-[#111827]'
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
                <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">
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
                          ? 'border-[#6324F5] bg-[#F5F2FF] text-[#6324F5]'
                          : 'border-gray-200 bg-white text-[#4B5563] hover:border-[#6324F5]/40'
                      }`}
                    >
                      {provider}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount / Plan Presets */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">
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
                          : 'border-gray-200 bg-gray-50/70 text-[#111827] hover:border-[#6324F5]/40'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fee-Free Breakdown */}
              <div className="mt-6 rounded-2xl border border-[#E9E4FF] bg-[#F5F2FF]/60 p-4">
                <div className="flex items-center justify-between text-xs text-[#4B5563]">
                  <span>Provider</span>
                  <span className="font-semibold text-[#111827]">{selectedProvider}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[#4B5563]">
                  <span>Convenience Fee</span>
                  <span className="font-bold text-emerald-600">₦0.00 (Free)</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[#4B5563]">
                  <span>Estimated Cashback</span>
                  <span className="font-bold text-[#6324F5] tabular-nums">+₦{cashback}</span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#E2DAFF] pt-3 text-sm font-bold text-[#111827]">
                  <span>Total Preview</span>
                  <span className="font-display text-lg text-[#6324F5] tabular-nums">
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
                    className="mt-4 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      Demo preview ready: <strong>{selectedProvider}</strong> for{' '}
                      <strong>₦{selectedPreset.price.toLocaleString()}</strong> with{' '}
                      <strong>₦0.00 fee</strong> and <strong>+₦{cashback}</strong> cashback.
                    </span>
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
