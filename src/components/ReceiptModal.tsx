import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Copy, Download, Printer, X } from 'lucide-react'
import { useState } from 'react'
import { BrandLogo } from './BrandLogo'

export interface ReceiptData {
  id: string
  title: string
  category: string
  recipient: string
  bankOrProvider: string
  accountOrRef?: string
  amount: number
  fee: number
  cashback?: string
  timestamp: string
  status: 'Successful'
}

interface ReceiptModalProps {
  receipt: ReceiptData | null
  onClose: () => void
}

const formatNaira = (value: number) =>
  new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)

export function ReceiptModal({ receipt, onClose }: ReceiptModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyRef = async () => {
    if (!receipt) return
    try {
      await navigator.clipboard.writeText(receipt.id)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownloadTxt = () => {
    if (!receipt) return
    const lines = [
      '========================================',
      '        PAYPULSE DEMO RECEIPT',
      '  Unofficial Demo - Not Real Money',
      '========================================',
      `Status:           ${receipt.status}`,
      `Amount:           NGN ${formatNaira(receipt.amount)}`,
      `Transaction Fee:  NGN ${formatNaira(receipt.fee)}`,
      `Total Paid:       NGN ${formatNaira(receipt.amount + receipt.fee)}`,
      receipt.cashback ? `Cashback Earned:  ${receipt.cashback}` : '',
      '----------------------------------------',
      `Reference ID:     ${receipt.id}`,
      `Category:         ${receipt.category}`,
      `Recipient:        ${receipt.recipient}`,
      `Bank / Provider:  ${receipt.bankOrProvider}`,
      receipt.accountOrRef ? `Account / Ref:    ${receipt.accountOrRef}` : '',
      `Timestamp:        ${receipt.timestamp}`,
      '========================================',
    ]
      .filter(Boolean)
      .join('\n')

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${receipt.id}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AnimatePresence>
      {receipt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111827]/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[#E2DAFF] bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 bg-[#F5F2FF]/70 px-6 py-4 dark:border-gray-800 dark:bg-gray-800/70">
              <BrandLogo />
              <button
                type="button"
                id="receipt-close-btn"
                onClick={onClose}
                aria-label="Close receipt"
                className="cursor-pointer rounded-xl p-1.5 text-gray-500 transition-colors hover:bg-white hover:text-[#6324F5] dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <div className="text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p
                  id="receipt-modal-title"
                  className="mt-2.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400"
                >
                  Transaction {receipt.status}
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#111827] tabular-nums dark:text-white">
                  ₦{formatNaira(receipt.amount)}
                </p>
                <p className="mt-1 text-xs text-[#4B5563] dark:text-gray-400">{receipt.title}</p>
              </div>

              {/* Dashed receipt divider */}
              <div className="my-5 border-t border-dashed border-gray-200 dark:border-gray-700" />

              <dl className="space-y-3 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4B5563] dark:text-gray-400">Reference ID</dt>
                  <dd className="flex items-center gap-1.5 font-mono font-semibold text-[#111827] dark:text-gray-100">
                    <span>{receipt.id}</span>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      aria-label="Copy reference ID"
                      className="cursor-pointer rounded-md p-1 text-[#6324F5] hover:bg-[#F5F2FF] dark:text-[#C4B5FD] dark:hover:bg-gray-800"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4B5563] dark:text-gray-400">Recipient</dt>
                  <dd className="font-semibold text-[#111827] dark:text-gray-100 text-right">
                    {receipt.recipient}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4B5563] dark:text-gray-400">Bank / Provider</dt>
                  <dd className="font-semibold text-[#111827] dark:text-gray-100 text-right">
                    {receipt.bankOrProvider}
                  </dd>
                </div>

                {receipt.accountOrRef && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4B5563] dark:text-gray-400">Account / Number</dt>
                    <dd className="font-mono font-semibold text-[#111827] dark:text-gray-100">
                      {receipt.accountOrRef}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4B5563] dark:text-gray-400">Transfer Fee</dt>
                  <dd className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    ₦{formatNaira(receipt.fee)}
                  </dd>
                </div>

                {receipt.cashback && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4B5563] dark:text-gray-400">Cashback Reward</dt>
                    <dd className="font-bold text-[#6324F5] dark:text-[#C4B5FD]">
                      {receipt.cashback}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4B5563] dark:text-gray-400">Date & Time</dt>
                  <dd className="font-medium text-[#111827] dark:text-gray-200">
                    {receipt.timestamp}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="receipt-download-btn"
                  onClick={handleDownloadTxt}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E2DAFF] bg-[#F5F2FF] py-2.5 text-xs font-semibold text-[#6324F5] transition-colors hover:bg-[#EBE4FF] dark:border-gray-700 dark:bg-gray-800 dark:text-[#C4B5FD] dark:hover:bg-gray-700"
                >
                  <Download className="h-4 w-4" />
                  Save (.txt)
                </button>
                <button
                  type="button"
                  id="receipt-print-btn"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#6324F5] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5218DA]"
                >
                  <Printer className="h-4 w-4" />
                  Print Receipt
                </button>
              </div>

              <p className="mt-4 text-center text-[11px] text-[#4B5563] dark:text-gray-500">
                Demo receipt generated client-side. Not a real financial transaction.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
