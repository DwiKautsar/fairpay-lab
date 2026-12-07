import { ArrowRight, Globe, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import type { CurrencyDisplayMode } from '../types/fairpay';
import { BrandLogo } from './BrandLogo';
import { AppFooter } from './AppFooter';
import { RevealUp, TypingHeading } from './MotionPrimitives';

interface WelcomeScreenProps {
  isReady?: boolean;
  onEnterDashboard: (mode: CurrencyDisplayMode) => void;
}

const PILLARS = [
  {
    index: '01',
    title: 'Uji Normalitas (Shapiro–Wilk)',
    description:
      'Deteksi outlier dan kemiringan distribusi gaji dengan transformasi log serta Q-Q Plot.',
  },
  {
    index: '02',
    title: 'Uji Homogenitas (Levene)',
    description:
      'Bandingkan konsistensi rentang varians gaji antarkelompok gender atau divisi.',
  },
  {
    index: '03',
    title: 'Uji Linearitas Regresi',
    description:
      'Deteksi titik jenuh karir lewat regresi linear vs kuadratik dan uji F-Deviasi.',
  },
  {
    index: '04',
    title: 'Simulator Kebijakan & Tawaran',
    description:
      'Simulasikan subsidi gaji bawah, bonus loyalitas, serta rentang tawaran kandidat.',
  },
];

export function WelcomeScreen({ isReady = true, onEnterDashboard }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="fairpay-welcome-bg fairpay-welcome-viewport relative flex flex-col overflow-x-clip text-[#0F172A]"
    >
      {/* FairPay Geometric Brand Pattern (subtle 4% opacity across full white-to-blue gradient) */}
      <img
        src="/assets/aistudio/pattern-fairpay_ce12d3c6.svg"
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.04] select-none"
      />

      {/* Seamless Top Bar (Blends directly into top-white canvas with zero hard crop edge) */}
      <header className="relative z-10 w-full shrink-0 bg-transparent">
        <div className="mx-auto flex h-16 lg:h-[68px] w-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3 shrink-0">
            <BrandLogo variant="color" className="h-[28px] w-[36px] shrink-0" />
            <span className="font-display text-[19px] font-bold tracking-tight text-[#0B1221] whitespace-nowrap">
              FairPay
            </span>
          </div>
        </div>
      </header>

      {/* Main Editorial Hero (Vertically centered within remaining 100dvh on desktop & tablet landscape) */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 items-center px-5 pt-2 pb-10 sm:px-8 sm:pt-4 sm:pb-12 lg:px-10 lg:py-4">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[1.06fr_1.04fr] lg:gap-10 items-center">
          {/* Left Column: Crisp Editorial Proposition + Single Primary CTA */}
          <div className="flex flex-col justify-center">
            <TypingHeading
              text="Uji keadilan struktur gaji secara objektif, bukan asumsi."
              highlightPhrase="secara objektif"
              highlightClassName="text-[#1562FF]"
              start={isReady}
              speedMs={38}
              delayMs={180}
              className="font-display text-[30px] sm:text-[40px] lg:text-[clamp(2.15rem,3.15vw,2.85rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1221] [text-wrap:balance]"
            />

            <RevealUp delay={0.14} y={14}>
              <p className="mt-4 max-w-[54ch] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#475569]">
                <strong className="font-semibold text-[#0F172A]">FairPay</strong> adalah ruang kerja
                audit kompensasi yang menerjemahkan data penggajian menjadi diagnosis statistika
                formal. Unggah dataset organisasi Anda atau gunakan data publik bawaan untuk
                mengevaluasi normalitas, kesetaraan varians, serta dampak simulasi kebijakan secara
                real-time.
              </p>
            </RevealUp>

            {/* Primary Dual-Mode CTA: Native Dataset Currency vs Auto-Convert to IDR */}
            <RevealUp delay={0.22} y={16} className="mt-6 flex flex-col items-start gap-2.5 w-full max-w-[540px]">
              <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
                <motion.button
                  type="button"
                  onClick={() => onEnterDashboard('dataset')}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  className="group flex flex-col items-start justify-between rounded-xl bg-[#1562FF] px-4 py-3 text-left text-white shadow-[0_12px_28px_rgba(21,98,255,0.26)] transition-colors duration-200 hover:bg-[#0E51DB] hover:shadow-[0_16px_34px_rgba(21,98,255,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1562FF] focus-visible:ring-offset-2 cursor-pointer"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold leading-snug">
                      <Globe className="h-4 w-4 shrink-0 text-[#BFDBFE]" />
                      <span>Sesuai Mata Uang Dataset</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                  <span className="mt-1 text-[11.5px] text-[#DBEAFE] leading-snug">
                    Ikuti simbol asli dataset (USD, EUR, IDR, dll.)
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => onEnterDashboard('convert_idr')}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  className="group flex flex-col items-start justify-between rounded-xl border border-[#CBD9F6] bg-white px-4 py-3 text-left text-[#0C2B7E] shadow-[0_6px_18px_rgba(12,43,126,0.08)] transition-colors duration-200 hover:border-[#1562FF] hover:bg-[#F5F9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1562FF] focus-visible:ring-offset-2 cursor-pointer"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold leading-snug">
                      <RefreshCw className="h-4 w-4 shrink-0 text-[#1562FF]" />
                      <span>Konversi ke Rupiah (Rp)</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#1562FF] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                  <span className="mt-1 text-[11.5px] text-[#5B6B84] leading-snug">
                    Otomatis ubah semua mata uang ke IDR
                  </span>
                </motion.button>
              </div>

              <p className="text-[12px] sm:text-[12.5px] text-[#5B6B84]">
                Mode mata uang tetap dapat diubah kapan saja melalui panel Filter di dashboard.
              </p>
            </RevealUp>

            {/* Quiet Quantitative Context Strip */}
            <RevealUp
              delay={0.3}
              y={16}
              className="mt-7 grid grid-cols-3 gap-4 border-t border-[#0C2B7E]/10 pt-5 max-w-lg"
            >
              <div>
                <div className="font-mono text-[19px] sm:text-[21px] font-bold text-[#0C2B7E] tabular-nums">
                  3 Uji
                </div>
                <div className="mt-0.5 text-[11.5px] sm:text-[12px] text-[#5B6B84]">
                  Normalitas, Levene &amp; Regresi
                </div>
              </div>
              <div>
                <div className="font-mono text-[19px] sm:text-[21px] font-bold text-[#0C2B7E] tabular-nums">
                  α = 0,05
                </div>
                <div className="mt-0.5 text-[11.5px] sm:text-[12px] text-[#5B6B84]">
                  Ambang signifikansi baku
                </div>
              </div>
              <div>
                <div className="font-mono text-[19px] sm:text-[21px] font-bold text-[#0C2B7E] tabular-nums">
                  100%
                </div>
                <div className="mt-0.5 text-[11.5px] sm:text-[12px] text-[#5B6B84]">
                  Simulasi aman di memori
                </div>
              </div>
            </RevealUp>
          </div>

          {/* Right Column: Compact FairPay Navy 2×2 Capabilities Card */}
          <RevealUp delay={0.16} y={20} className="flex">
            <section
              aria-label="Ringkasan kapabilitas FairPay"
              className="fairpay-sidebar-mesh fairpay-card-navy relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.14] p-5 sm:p-6 text-white shadow-[0_22px_52px_-14px_rgba(12,43,126,0.32),0_4px_12px_rgba(12,43,126,0.12),inset_0_1px_0_rgba(255,255,255,0.22)]"
            >
              {/* Single Clean Architectural Ring Motif */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full border-[24px] border-white/[0.07]"
              />

              <div className="relative z-10">
                <div className="text-[11.5px] font-medium tracking-wide text-[#9EB7EC]">
                  Alur Kerja Audit FairPay
                </div>
                <h2 className="mt-1.5 font-display text-[19px] sm:text-[21px] font-bold tracking-tight leading-[1.24] text-white [text-wrap:balance]">
                  Empat modul audit dalam satu ruang kerja terpadu.
                </h2>

                <div className="mt-4.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PILLARS.map((item, idx) => (
                    <motion.div
                      key={item.index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.36,
                        delay: 0.2 + idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex h-full flex-col rounded-[14px] border border-white/[0.11] bg-white/[0.045] p-3.5 transition-colors duration-200 hover:border-white/[0.2] hover:bg-white/[0.08]"
                    >
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#93C5FD] tabular-nums">
                        {item.index}
                      </span>
                      <h3 className="mt-1.5 text-[13.5px] font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[12px] leading-[1.52] text-[#C7D7F8]">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/14 pt-3.5 text-[11.5px] text-[#B7CAF4]">
                <span>Transparansi rumus lengkap di setiap metrik</span>
                <span className="font-mono text-[11px] text-[#93C5FD]">Excel · CSV</span>
              </div>
            </section>
          </RevealUp>
        </div>
      </main>

      <AppFooter variant="welcome" />
    </motion.div>
  );
}
