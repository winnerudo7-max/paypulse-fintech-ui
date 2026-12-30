import { motion } from 'framer-motion'
import { Calculator, Sparkles, TrendingUp } from 'lucide-react'
import { useState } from 'react'

type PlanType = 'flexible' | 'target'

const PLAN_RATES: Record<PlanType, { label: string; annualRate: number; cashbackRate: number; desc: string }> = {
  flexible: {
    label: 'Flexible Vault',
    annualRate: 0.14,
    cashbackRate: 0.005,
    desc: 'Withdraw anytime • 14% p.a. illustrative yield',
  },
  target: {
    label: 'Target Lock',
    annualRate: 0.18,
    cashbackRate: 0.01,
    desc: 'Fixed goal period • 18% p.a. illustrative yield',
  },
}

const formatNairaWhole = (value: number) =>
  new Intl.NumberFormat('en-NG', {
    maximumFractionDigits: 0,
  }).format(Math.round(value))

export function SavingsEstimator() {
  const [amount, setAmount] = useState(250000)
  const [months, setMonths] = useState(6)
  const [plan, setPlan] = useState<PlanType>('flexible')

  const { annualRate, cashbackRate, desc } = PLAN_RATES[plan]
  const projectedInterest = amount * annualRate * (months / 12)
  const cashbackBonus = amount * cashbackRate
  const totalValue = amount + projectedInterest + cashbackBonus

  const amountPercent = ((amount - 10000) / (5000000 - 10000)) * 100
  const monthPercent = ((months - 1) / (12 - 1)) * 100

  return (
    <section
      id="savings"
      className="bg-[#F5F2FF]/70 py-16 transition-colors dark:bg-[#0F1524] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#6324F5] dark:text-[#A78BFA]">
            Interactive Savings & Cashback Estimator
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
            Watch your Naira grow effortlessly
          </h2>
          <p className="mt-3 text-base text-[#4B5563] dark:text-gray-300">
            Slide to preview illustrative interest and welcome cashback on your savings goal.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-12 grid gap-8 rounded-3xl border border-[#E2DAFF] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(99,36,245,0.16)] dark:border-gray-800 dark:bg-gray-900 sm:p-10 lg:grid-cols-12"
        >
          {/* Controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* Plan Selector */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400">
                Choose Savings Mode
              </span>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {(['flexible', 'target'] as const).map((key) => {
                  const active = plan === key
                  return (
                    <button
                      key={key}
                      type="button"
                      id={`savings-plan-${key}`}
                      onClick={() => setPlan(key)}
                      className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-[#6324F5] bg-[#F5F2FF] shadow-sm dark:border-[#A78BFA] dark:bg-[#6324F5]/20'
                          : 'border-gray-200 bg-white hover:border-[#6324F5]/40 dark:border-gray-700 dark:bg-gray-800/60 dark:hover:border-[#A78BFA]/40'
                      }`}
                    >
                      <p className="font-display text-sm font-bold text-[#111827] dark:text-white">
                        {PLAN_RATES[key].label}
                      </p>
                      <p className="mt-1 text-xs text-[#4B5563] dark:text-gray-300">
                        {(PLAN_RATES[key].annualRate * 100).toFixed(0)}% p.a. illustrative
                      </p>
                    </button>
                  )
                })}
              </div>
              <p className="mt-2.5 text-xs text-[#4B5563] dark:text-gray-400">{desc}</p>
            </div>

            {/* Deposit Amount Slider */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="savings-amount-slider"
                  className="text-sm font-semibold text-[#111827] dark:text-white"
                >
                  Deposit Amount
                </label>
                <span className="rounded-xl bg-[#F5F2FF] px-3 py-1 font-display text-lg font-extrabold text-[#6324F5] tabular-nums dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]">
                  ₦{formatNairaWhole(amount)}
                </span>
              </div>
              <input
                id="savings-amount-slider"
                type="range"
                min={10000}
                max={5000000}
                step={10000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #6324F5 ${amountPercent}%, #E9E4FF ${amountPercent}%)`,
                }}
                className="paypulse-slider mt-4 w-full"
              />
              <div className="mt-2 flex justify-between text-xs font-medium text-[#4B5563] tabular-nums dark:text-gray-400">
                <span>₦10,000</span>
                <span>₦2,500,000</span>
                <span>₦5,000,000</span>
              </div>
            </div>

            {/* Duration Slider */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="savings-duration-slider"
                  className="text-sm font-semibold text-[#111827] dark:text-white"
                >
                  Duration
                </label>
                <span className="rounded-xl bg-[#F5F2FF] px-3 py-1 font-display text-lg font-extrabold text-[#6324F5] tabular-nums dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]">
                  {months} {months === 1 ? 'month' : 'months'}
                </span>
              </div>
              <input
                id="savings-duration-slider"
                type="range"
                min={1}
                max={12}
                step={1}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #6324F5 ${monthPercent}%, #E9E4FF ${monthPercent}%)`,
                }}
                className="paypulse-slider mt-4 w-full"
              />
              <div className="mt-2 flex justify-between text-xs font-medium text-[#4B5563] tabular-nums dark:text-gray-400">
                <span>1 month</span>
                <span>6 months</span>
                <span>12 months</span>
              </div>
            </div>
          </div>

          {/* Output Summary Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#6324F5] to-[#7B3FF2] p-7 text-white lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-semibold">
                <Calculator className="h-3.5 w-3.5" />
                Illustrative Projection
              </div>

              <p className="mt-6 text-sm text-white/80">Estimated Total Maturity</p>
              <p
                id="savings-total-output"
                className="mt-1 font-display text-4xl font-extrabold tracking-tight tabular-nums"
              >
                ₦{formatNairaWhole(totalValue)}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/20 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Principal Deposit</span>
                  <span className="font-semibold tabular-nums">₦{formatNairaWhole(amount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-white/80">
                    <TrendingUp className="h-4 w-4 text-[#DDD6FE]" />
                    Projected Interest
                  </span>
                  <span className="font-semibold text-[#DDD6FE] tabular-nums">
                    +₦{formatNairaWhole(projectedInterest)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-white/80">
                    <Sparkles className="h-4 w-4 text-[#DDD6FE]" />
                    Cashback Bonus
                  </span>
                  <span className="font-semibold text-[#DDD6FE] tabular-nums">
                    +₦{formatNairaWhole(cashbackBonus)}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-white/10 p-3 text-[11px] leading-relaxed text-white/80">
              Client-side educational estimate only. Figures are illustrative and do not represent
              a live financial product or guaranteed return.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
