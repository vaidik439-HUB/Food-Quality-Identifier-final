/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layers, Search, Plus, Check, ExternalLink, Barcode } from 'lucide-react';
import type { SupportedLanguage } from '../i18n/translations';
import { lookupOpenFoodFactsBarcode, SAMPLE_BARCODES } from '../services/openFoodFacts';
import type { OpenFoodFactsProduct } from '../types/bioveritas';
import { ProduceImage } from './ProduceImage';

interface ProductCompareViewProps {
  language: SupportedLanguage;
}

export const ProductCompareView: React.FC<ProductCompareViewProps> = () => {
  const [productA, setProductA] = useState<OpenFoodFactsProduct | null>(null);
  const [productB, setProductB] = useState<OpenFoodFactsProduct | null>(null);
  const [queryA, setQueryA] = useState('8901491101837');
  const [queryB, setQueryB] = useState('3017620422003');
  const [loadingA, setLoadingA] = useState(false);
  const [loadingB, setLoadingB] = useState(false);

  const loadProduct = async (code: string, target: 'A' | 'B') => {
    if (target === 'A') setLoadingA(true);
    else setLoadingB(true);
    try {
      const res = await lookupOpenFoodFactsBarcode(code);
      if (res.product) {
        if (target === 'A') setProductA(res.product);
        else setProductB(res.product);
      }
    } finally {
      if (target === 'A') setLoadingA(false);
      else setLoadingB(false);
    }
  };

  React.useEffect(() => {
    void loadProduct('8901491101837', 'A');
    void loadProduct('3017620422003', 'B');
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bv-card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087F5B]/10 dark:bg-[#22C55E]/15 text-[#087F5B] dark:text-[#22C55E] text-xs font-mono font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Side-by-Side Product Comparison</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white">
          Compare Ingredients, Additives &amp; Nutrition Per 100g
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Evaluate two packaged products side-by-side without subjective winner verdicts. Compare nutritional density, allergen declarations, and label completeness honestly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {/* Slot A */}
          <div className="bv-card rounded-2xl p-5 space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={queryA}
                onChange={(e) => setQueryA(e.target.value)}
                placeholder="Barcode A (e.g. 8901491101837)"
                className="flex-1 min-h-[40px] px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => void loadProduct(queryA, 'A')}
                className="min-h-[40px] px-4 rounded-xl bg-[#087F5B] text-white text-xs font-semibold cursor-pointer"
              >
                Load
              </button>
            </div>
            {productA && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-slate-100 p-1 shrink-0">
                    <ProduceImage src={productA.imageUrl} alt={productA.productName} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">{productA.productName}</h3>
                    <p className="text-xs text-slate-500">{productA.brand || '—'}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-900">
                    <span className="text-slate-500 block text-[10px]">Calories</span>
                    <strong className="text-[#1F2937] dark:text-white">{productA.nutriments.energyKcal100g ?? '—'} kcal</strong>
                  </div>
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-900">
                    <span className="text-slate-500 block text-[10px]">Nutri-Score</span>
                    <strong className="text-[#1F2937] dark:text-white">{productA.nutriScore || '—'}</strong>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                  <strong>Ingredients:</strong> {productA.ingredientsText || 'Not listed'}
                </p>
              </div>
            )}
          </div>

          {/* Slot B */}
          <div className="bv-card rounded-2xl p-5 space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={queryB}
                onChange={(e) => setQueryB(e.target.value)}
                placeholder="Barcode B (e.g. 3017620422003)"
                className="flex-1 min-h-[40px] px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => void loadProduct(queryB, 'B')}
                className="min-h-[40px] px-4 rounded-xl bg-[#087F5B] text-white text-xs font-semibold cursor-pointer"
              >
                Load
              </button>
            </div>
            {productB && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-slate-100 p-1 shrink-0">
                    <ProduceImage src={productB.imageUrl} alt={productB.productName} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">{productB.productName}</h3>
                    <p className="text-xs text-slate-500">{productB.brand || '—'}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-900">
                    <span className="text-slate-500 block text-[10px]">Calories</span>
                    <strong className="text-[#1F2937] dark:text-white">{productB.nutriments.energyKcal100g ?? '—'} kcal</strong>
                  </div>
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-900">
                    <span className="text-slate-500 block text-[10px]">Nutri-Score</span>
                    <strong className="text-[#1F2937] dark:text-white">{productB.nutriScore || '—'}</strong>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                  <strong>Ingredients:</strong> {productB.ingredientsText || 'Not listed'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
