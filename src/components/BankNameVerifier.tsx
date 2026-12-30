import { AnimatePresence, motion } from 'framer-motion'
import { Building2, CheckCircle2, Loader2, ReceiptText, SearchCheck, UserCheck } from 'lucide-react'
import { useState } from 'react'
import type { ReceiptData } from './ReceiptModal'

interface BankNameVerifierProps {
  onOpenReceipt: (receipt: ReceiptData) => void
}

const NIGERIAN_BANKS = [
  'Access Bank',
  'GTBank (Guaranty Trust)',
  'Zenith Bank',
  'UBA (United Bank for Africa)',
  'First Bank of Nigeria',
  'Kuda Microfinance Bank',
  'OPay Digital Services',
  'Moniepoint MFB',
  'Stanbic IBTC Bank',
  'Fidelity Bank',
]

const SAMPLE_DIRECTORY: Record<string, string> = {
  '0123456789': 'ADEWALE TUNDE OLUMIDE',
  '2048192034': 'CHIDINMA GRACE NWOSU',
  '8102345678': 'IBRAHIM MUSA BELLO',
}

const FALLBACK_NAMES = [
  'OLUWASEUN DAVID ADEYEMI',
  'AMAKA BLESSING OKAFOR',
  'YUSUF ABDULLAHI DANJUMA',
  'IFEANYI MICHAEL EZE',
  'ZAINAB FATIMA SULAIMAN',
  'BABATUNDE SAMUEL OGUNLEYE',
]

function resolveMockAccountName(bank: string, accountNumber: string): string {
  if (SAMPLE_DIRECTORY[accountNumber]) {
    return SAMPLE_DIRECTORY[accountNumber]
  }
  const seed = `${bank}:${accountNumber}`
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return FALLBACK_NAMES[seed % FALLBACK_NAMES.length]
}

