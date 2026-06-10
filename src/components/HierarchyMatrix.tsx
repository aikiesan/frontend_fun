import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const HierarchyMatrix: React.FC = () => {
  const [showHUD, setShowHUD] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Module 1: Visual Hierarchy & Visual Rhythm</h3>
          <p className="text-sm text-slate-500 mt-1">
            Compare how micro-spacings, font weights, color contrasts, and tap targets affect visual scannability.
          </p>
        </div>
        <button
          onClick={() => setShowHUD(!showHUD)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold border transition-all cursor-pointer ${
            showHUD
              ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-inner'
              : 'bg-white border-slate-250 text-slate-700 hover:bg-slate-50 shadow-sm'
          }`}
        >
          {showHUD ? (
            <>
              <EyeOff className="h-4 w-4" />
              <span>Hide HUD Guides</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" />
              <span>Show HUD Guides</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* LEFT COLUMN: AMATEUR */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-md w-fit">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Amateur Implementation (High Cognitive Load)</span>
          </div>

          <div 
            className={`bg-white text-gray-800 border border-gray-250 rounded-sm relative transition-all duration-300 ${
              showHUD ? 'outline-2 outline-dashed outline-rose-500/60 p-2' : 'p-2'
            }`}
            style={{ margin: '0px' }}
          >
            {/* HUD Overlay for padding */}
            {showHUD && (
              <div className="absolute top-0 left-0 bg-rose-500/20 w-full h-2 pointer-events-none flex items-center justify-center text-[9px] font-mono text-rose-700 font-bold border-b border-rose-400">
                p-2 (8px padding) - squashed boundary
              </div>
            )}

            <div className="text-gray-400 text-[11px] font-normal uppercase tracking-normal">
              Featured Analysis
              {showHUD && <span className="ml-1 text-rose-600 font-bold text-[9px]">(Low contrast 1.8:1)</span>}
            </div>

            <h4 className="text-[15px] text-gray-900 font-normal m-0 mt-1 leading-none">
              BIOMASS DENSITY REPORT IN NORTHERN COSTA RICA REGIONS
              {showHUD && <span className="block text-rose-600 font-mono text-[9px]">(Unscaled uppercase, zero tracking)</span>}
            </h4>

            <p className="text-[12px] text-gray-400 font-light mt-1 mb-2 leading-tight">
              Using spatial metrics we analyzed tree diameter distribution over 150 plots in standard soil zones. Spatially detailed analysis shows high concentrations of secondary forest canopy cover.
              {showHUD && <span className="block text-rose-600 font-mono text-[9px]">(Poor line-height, text-gray-400 lacks contrast)</span>}
            </p>

            <div className="flex items-center justify-between border-t border-gray-200 pt-1">
              <span className="text-[10px] text-gray-400">Author: Lucas</span>
              <button 
                className="bg-emerald-500 text-white rounded text-[10px] font-bold p-0.5 cursor-pointer hover:bg-emerald-600"
                onClick={() => alert('Fitts Law warning: Target too small!')}
              >
                {showHUD ? '8px Click Target (FAIL)' : 'Read'}
              </button>
            </div>

            {/* General HUD annotations */}
            {showHUD && (
              <div className="mt-4 p-2 bg-rose-50 rounded border border-rose-200 text-xs text-rose-800 font-mono flex flex-col gap-1">
                <div>⚠️ Spacing: No consistent margin scale (mixed pixel sizes)</div>
                <div>⚠️ Contrast: Title & body colors violate WCAG AA limits</div>
                <div>⚠️ Click Target: Read button is too small (fails Fitts's Law)</div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: PROFESSIONAL */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-md w-fit">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Professional Execution (Visual Rhythm)</span>
          </div>

          <div 
            className={`bg-white border border-slate-200 rounded-xl relative shadow-md transition-all duration-300 ${
              showHUD ? 'outline-2 outline-dashed outline-emerald-500/60 p-6' : 'p-6'
            }`}
          >
            {/* HUD Overlay for padding */}
            {showHUD && (
              <div className="absolute top-0 left-0 bg-emerald-500/10 w-full h-6 pointer-events-none flex items-center justify-center text-[10px] font-mono text-emerald-700 font-bold border-b border-emerald-300">
                p-6 (24px padding) - Generous breathing room
              </div>
            )}

            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full">
                  Featured Analysis
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {showHUD ? 'Text contrast 7.2:1 (PASS)' : 'Spatial Data'}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-slate-900 tracking-tight leading-snug">
                  Biomass Density Report
                  <span className="block text-sm font-normal text-slate-500 mt-0.5">
                    Northern Costa Rica Rainforest Regions
                  </span>
                </h4>
                {showHUD && (
                  <span className="block text-emerald-600 font-mono text-[9px]">
                    Perfect Visual Hierarchy: Title (20px bold) → Subtitle (14px regular)
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Using advanced spatial metrics, our team analyzed tree diameter distributions over 150 experimental plots. The resulting model highlights key concentrations of secondary forest canopy and biomass clusters.
              </p>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-700">
                    L
                  </div>
                  <span className="text-xs font-semibold text-slate-700">Lucas Silva</span>
                </div>
                <button 
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 hover:underline transition-all cursor-pointer min-h-[44px] px-3 rounded-lg hover:bg-emerald-50"
                  onClick={() => alert('Fitts Law: Comfortably clickable target!')}
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* General HUD annotations */}
            {showHUD && (
              <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-800 font-mono flex flex-col gap-1">
                <div>✅ Spacing: Responsive spacing scale (Tailwind grid space-y-4)</div>
                <div>✅ Contrast: High legibility text (WCAG AAA compliant colors)</div>
                <div>✅ Click Target: Comfortably fits the minimum 44px Fitts's target size</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 border border-slate-150 leading-relaxed font-mono">
        <strong className="text-slate-800 block mb-1">💡 Design System Tip for Lucas:</strong>
        Notice how whitespace acts as a structural force. The amateur version tries to fit as much information in as few pixels as possible. The professional version groups related elements using <code className="bg-slate-200 px-1 py-0.5 rounded text-xs text-slate-800 font-bold">space-y-4</code>, creating a clear vertical reading rhythm (F-Pattern) that lowers reading cognitive load.
      </div>
    </div>
  );
};
