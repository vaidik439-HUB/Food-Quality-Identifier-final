import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Barcode,
  Bell,
  BookOpen,
  Camera,
  ExternalLink,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { AppPage } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { APP20_STRINGS } from '../i18n/app20Strings';

interface AboutMethodologyViewProps {
  mode: 'about' | 'methodology';
  language: SupportedLanguage;
  onNavigatePage: (page: AppPage) => void;
}

const REFERENCE_AUTHORITIES = [
  {
    code: '01 · CODEX ALIMENTARIUS',
    title: 'FAO / WHO Codex Alimentarius Commission',
    scope: 'Food labelling standards, mycotoxin maximum limits, spices, and edible oils safety references.',
    url: 'https://www.fao.org/fao-who-codexalimentarius/en/',
  },
  {
    code: '02 · FSSAI DART / RUCO / FoSCoS',
    title: 'Food Safety & Standards Authority of India',
    scope: 'Household adulteration limits (DART), Total Polar Compounds <= 25% frying oil limits (RUCO), and official 14-digit license registry verification.',
    url: 'https://foscos.fssai.gov.in/',
  },
  {
    code: '03 · USDA FSIS & FOODKEEPER',
    title: 'USDA Food Safety & Inspection Service',
    scope: 'Cold storage zones (<= 4°C), Danger Zone 2-hour rule, egg shell safety, and cooked leftovers reheating criteria.',
    url: 'https://www.fsis.usda.gov/food-safety',
  },
  {
    code: '04 · ICMR-NIN INDIA',
    title: 'National Institute of Nutrition',
    scope: 'Dietary hygiene, produce washing practices, and grain/pulse household storage guidance.',
    url: 'https://www.nin.res.in/',
  },
  {
    code: '05 · EFSA SCIENTIFIC OPINIONS',
    title: 'European Food Safety Authority',
    scope: 'Date-marking distinction between Use-By (microbiological safety) and Best-Before (sensory quality).',
    url: 'https://www.efsa.europa.eu/',
  },
  {
    code: '06 · WHO FIVE KEYS',
    title: 'World Health Organization Food Safety',
    scope: 'Keep clean, separate raw and cooked, cook thoroughly, keep food at safe temperatures, and use safe water/raw materials.',
    url: 'https://www.who.int/activities/promoting-safe-food-handling',
  },
];