export function BankNameVerifier({ onOpenReceipt }: BankNameVerifierProps) {
  const [bank, setBank] = useState(NIGERIAN_BANKS[0])
  const [accountNumber, setAccountNumber] = useState('0123456789')
  const [isVerifying, setIsVerifying] = useState(false)
  const [verifiedName, setVerifiedName] = useState<string | null>('ADEWALE TUNDE OLUMIDE')
  const [verifiedBank, setVerifiedBank] = useState<string>(NIGERIAN_BANKS[0])
  const [verifiedAcct, setVerifiedAcct] = useState<string>('0123456789')
  const [error, setError] = useState<string | null>(null)
  const [transferAmount, setTransferAmount] = useState('12500')

  const runVerify = (targetBank: string, targetAcct: string) => {
    const clean = targetAcct.replace(/\D/g, '')
    if (clean.length !== 10) {
      setError('Please enter a valid 10-digit NUBAN account number.')
      setVerifiedName(null)
      return
    }
    setError(null)
    setIsVerifying(true)
    setTimeout(() => {
      setVerifiedName(resolveMockAccountName(targetBank, clean))
      setVerifiedBank(targetBank)
      setVerifiedAcct(clean)
      setIsVerifying(false)
    }, 380)
  }

  const handlePresetClick = (presetAcct: string, presetBank: string) => {
    setAccountNumber(presetAcct)
    setBank(presetBank)
    runVerify(presetBank, presetAcct)
  }

  const handleGenerateReceipt = () => {
    if (!verifiedName) return
    const parsedAmount = Math.max(100, Number(transferAmount.replace(/\D/g, '')) || 12500)
    onOpenReceipt({
      id: `PP-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      title: `Transfer to ${verifiedName}`,
      category: 'Instant Bank Transfer',
      recipient: verifiedName,
      bankOrProvider: verifiedBank,
      accountOrRef: verifiedAcct,
      amount: parsedAmount,
      fee: 0,
      cashback: `+₦${Math.min(150, Math.round(parsedAmount * 0.005))} bonus`,
      timestamp: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      status: 'Successful',
    })
  }

  return (
    <section
      id="verifier"
      className="bg-[#F5F2FF]/50 py-16 transition-colors dark:bg-[#0F1524] sm:py-24"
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
              Bank Name Verifier & Receipt
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
              Verify any recipient name before you send
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-gray-300">
              Select a bank and enter any 10-digit NUBAN account number to preview instant
              account-name resolution and generate a downloadable mock transfer receipt.
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400">
                Try a 1-Click Sample Account
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handlePresetClick('0123456789', 'Access Bank')}
                  className="cursor-pointer rounded-xl border border-[#E2DAFF] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#6324F5] hover:text-[#6324F5] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-[#A78BFA]"
                >
                  Access • 0123456789
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetClick('2048192034', 'GTBank (Guaranty Trust)')}
                  className="cursor-pointer rounded-xl border border-[#E2DAFF] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#6324F5] hover:text-[#6324F5] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-[#A78BFA]"
                >
                  GTBank • 2048192034
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetClick('8102345678', 'OPay Digital Services')}
                  className="cursor-pointer rounded-xl border border-[#E2DAFF] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#6324F5] hover:text-[#6324F5] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-[#A78BFA]"
                >
                  OPay • 8102345678
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Verifier Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#E2DAFF] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(99,36,245,0.16)] dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="verifier-bank-select"
                    className="block text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400"
                  >
                    Select Bank
                  </label>
                  <div className="relative mt-2">
                    <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6324F5] dark:text-[#A78BFA]" />
                    <select
                      id="verifier-bank-select"
                      value={bank}
                      onChange={(e) => setBank(e.target.value)}
                      className="w-full rounded-xl border border-[#E2DAFF] bg-white py-3 pr-3 pl-10 text-sm font-medium text-[#111827] focus:border-[#6324F5] focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                    >
                      {NIGERIAN_BANKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="verifier-account-input"
                    className="block text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400"
                  >
                    10-Digit Account Number
                  </label>
                  <input
                    id="verifier-account-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    value={accountNumber}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 10)
                      setAccountNumber(digits)
                      setError(null)
                    }}
                    placeholder="e.g. 0123456789"
                    className="mt-2 w-full rounded-xl border border-[#E2DAFF] bg-white px-4 py-3 font-mono text-sm font-semibold tracking-wider text-[#111827] placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-gray-400 focus:border-[#6324F5] focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                  />
                </div>
              </div>

              <button
                type="button"
                id="verifier-submit-btn"
                onClick={() => runVerify(bank, accountNumber)}
                disabled={isVerifying}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#6324F5] py-3.5 text-sm font-semibold text-white shadow-md shadow-[#6324F5]/20 transition-all hover:bg-[#5218DA] disabled:opacity-70"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Resolving Account Name...
                  </>
                ) : (
                  <>
                    <SearchCheck className="h-4 w-4" />
                    Verify Account Name
                  </>
                )}
              </button>

              {error && (
                <p className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {error}
                </p>
              )}

              {/* Verified Result + Receipt Generator */}
              <AnimatePresence mode="wait">
                {verifiedName && !isVerifying && (
                  <motion.div
                    key={`${verifiedBank}-${verifiedAcct}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 dark:border-emerald-800/60 dark:bg-emerald-950/30"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
                          <UserCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Verified Account Name (Demo)
                          </p>
                          <p
                            id="verifier-resolved-name"
                            className="mt-0.5 font-display text-lg font-extrabold text-[#111827] dark:text-white"
                          >
                            {verifiedName}
                          </p>
                          <p className="text-xs text-[#4B5563] dark:text-gray-300">
                            {verifiedBank} • <span className="font-mono">{verifiedAcct}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-2.5 border-t border-emerald-200/80 pt-4 dark:border-emerald-800/50 sm:flex-row sm:items-center">
                      <div className="relative flex-1">
                        <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-bold text-[#4B5563] dark:text-gray-400">
                          ₦
                        </span>
                        <input
                          id="verifier-amount-input"
                          type="text"
                          inputMode="numeric"
                          value={transferAmount}
                          onChange={(e) => setTransferAmount(e.target.value.replace(/\D/g, ''))}
                          aria-label="Mock transfer amount in Naira"
                          className="w-full rounded-xl border border-emerald-200 bg-white py-2.5 pr-3 pl-8 text-sm font-bold text-[#111827] tabular-nums focus:border-[#6324F5] focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                        />
                      </div>
                      <button
                        type="button"
                        id="verifier-receipt-btn"
                        onClick={handleGenerateReceipt}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F2937] dark:bg-[#6324F5] dark:hover:bg-[#5218DA]"
                      >
                        <ReceiptText className="h-4 w-4" />
                        Simulate & View Receipt
                      </button>
                    </div>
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
