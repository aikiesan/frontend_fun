import React, { useState } from 'react';
import { Database, AlertCircle, RefreshCw, Layers, CheckCircle, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './Button';

type UIState = 'ideal' | 'loading' | 'empty' | 'error' | 'success';

export const StatesShowcase: React.FC = () => {
  const [activeState, setActiveState] = useState<UIState>('ideal');
  const [showErrorCode, setShowErrorCode] = useState(false);

  // States description metadata
  const stateExplanations = {
    ideal: {
      title: 'Ideal State (Data Loaded)',
      desc: 'The component has successfully loaded and rendered all necessary data. Notice clean layout alignments, rich data displays, and immediate feedback tags.',
      tip: 'UX Tip: Keep information prioritized. Don\'t clutter. Use badges and distinct weights for core data numbers.',
    },
    loading: {
      title: 'Loading State (Skeleton UX)',
      desc: 'Instead of showing a spinning wheel which raises user anxiety, skeleton blocks mimic the page layout. This lowers perceived waiting times.',
      tip: 'UX Tip: Match skeleton sizing directly to the final components so there is no layout shift (CLS) when data arrives.',
    },
    empty: {
      title: 'Empty State (No Results)',
      desc: 'The user has searched or filtered, and returned zero records. Never show a blank screen or plain "0 results". Guide them on what to do next.',
      tip: 'UX Tip: Include a friendly illustration, explanatory subtitle, and a primary CTA button (e.g., "Reset Filters").',
    },
    error: {
      title: 'Error State (Recovery Mode)',
      desc: 'A database query failed or the network dropped. Use soft red alert elements. State clearly what happened and provide debugging details for power users.',
      tip: 'UX Tip: Always include a prominent "Retry" or "Refresh" action button. Never leave the user in a dead-end.',
    },
    success: {
      title: 'Success State (Action Confirmed)',
      desc: 'The analysis or dataset export has completed. Confirming this success builds trust and clearly signals that the action is done.',
      tip: 'UX Tip: Use motion or positive colors (emerald/teal) to highlight completion, and suggest follow-up actions immediately.',
    },
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Module 2: The 5 Essential UI States</h3>
        <p className="text-sm text-slate-500 mt-1">
          A healthy frontend handles asynchronous data lifecycle events elegantly. Toggle the tabs below to see how UI states shift.
        </p>
      </div>

      {/* Tabs Selector */}
      <div className="flex bg-slate-100 p-1.5 rounded-xl gap-1 border border-slate-200 w-full overflow-x-auto">
        {(['ideal', 'loading', 'empty', 'error', 'success'] as UIState[]).map((state) => (
          <button
            key={state}
            onClick={() => setActiveState(state)}
            className={`flex-1 min-w-[90px] py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer capitalize ${
              activeState === state
                ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {state} State
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* RENDERED CARD PREVIEW (Left 7 Columns) */}
        <div className="lg:col-span-7 flex items-center justify-center p-6 bg-slate-50 rounded-xl border border-slate-100 min-h-[360px]">
          
          {/* 1. IDEAL STATE */}
          {activeState === 'ideal' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-md w-full max-w-md space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Active Session
                  </span>
                  <h4 className="text-base font-bold text-slate-800">Biomass Spatial Analysis</h4>
                </div>
                <Layers className="h-5 w-5 text-slate-400" />
              </div>

              <div className="grid grid-cols-2 gap-4 py-2 border-y border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 block">Forest Cover Ratio</span>
                  <span className="text-2xl font-black text-slate-800">76.4%</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Carbon Stock Est.</span>
                  <span className="text-2xl font-black text-slate-800">12.8 t/ha</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Accuracy Index</span>
                  <span>High (98.2%)</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '98.2%' }}></div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400">Last scanned: 2 mins ago</span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                  Connected
                </span>
              </div>
            </div>
          )}

          {/* 2. LOADING STATE (SKELETON) */}
          {activeState === 'loading' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-md w-full max-w-md space-y-4 animate-pulse">
              <div className="flex justify-between items-start">
                <div className="space-y-2 w-3/4">
                  <div className="h-4 bg-slate-200 rounded-full w-1/3"></div>
                  <div className="h-5 bg-slate-250 rounded-full w-3/4"></div>
                </div>
                <div className="h-5 bg-slate-200 rounded-full w-5"></div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100">
                <div className="space-y-2">
                  <div className="h-3 bg-slate-200 rounded-full w-2/3"></div>
                  <div className="h-7 bg-slate-250 rounded-full w-1/2"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-slate-200 rounded-full w-2/3"></div>
                  <div className="h-7 bg-slate-250 rounded-full w-1/2"></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <div className="h-3 bg-slate-200 rounded-full w-1/4"></div>
                  <div className="h-3 bg-slate-200 rounded-full w-1/6"></div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2"></div>
              </div>

              <div className="flex justify-between pt-1">
                <div className="h-3 bg-slate-200 rounded-full w-1/3"></div>
                <div className="h-3 bg-slate-200 rounded-full w-1/4"></div>
              </div>
            </div>
          )}

          {/* 3. EMPTY STATE */}
          {activeState === 'empty' && (
            <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-md w-full max-w-md text-center flex flex-col items-center justify-center space-y-4">
              <div className="p-3 bg-slate-50 text-slate-400 rounded-full border border-slate-100">
                <Database className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-800">No Datasets Matched</h4>
                <p className="text-xs text-slate-500 max-w-xs">
                  We couldn't find any biomass records for the selected coordinates. Try widening your geographical boundary constraints.
                </p>
              </div>
              <Button
                label="Reset Filters"
                variant="primary"
                size="sm"
                onClick={() => alert('Filters reset!')}
              />
            </div>
          )}

          {/* 4. ERROR STATE */}
          {activeState === 'error' && (
            <div className="bg-rose-50 rounded-xl border border-rose-200 p-6 shadow-md w-full max-w-md space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-rose-100 text-rose-600 rounded-lg shrink-0">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-rose-950">Connection Failure</h4>
                  <p className="text-xs text-rose-700 leading-relaxed">
                    The spatial database server API timed out after 10000ms. If you are connected to a secure VPN, check your network configuration proxy rules.
                  </p>
                </div>
              </div>

              {/* Code Toggle */}
              <div className="rounded-lg overflow-hidden border border-rose-200 bg-white">
                <button
                  onClick={() => setShowErrorCode(!showErrorCode)}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-rose-800 bg-rose-100/50 hover:bg-rose-100/80 transition-all cursor-pointer"
                >
                  <span>Technical Debug logs</span>
                  {showErrorCode ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {showErrorCode && (
                  <div className="p-3 bg-slate-900 text-slate-300 font-mono text-[10px] leading-relaxed border-t border-rose-200 overflow-x-auto">
                    <code>
                      Error: TIMEOUT_DB_CONN (code: 504)
                      {"\n"}At: src/api/spatialData.ts:42
                      {"\n"}Timestamp: {new Date().toISOString()}
                    </code>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Button
                  label="Retry Connection"
                  variant="danger"
                  size="sm"
                  onClick={() => alert('Retrying connection...')}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white focus:ring-rose-500"
                >
                  <RefreshCw className="h-3 w-3 mr-2 animate-spin-slow" />
                  Retry Connection
                </Button>
              </div>
            </div>
          )}

          {/* 5. SUCCESS STATE */}
          {activeState === 'success' && (
            <div className="bg-emerald-50/50 rounded-xl border border-emerald-200 p-6 shadow-md w-full max-w-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-full shrink-0">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-base font-bold text-slate-800 font-sans">Scans Synced Successfully!</h4>
                  <p className="text-xs text-slate-500">
                    Costa Rica Region 4 model exported.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-white border border-emerald-100 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-700">biomass_model_cr4.json</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150">
                  2.4 MB
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  label="Download Output"
                  variant="primary"
                  size="sm"
                  onClick={() => alert('Downloading...')}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                />
                <Button
                  label="View Details"
                  variant="secondary"
                  size="sm"
                  onClick={() => alert('Opening details...')}
                  className="flex-1"
                />
              </div>
            </div>
          )}

        </div>

        {/* EDUCATIONAL DETAILS PANEL (Right 5 Columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-550/5 border border-slate-200 rounded-xl p-6">
          <div className="space-y-4">
            <span className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wide bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-md">
              STATE DETAILS
            </span>
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-slate-800">{stateExplanations[activeState].title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{stateExplanations[activeState].desc}</p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200">
            <p className="text-xs text-emerald-800 font-semibold bg-emerald-50 border border-emerald-150 rounded-lg p-3 leading-relaxed">
              💡 {stateExplanations[activeState].tip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
