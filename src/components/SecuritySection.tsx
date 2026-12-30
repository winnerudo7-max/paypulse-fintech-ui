import { motion } from 'framer-motion'
import { Fingerprint, Headphones, Lock, ShieldCheck } from 'lucide-react'

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description:
      'All session data and transfer payloads are designed around modern TLS and AES-256 encryption standards.',
    badge: 'AES-256 Architecture',
  },
  {
    icon: Fingerprint,
    title: 'PIN & Biometric Protection',
    description:
      'Multi-factor transaction PINs and device biometric prompts help keep unauthorized access out.',
    badge: '2-Step Verification',
  },
  {
    icon: ShieldCheck,
    title: 'Smart Risk Monitoring',
    description:
      'Automated anomaly checks flag unusual login locations or high-value transfers for instant review.',
    badge: 'Real-Time Alerts',
  },
  {
    icon: Headphones,
    title: '24/7 In-App Support',
    description:
      'Round-the-clock help center and dispute tracking so you always have someone in your corner.',
    badge: 'Always-On Care',
  },
]

export function SecuritySection() {
  return (
    <section className="bg-[#111827] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C4B5FD]">
              Security & Trust (Demo)
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Built with layered protection from tap to transfer
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-gray-300">
            Educational fintech UI showcasing modern security patterns. No real banking credentials
            or personal data are collected or stored on this site.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_PILLARS.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-[#C4B5FD]/40 hover:bg-white/[0.08]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6324F5] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-4 inline-block rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-[#DDD6FE]">
                  {pillar.badge}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{pillar.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