export const AboutMethodologyView: React.FC<AboutMethodologyViewProps> = ({
  mode,
  language,
  onNavigatePage,
}) => {
  const routes = APP20_STRINGS[language].routes;
  const isAbout = mode === 'about';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header & View Switcher */}
      <div className="bv-card bv-clinical-grid rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#087F5B] dark:text-[#22C55E]">
            {isAbout ? 'PLATFORM ARCHITECTURE · OVERVIEW' : 'EVIDENCE & LIMITATIONS · METHODOLOGY'}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1F2937] dark:text-white">
            {isAbout
              ? 'Built for Practical Kitchen Safety and Scientific Honesty'
              : 'Scientific Methodology, Guardrails, and Verified Authorities'}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] dark:text-slate-300 leading-relaxed">
            {isAbout
              ? 'Food Quality Identifier combines visual freshness screening, GS1 & FSSAI barcode metadata checks, and timezone-aware expiry tracking across desktop web, installable PWA, and upcoming Android & iOS clients.'
              : 'Every indicator in this platform distinguishes clearly between what optical inspection or printed packaging can screen and what strictly requires laboratory or regulatory verification.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigatePage('about')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              isAbout
                ? 'bg-[#087F5B] text-white border-[#087F5B]'
                : 'bg-white dark:bg-slate-900 text-[#1F2937] dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {routes.about}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('methodology')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              !isAbout
                ? 'bg-[#087F5B] text-white border-[#087F5B]'
                : 'bg-white dark:bg-slate-900 text-[#1F2937] dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {routes.methodology}
          </button>
        </div>
      </div>

      {/* Mandatory Scientific Limitation Banner */}
      <div className="bv-card rounded-2xl p-5 sm:p-6 bg-amber-50/70 dark:bg-amber-950/25 border-amber-200/90 dark:border-amber-800/60 flex items-start gap-3.5">
        <AlertTriangle className="w-5 h-5 text-[#EA7317] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-amber-100">
            Visual AI Is a Preliminary Screening Aid — Not Laboratory Testing
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-amber-200/90 leading-relaxed">
            Optical analysis evaluates visible texture, color changes, dehydration, bruising, and surface mold-like spots.
            Camera images cannot detect invisible bacteria (such as <em>Salmonella</em> or <em>Listeria</em>), heat-stable bacterial toxins, mycotoxins, heavy metals, pesticide residues, or chemical adulterants. Always follow Use-By safety dates and discard food if in doubt.
          </p>
        </div>
      </div>

      {isAbout ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="bv-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264]">
                MODULE 01 · VISION SCREENING
              </span>
              <Camera className="w-4 h-4 text-[#087F5B] dark:text-[#22C55E]" />
            </div>
            <h2 className="text-lg font-bold text-[#1F2937] dark:text-white">
              Cloud AI Optical Inspection (No Fake Local Weights)
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
              Images uploaded in Scanner Mode are validated server-side for magic bytes and file limits before Gemini Vision evaluates visible freshness cues. When AI keys are unconfigured or image quality is blurry/poorly lit, the system returns an explicit unavailable or inconclusive notice instead of fabricating scores.
            </p>
          </section>

          <section className="bv-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264]">
                MODULE 02 · BARCODE &amp; FSSAI
              </span>
              <Barcode className="w-4 h-4 text-[#2563EB] dark:text-sky-400" />
            </div>
            <h2 className="text-lg font-bold text-[#1F2937] dark:text-white">
              GS1 Check Digit &amp; Preliminary 14-Digit FSSAI Check
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
              Package barcodes resolve through Open Food Facts with offline IndexedDB caching. GS1 check digits verify code integrity algorithmically. When a 14-digit FSSAI license number is provided or scanned, the parser validates structural digits (license type, state code, year) as a preliminary format check only — final active/cancelled status must be verified on the official{' '}
              <a
                href="https://foscos.fssai.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#087F5B] dark:text-[#22C55E] underline underline-offset-2"
              >
                FSSAI FoSCoS portal
              </a>.
            </p>
          </section>

          <section className="bv-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264]">
                MODULE 03 · ALERT CHANNELS
              </span>
              <Bell className="w-4 h-4 text-[#EA7317]" />
            </div>
            <h2 className="text-lg font-bold text-[#1F2937] dark:text-white">
              Active vs. Future Expiry Alert Delivery
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
              Timezone-aware expiry evaluation (<span className="font-mono text-xs">Asia/Kolkata</span> default) generates deduplicated 3-day, 1-day, expiry-day, and overdue reminders. Active today: In-App Notification Centre and active-session Browser Alerts while a tab is open. Closed-tab background web push and scheduled email reminders remain marked as Future Features.
            </p>
          </section>

          <section className="bv-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264]">
                MODULE 04 · ANDROID &amp; IOS READINESS
              </span>
              <Smartphone className="w-4 h-4 text-[#087F5B] dark:text-[#22C55E]" />
            </div>
            <h2 className="text-lg font-bold text-[#1F2937] dark:text-white">
              Shared Backend Contract for Native Mobile Clients
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
              Core barcode validation, FSSAI structural parsing, timezone reminder boundary math, and server-verified Firebase RBAC live inside shared TypeScript modules and JSON <span className="font-mono text-xs">/api/*</span> endpoints so upcoming Kotlin Android and Swift iOS apps share identical contracts.
            </p>
          </section>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 3-Step Scientific Evaluation Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bv-card rounded-2xl p-6 space-y-2.5">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264]">
                STAGE 01 · SURFACE &amp; IMAGE INTEGRITY
              </span>
              <h2 className="text-base font-bold text-[#1F2937] dark:text-white">
                Magic-Byte Check &amp; Optical Quality Gate
              </h2>
              <p className="text-xs sm:text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
                Every image undergoes client compression and server-side binary header inspection (JPEG, PNG, WebP) with SVG/script rejection. Underexposed, blurry, or ambiguous scenes trigger an explicit inconclusive verdict.
              </p>
            </div>
            <div className="bv-card rounded-2xl p-6 space-y-2.5">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264]">
                STAGE 02 · LABEL CONFIRMATION
              </span>
              <h2 className="text-base font-bold text-[#1F2937] dark:text-white">
                Human-Verified Expiry &amp; Use-By Distinction
              </h2>
              <p className="text-xs sm:text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
                Extracted packaging dates require explicit user confirmation before entering the expiry alert queue, preventing OCR ink smudges from creating silent false confidence around safety-critical Use-By items.
              </p>
            </div>
            <div className="bv-card rounded-2xl p-6 space-y-2.5">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264]">
                STAGE 03 · SECURITY &amp; TELEMETRY
              </span>
              <h2 className="text-base font-bold text-[#1F2937] dark:text-white">
                Verified Admin RBAC &amp; Masked Audit Logs
              </h2>
              <p className="text-xs sm:text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
                Protected routes verify Firebase RS256 ID tokens against Google JWKS, enforce email verification, apply per-IP and per-user quotas, and mask IP/actor metadata in administrative telemetry logs.
              </p>
            </div>
          </div>

          {/* Reference Authorities Grid */}
          <div className="bv-card rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#087F5B] dark:text-[#22C55E]">
                  VERIFIED GUIDANCE SOURCES
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1F2937] dark:text-white mt-1">
                  Standards Referenced in Storage Guides &amp; Alerts
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('storage-guide')}
                className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer self-start"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#087F5B] dark:text-[#22C55E]" />
                <span>{routes.storageGuide}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {REFERENCE_AUTHORITIES.map((ref) => (
                <div
                  key={ref.code}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] font-bold text-[#087F5B] dark:text-[#BEF264]">
                      {ref.code}
                    </p>
                    <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
                      {ref.title}
                    </h3>
                    <p className="text-xs text-[#4B5563] dark:text-slate-300 leading-relaxed">
                      {ref.scope}
                    </p>
                  </div>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] dark:text-sky-400 hover:underline self-start"
                  >
                    <span>Official reference</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action Strip */}
      <div className="bv-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#087F5B]/10 dark:bg-[#22C55E]/15 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-[#087F5B] dark:text-[#22C55E]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1F2937] dark:text-white">
              Ready to screen an item or organize your kitchen inventory?
            </p>
            <p className="text-xs text-[#4B5563] dark:text-slate-300">
              Launch visual inspection, barcode nutrition lookup, or timezone expiry alerts.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigatePage('storage-guide')}
            className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#087F5B] dark:text-[#22C55E]" />
            <span>{routes.storageGuide}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('scanner')}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-[#087F5B] hover:bg-[#066346] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{routes.scanner}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
