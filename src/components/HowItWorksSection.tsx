'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Creator Uploads Module',
    desc: 'Fill in title, description, cover image, and upload your PDF, EPUB, or image (max 15MB). Set your price in SUI — we handle the percentage math automatically.',
    detail: 'Prices shown to buyers already include the platform cut — you get exactly what you set.',
    accent: '#604cc3',
    side: 'left',
  },
  {
    num: '02',
    title: 'Files Go to Arweave',
    desc: 'Your content is uploaded to Arweave via Irys — permanently stored, censorship-resistant. The transaction hash is your proof of existence.',
    detail: 'Arweave ensures your knowledge survives platform shutdowns, bans, or company closures.',
    accent: '#ff7f3e',
    side: 'right',
  },
  {
    num: '03',
    title: 'Buyer Pays (Any Way They Want)',
    desc: 'Buyer signs in with Google (no wallet needed), picks QRIS, GoPay, or Dana. They pay in IDR — we convert and run the blockchain transaction behind the scenes.',
    detail: 'Sui Sponsored Transactions cover gas — buyers pay Module Price + Platform Fee only.',
    accent: '#604cc3',
    side: 'left',
  },
  {
    num: '04',
    title: 'Smart Contract Splits & Mints',
    desc: 'The Sui Move contract executes: 95% goes to creator wallet, 5% to platform treasury. Buyer receives a minted AccessReceipt NFT — their permanent proof of ownership.',
    detail: 'The AccessReceipt is stored on-chain. It survives everything except a re-org of Sui itself.',
    accent: '#ff7f3e',
    side: 'right',
  },
]

export default function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-it-works" className="relative py-32 px-6">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-xs font-jakarta font-medium text-cs-orange uppercase tracking-widest mb-4 block">
            Simple by Design
          </span>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-cs-cream leading-tight">
            How It Works
          </h2>
          <p className="mt-5 font-jakarta text-cs-muted max-w-lg mx-auto text-base leading-relaxed">
            From upload to ownership in four steps. No crypto jargon, no wallet friction.
          </p>
        </motion.div>

        {/* Steps */}
        <div ref={ref} className="relative space-y-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: step.side === 'left' ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: i * 0.2,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative flex flex-col ${step.side === 'right' ? 'sm:flex-row-reverse' : ''} gap-6 sm:gap-12 items-start`}
            >
              {/* Timeline line */}
              {i < steps.length - 1 && (
                <div
                  className="absolute left-6 sm:left-1/2 top-16 bottom-0 w-px -translate-x-1/2 sm:translate-x-0 sm:-translate-x-1/2"
                  style={{
                    background: `linear-gradient(to bottom, ${step.accent}40, transparent)`,
                    height: 'calc(100% + 3rem)',
                  }}
                />
              )}

              {/* Number badge */}
              <div
                className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-lg z-10"
                style={{
                  background: `${step.accent}25`,
                  color: step.accent,
                  border: `1px solid ${step.accent}40`,
                  boxShadow: `0 0 20px ${step.accent}20`,
                }}
              >
                {step.num}
              </div>

              {/* Card */}
              <div
                className="flex-1 glass rounded-2xl p-7 relative overflow-hidden group"
                style={{ '--accent': step.accent } as React.CSSProperties}
              >
                <div
                  className="absolute top-0 left-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-l-2xl"
                  style={{ background: step.accent }}
                />
                <h3 className="font-syne font-bold text-xl text-cs-cream mb-3">
                  {step.title}
                </h3>
                <p className="font-jakarta text-sm text-cs-muted leading-relaxed mb-4">
                  {step.desc}
                </p>
                <div
                  className="text-xs font-jakarta px-3 py-2 rounded-lg"
                  style={{
                    background: `${step.accent}10`,
                    border: `1px solid ${step.accent}25`,
                    color: step.accent,
                  }}
                >
                  {step.detail}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
