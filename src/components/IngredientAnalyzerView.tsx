/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FlaskConical, Search, ShieldCheck, Sparkles, AlertTriangle, Upload, Check, Info, Loader2 } from 'lucide-react';
import type { SupportedLanguage } from '../i18n/translations';
import { analyzeIngredients } from '../data/ingredientKnowledge';
import { fileToCompressedBase64 } from '../utils/imageHelpers';
import { readPackageWithVisionApi } from '../services/openFoodFacts';

interface IngredientAnalyzerViewProps {
  language: SupportedLanguage;
  isSignedIn: boolean;
  onRequireSignIn: () => void;
}

export const IngredientAnalyzerView: React.FC<IngredientAnalyzerViewProps> = ({
  language,
  isSignedIn,
  onRequireSignIn,
}) => {
  const [textInput, setTextInput] = useState(
    'Refined Wheat Flour (Maida), Sugar, Palm Oil, Invert Syrup, Leavening Agents (E500ii, E503ii), Emulsifier (E322), Iodised Salt, Artificial Vanilla Flavour.'
  );
  const [analyzed, setAnalyzed] = useState(() => analyzeIngredients(textInput));
  const [ocrLoading, setOcrLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRunAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    setAnalyzed(analyzeIngredients(textInput));
  };

  const handleLabelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!isSignedIn) {
      onRequireSignIn();
      return;
    }
    setErrorMsg(null);
    setOcrLoading(true);
    try {
      const compressed = await fileToCompressedBase64(file, language);
      const vision = await readPackageWithVisionApi(compressed.base64, compressed.mimeType, language);
      if (vision?.ingredientsText) {
        setTextInput(vision.ingredientsText);
        setAnalyzed(analyzeIngredients(vision.ingredientsText));
      } else {
        setErrorMsg('Could not extract ingredients text from the uploaded label image.');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'OCR label extraction failed.');
    } finally {
      setOcrLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bv-card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087F5B]/10 dark:bg-[#22C55E]/15 text-[#087F5B] dark:text-[#22C55E] text-xs font-mono font-bold uppercase tracking-wider">
          <FlaskConical className="w-4 h-4" />
          <span>Ingredient &amp; Additive Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white">
          INS / E-Number Decoder &amp; Safety Risk Analysis
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Paste food label ingredient text or upload a photo of the ingredient list. Our engine decodes chemical names, INS/E numbers, functional purpose, and hazard vs exposure risk backed by FSSAI &amp; Codex standards.
        </p>

        <form onSubmit={handleRunAnalysis} className="space-y-4 pt-2">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="ingredient-textarea" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Ingredients &amp; Additives Text
              </label>
              <label className="text-xs font-semibold text-[#087F5B] dark:text-[#22C55E] cursor-pointer inline-flex items-center gap-1 hover:underline">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Label Photo for OCR</span>
                <input type="file" accept="image/*" onChange={handleLabelUpload} className="hidden" />
              </label>
            </div>
            <textarea
              id="ingredient-textarea"
              rows={4}
              required
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-[#1F2937] dark:text-white focus:outline-none focus:border-[#087F5B]"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            {ocrLoading && (
              <span className="text-xs font-semibold text-[#087F5B] inline-flex items-center gap-1.5">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Extracting OCR ingredients...</span>
              </span>
            )}
            {errorMsg && (
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                {errorMsg}
              </span>
            )}
            <button
              type="submit"
              className="min-h-[42px] px-6 rounded-xl bg-[#087F5B] hover:bg-[#066346] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ml-auto"
            >
              <Search className="w-4 h-4" />
              <span>Analyze Ingredients</span>
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-[#1F2937] dark:text-white">
          Decoded Additives &amp; Ingredients ({analyzed.matched.length})
        </h2>

        {analyzed.matched.length === 0 ? (
          <div className="bv-card rounded-2xl p-8 text-center text-slate-500 text-xs">
            No specific additives or chemical terms recognized in this text block.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analyzed.matched.map((item) => (
              <div key={item.id} className="bv-card rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-[#066346] dark:text-emerald-300">
                      {item.insOrENumber || item.canonicalName}
                    </span>
                    <h3 className="text-base font-bold text-[#1F2937] dark:text-white mt-1">
                      {item.canonicalName}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {item.category}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.purpose}
                </p>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3 space-y-1 text-[11px]">
                  <p className="font-semibold text-[#1F2937] dark:text-slate-200">
                    Regulatory &amp; Safety Context:
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.evidenceSummary} — {item.hazardVsRiskNote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
