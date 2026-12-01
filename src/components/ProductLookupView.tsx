/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Barcode, ShieldCheck, ExternalLink, Loader2, Sparkles, AlertTriangle } from 'lucide-react';
import type { SupportedLanguage } from '../i18n/translations';
import { lookupOpenFoodFactsBarcode, SAMPLE_BARCODES } from '../services/openFoodFacts';
import type { OpenFoodFactsProduct, PantryItem } from '../types/bioveritas';
import { ProduceImage } from './ProduceImage';

interface ProductLookupViewProps {
  language: SupportedLanguage;
  onSaveProductToPantry: (item: PantryItem) => void;
  isSignedIn: boolean;
  onRequireSignIn: () => void;
}

export const ProductLookupView: React.FC<ProductLookupViewProps> = ({
  language,
  onSaveProductToPantry,
  isSignedIn,
  onRequireSignIn,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<OpenFoodFactsProduct | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const handleSearch = async (barcodeToSearch: string) => {
    setErrorMsg(null);
    setSavedFlag(false);
    setLoading(true);
    try {
      const res = await lookupOpenFoodFactsBarcode(barcodeToSearch);
      if (res.product) {
        setProduct(res.product);
      } else {
        setProduct(null);
        setErrorMsg('No product found for this barcode in open registries.');
      }
    } catch {
      setErrorMsg('Failed to connect to product registry service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bv-card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087F5B]/10 dark:bg-[#22C55E]/15 text-[#087F5B] dark:text-[#22C55E] text-xs font-mono font-bold uppercase tracking-wider">
          <Barcode className="w-4 h-4" />
          <span>Product Lookup &amp; Barcode Registry</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white">
          Instant GS1 &amp; Open Food Facts Verification
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Search by 13-digit barcode or select a sample packaged item below to inspect nutritional grades, ingredients, allergens, and preliminary 14-digit FSSAI format compliance.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) void handleSearch(query);
          }}
          className="flex flex-col sm:flex-row gap-3 pt-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter barcode number (e.g. 8901491101837)..."
              className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-mono text-[#1F2937] dark:text-white focus:outline-none focus:border-[#087F5B]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="min-h-[46px] px-6 rounded-xl bg-[#087F5B] hover:bg-[#066346] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span>Lookup Product</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-semibold text-slate-500">Sample Barcodes:</span>
          {SAMPLE_BARCODES.map((s) => (
            <button
              key={s.code}
              type="button"
              onClick={() => {
                setQuery(s.code);
                void handleSearch(s.code);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#087F5B]/10 border border-slate-200 dark:border-slate-700 text-xs font-medium text-[#1F2937] dark:text-slate-200 cursor-pointer"
            >
              {s.label} ({s.code})
            </button>
          ))}
        </div>

        {errorMsg && (
          <div role="alert" className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#EA7317] shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {product && (
        <div className="bv-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-700">
              <ProduceImage src={product.imageUrl} alt={product.productName} className="w-full h-full object-contain p-2" />
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  #{product.barcode}
                </span>
                {product.nutriScore && (
                  <span className="font-bold text-xs px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                    Nutri-Score: {product.nutriScore}
                  </span>
                )}
                {product.novaGroup && (
                  <span className="font-semibold text-xs px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                    NOVA Group {product.novaGroup}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937] dark:text-white">
                {product.productName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {product.brand || 'Unknown Brand'} {product.quantity ? `· ${product.quantity}` : ''} · {product.categories}
              </p>
            </div>
          </div>

          {product.fssaiInfo && (
            <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#066346] dark:text-emerald-300 inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>FSSAI License Structure Verified</span>
                </span>
                <span className="font-mono font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-emerald-300 text-slate-800 dark:text-emerald-200">
                  #{product.fssaiInfo.licenseNumber}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                Type: {product.fssaiInfo.licenseType} · State: {product.fssaiInfo.stateName} · Year: {product.fssaiInfo.registrationYear}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { label: 'Calories / 100g', val: product.nutriments.energyKcal100g !== undefined ? `${product.nutriments.energyKcal100g} kcal` : '—' },
              { label: 'Proteins', val: product.nutriments.proteins100g !== undefined ? `${product.nutriments.proteins100g}g` : '—' },
              { label: 'Carbohydrates', val: product.nutriments.carbs100g !== undefined ? `${product.nutriments.carbs100g}g` : '—' },
              { label: 'Sugars', val: product.nutriments.sugars100g !== undefined ? `${product.nutriments.sugars100g}g` : '—' },
            ].map((n) => (
              <div key={n.label} className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
                <p className="text-slate-500 text-[11px]">{n.label}</p>
                <p className="font-mono font-bold text-slate-900 dark:text-slate-100 mt-1">{n.val}</p>
              </div>
            ))}
          </div>

          {product.ingredientsText && (
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ingredients</h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {product.ingredientsText}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <a
              href={product.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-sky-400 hover:underline"
            >
              <span>View Source Record ({product.dataSource || 'Open Food Facts'})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                if (!isSignedIn) {
                  onRequireSignIn();
                  return;
                }
                onSaveProductToPantry({
                  id: `lookup-${product.barcode}-${Date.now()}`,
                  imageUrl: product.imageUrl || '/src/assets/images/sample_fresh_avocado_1795155816625.jpg',
                  scannedAt: new Date().toISOString(),
                  storageCondition: 'Refrigerated (4°C)',
                  status: 'active',
                  isLiveAiScan: true,
                  analysisEngine: 'edge-offline',
                  estimatedWeightKg: 0.5,
                  estimatedValueUsd: 3.5,
                  checkIns: [{ timestamp: new Date().toISOString(), freshnessScore: 90, note: `Lookup #${product.barcode}` }],
                  diagnostic: {
                    itemName: product.productName,
                    category: product.categories,
                    freshnessScore: 90,
                    verdict: 'Peak Freshness',
                    verdictAction: 'Packaged Product',
                    confidence: 95,
                    shelfLifeEstimate: 'Check package date',
                    nutritionalRetention: 'See label',
                    microbialRisk: 'Low',
                    microbialSummary: 'Packaged item',
                    surfaceTextureScore: 90,
                    surfaceTextureNote: 'Intact',
                    browningIndexScore: 90,
                    browningIndexNote: 'None',
                    moistureLevelScore: 90,
                    moistureLevelNote: 'Dry',
                    spoilageFlags: [],
                    storageRecommendation: 'Store per package instructions',
                    degradationCurve: [],
                  },
                });
                setSavedFlag(true);
              }}
              className="min-h-[42px] px-5 rounded-xl bg-[#087F5B] hover:bg-[#066346] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#BEF264]" />
              <span>{savedFlag ? 'Saved to Pantry' : 'Save to Smart Pantry'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
