import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Download,
  GraduationCap,
  Loader2,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  GUIDE_DEVELOPERS,
  GUIDE_INTRO,
  GUIDE_LECTURER,
  GUIDE_META,
  GUIDE_MODULES,
  GUIDE_QUICK_STEPS,
} from '../lib/guideContent';
import { downloadGuidePdf } from '../lib/guideDownload';

type GuideSectionTab = 'ringkasan' | 'modul' | 'tim';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf?: () => void;
}

const SECTION_TABS: { id: GuideSectionTab; label: string }[] = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'modul', label: 'Lima Menu' },
  { id: 'tim', label: 'Tim & Dosen' },
];

export function GuideModal({ open, onClose, onDownloadPdf }: GuideModalProps) {
  const [activeSection, setActiveSection] = useState<GuideSectionTab>('ringkasan');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setDownloadError(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await downloadGuidePdf();
      onDownloadPdf?.();
    } catch (err) {
      setDownloadError(
        err instanceof Error
          ? err.message
          : 'Gagal mengunduh berkas PDF. Silakan coba lagi.'
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      {/* Subtle Frosted Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 bg-[#0B1736]/38 backdrop-blur-[4px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Clean Modern Light-Surface Modal Shell */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[88dvh] w-full max-w-[660px] flex-col overflow-hidden rounded-[22px] border border-[#E2EAF6] bg-white shadow-[0_28px_72px_-16px_rgba(12,43,126,0.24),0_4px_16px_rgba(12,43,126,0.06)]"
      >
        {/* Top Clean Header (shrink-0 guarantees zero vertical clipping) */}
        <div className="shrink-0 border-b border-[#EDF2FA] bg-white px-5 pt-5 pb-4 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DCE7FF] bg-[#F2F6FF]">
                <BrandLogo variant="color" className="h-[20px] w-[26px]" />
              </div>
              <div className="min-w-0">
                <h2
                  id="guide-modal-title"
                  className="font-display text-[17.5px] font-bold tracking-tight text-[#0F172A] sm:text-[19px] leading-snug"
                >
                  Buku Panduan {GUIDE_META.productName}
                </h2>
                <p className="mt-0.5 text-[12px] text-[#64748B] truncate">
                  {GUIDE_META.edition} &middot; {GUIDE_META.pageCount} Halaman PDF
                  <span className="hidden sm:inline"> &middot; Dilengkapi tangkapan layar aplikasi</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela buku panduan"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1562FF]"
            >
              <X className="h-[18px] w-[18px]" />
            </button>
          </div>

          {/* Sleek Segmented Control */}
          <div
            role="tablist"
            aria-label="Bagian pratinjau buku panduan"
            className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-[#F3F6FC] p-1"
          >
            {SECTION_TABS.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSection(tab.id)}
                  className={`rounded-[9px] px-3 py-2 text-[12.5px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1562FF] ${
                    isActive
                      ? 'bg-white text-[#0C2B7E] shadow-[0_1px_3px_rgba(12,43,126,0.10)]'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-5 sm:px-6">
          {activeSection === 'ringkasan' && (
            <div className="space-y-5">
              {/* Visual Preview of Real App Screenshot Included in PDF */}
              <div className="overflow-hidden rounded-2xl border border-[#DCE6F7] bg-[#F8FAFF] shadow-[0_8px_24px_-12px_rgba(12,43,126,0.14)]">
                <div className="flex items-center justify-between border-b border-[#E5EDF8] bg-[#F4F7FD] px-3.5 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#FCA5A5]" />
                    <span className="h-2 w-2 rounded-full bg-[#FCD34D]" />
                    <span className="h-2 w-2 rounded-full bg-[#6EE7B7]" />
                  </div>
                  <span className="font-mono text-[10px] text-[#64748B]">
                    fairpay.app / ringkasan
                  </span>
                  <span className="font-mono text-[9.5px] font-semibold tracking-wider text-[#1562FF] uppercase">
                    Cuplikan PDF
                  </span>
                </div>
                <img
                  src="/assets/guide-preview.jpg"
                  alt="Tampilan utama dashboard FairPay yang dimuat di dalam buku panduan PDF"
                  className="block w-full h-[180px] sm:h-[215px] object-cover object-top"
                />
              </div>

              {/* Grounded Short Overview */}
              <p className="text-[13px] leading-relaxed text-[#334155]">
                {GUIDE_INTRO.body}
              </p>

              {/* Clean 3-Step Strip */}
              <div>
                <div className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                  Mulai Audit dalam Tiga Langkah
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {GUIDE_QUICK_STEPS.map((step) => (
                    <div
                      key={step.number}
                      className="rounded-xl border border-[#E8EEF8] bg-[#FAFBFD] p-3.5"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#1562FF]">
                        {step.number}
                      </span>
                      <h3 className="mt-1.5 text-[13px] font-bold text-[#0F172A] leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-[#64748B]">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'modul' && (
            <div className="overflow-hidden rounded-2xl border border-[#E6EDF8] bg-white divide-y divide-[#EEF2F8]">
              {GUIDE_MODULES.map((mod) => (
                <div key={mod.number} className="px-4 py-3.5 transition-colors hover:bg-[#FAFCFF]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 min-w-[26px] items-center justify-center rounded-lg bg-[#EEF4FF] px-1.5 font-mono text-[11px] font-bold text-[#1562FF]">
                        {mod.number}
                      </span>
                      <h3 className="text-[14px] font-bold text-[#0F172A]">
                        {mod.tabName}
                      </h3>
                    </div>
                    <span className="font-mono text-[10.5px] font-medium text-[#64748B]">
                      {mod.subtitle}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#475569]">
                    {mod.description}
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#0C2B7E]">
                    <span className="font-semibold">Tips:</span> {mod.tip}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'tim' && (
            <div className="space-y-4">
              {/* Developer List */}
              <div className="overflow-hidden rounded-2xl border border-[#E6EDF8] bg-white">
                <div className="flex items-center justify-between border-b border-[#EEF2F8] bg-[#FAFBFD] px-4 py-2.5">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[#64748B] uppercase">
                    Tim Pengembang
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#0C2B7E]">
                    {GUIDE_META.groupName}
                  </span>
                </div>
                <div className="divide-y divide-[#EEF2F8]">
                  {GUIDE_DEVELOPERS.map((dev) => (
                    <div
                      key={dev.nim}
                      className="flex items-start justify-between gap-3 px-4 py-3.5"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-[12px] font-bold"
                          style={{ background: dev.bgHex, color: dev.accentHex }}
                        >
                          {dev.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-bold text-[#0F172A]">
                            {dev.name}
                          </div>
                          <div className="text-[11.5px] font-medium text-[#1562FF]">
                            {dev.role}
                          </div>
                          <p className="mt-1 text-[11.5px] leading-relaxed text-[#64748B]">
                            {dev.summary}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-lg bg-[#F1F5F9] px-2 py-1 font-mono text-[11px] font-semibold text-[#334155] tabular-nums">
                        {dev.nim}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lecturer Card */}
              <div className="rounded-2xl border border-[#D8E5FA] bg-[#F5F9FF] p-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0C2B7E] text-white">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#1562FF] uppercase">
                      {GUIDE_LECTURER.roleLabel}
                    </div>
                    <div className="mt-0.5 text-[15px] font-bold text-[#0F172A]">
                      {GUIDE_LECTURER.name}
                    </div>
                    <div className="text-[12px] font-medium text-[#0C2B7E]">
                      {GUIDE_LECTURER.course}
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#475569]">
                      {GUIDE_LECTURER.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Clean Footer (shrink-0 guarantees zero clipping) */}
        <div className="shrink-0 border-t border-[#EDF2FA] bg-[#FAFBFD] px-5 py-3.5 sm:px-6">
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 text-[12px]">
              {downloadError ? (
                <div className="flex items-center gap-1.5 font-medium text-[#DC2626]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span className="truncate">{downloadError}</span>
                </div>
              ) : (
                <span className="text-[#64748B]">
                  Format <span className="font-mono font-semibold text-[#334155]">PDF A4</span> &middot; Siap dibaca maupun dicetak
                </span>
              )}
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2.5 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-[#EEF2F7] hover:text-[#0F172A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1562FF]"
              >
                Tutup
              </button>
              <button
                type="button"
                disabled={isDownloading}
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1562FF] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_2px_10px_rgba(21,98,255,0.22)] transition-all hover:bg-[#0E51DB] active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1562FF] focus-visible:ring-offset-2"
              >
                {isDownloading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                <span>{isDownloading ? 'Menyiapkan PDF...' : 'Unduh Panduan (PDF)'}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
