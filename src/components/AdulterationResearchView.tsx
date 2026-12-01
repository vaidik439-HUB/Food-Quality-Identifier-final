/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, BookOpen, ExternalLink, Check, AlertTriangle } from 'lucide-react';
import type { SupportedLanguage } from '../i18n/translations';

interface AdulterationResearchViewProps {
  language: SupportedLanguage;
}

const ADULTERATION_TOPICS = [
  {
    category: 'Milk & Dairy',
    concern: 'Water dilution, detergent, urea, starch, or synthetic milk blending.',
    observable: 'Unusual watery consistency, lack of characteristic creamy aftertaste, or frothing on boiling.',
    labTest: 'Refractometer solids test, lactometer density check, or FSSAI DART reagent testing strips.',
    science: 'Milk fat and solids-not-fat (SNF) percentages must meet statutory standards; urea or detergent added to mask dilution can cause gastrointestinal distress.',
    source: 'FSSAI Detect Adulteration with Rapid Test (DART) Book',
    url: 'https://www.fssai.gov.in/dart/',
  },
  {
    category: 'Edible Oils & Ghee',
    concern: 'Blending with cheap solvent-extracted oils, animal body fat, or argemone oil.',
    observable: 'Rancid varnish odor at room temperature, waxy mouthfeel, or unnatural cloudiness on chilling.',
    labTest: 'Gas chromatography fatty acid profiling or Baudouin test for sesame oil/argemone.',
    science: 'Adulteration with mineral oils or non-edible oils introduces toxic hydrocarbons; FSSAI regulates Total Polar Compounds (TPC) in cooking oils.',
    source: 'FSSAI RUCO & Codex Alimentarius Fats & Oils',
    url: 'https://old.fssai.gov.in/ruco/',
  },
  {
    category: 'Spices (Turmeric, Chilli, Pepper)',
    concern: 'Lead chromate yellow dye in turmeric, brick powder in chilli, papaya seeds in black pepper.',
    observable: 'Unnaturally bright neon hue, heavy sediment residue settling instantly in water, or pungent chemical aroma.',
    labTest: 'Hydrochloric acid test for lead chromate or solvent extraction chromatography.',
    science: 'Lead chromate is a toxic heavy metal salt that accumulates in bone and tissue; FSSAI strictly prohibits non-permitted chemical colorants.',
    source: 'ICMR-NIN & FSSAI Spice Quality Standards',
    url: 'https://www.nin.res.in/',
  },
  {
    category: 'Honey',
    concern: 'Adulteration with high-fructose corn syrup (HFCS), rice syrup, or cane sugar molasses.',
    observable: 'Excessive wateriness, crystallization absence over long storage, or cloying artificial sweetness without floral notes.',
    labTest: 'Stable isotope mass spectrometry (C13/C4 sugar analysis) and nuclear magnetic resonance (NMR).',
    science: 'Pure honey contains complex floral enzymes and pollen grains; commercial sugar syrups evade basic density tests but fail isotopic analysis.',
    source: 'FAO Codex Alimentarius Honey Standards',
    url: 'https://www.fao.org/fao-who-codexalimentarius/en/',
  },
];

export const AdulterationResearchView: React.FC<AdulterationResearchViewProps> = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bv-card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4 text-[#EA7317]" />
          <span>Food Adulteration &amp; Quality Awareness Centre</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white">
          Evidence-Based Guidance on Common Adulterants &amp; Quality Checks
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Rooted in FSSAI DART guidelines and international food standards. Distinguish clearly between what consumers can observe at home and what strictly requires certified laboratory testing.
        </p>

        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 p-4 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-[#EA7317] shrink-0 mt-0.5" />
          <span>
            Never rely on hazardous DIY kitchen chemical experiments or unverified internet myths (such as floating eggs or shiny fruit tests). Certified food safety requires accredited lab analysis.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ADULTERATION_TOPICS.map((topic) => (
          <div key={topic.category} className="bv-card rounded-2xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#BEF264] uppercase">
                Category: {topic.category}
              </span>
              <h2 className="text-lg font-bold text-[#1F2937] dark:text-white">{topic.concern}</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {topic.science}
              </p>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2 text-xs">
                <p className="text-[#1F2937] dark:text-slate-200">
                  <strong>Observable Cues:</strong> {topic.observable}
                </p>
                <p className="text-[#1F2937] dark:text-slate-200">
                  <strong>Lab Verification:</strong> {topic.labTest}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] text-slate-500">{topic.source}</span>
              {topic.url && (
                <a
                  href={topic.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] dark:text-sky-400 hover:underline"
                >
                  <span>Official Guide</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
