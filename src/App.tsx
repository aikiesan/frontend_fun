import { useState } from 'react';
import { Button } from './components/Button';
import { HierarchyMatrix } from './components/HierarchyMatrix';
import { StatesShowcase } from './components/StatesShowcase';
import { TactileCards } from './components/TactileCards';
import { FittsGame } from './components/FittsGame';
import { CodeViewer } from './components/CodeViewer';
import {
  GraduationCap,
  Sparkles,
  HelpCircle,
  Sliders
} from 'lucide-react';

function App() {
  // Button customizer state
  const [btnVariant, setBtnVariant] = useState<'primary' | 'secondary' | 'danger' | 'ghost'>('primary');
  const [btnSize, setBtnSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [btnIsLoading, setBtnIsLoading] = useState<boolean>(false);
  const [btnIsDisabled, setBtnIsDisabled] = useState<boolean>(false);
  const [btnText, setBtnText] = useState<string>('Execute Scan');

  // Active section tracking for visual navigation highlight
  const [activeAnchor, setActiveAnchor] = useState<string>('hierarchy');

  // Generate the current TSX code for the customized button
  const getButtonCodeSnippet = () => {
    const sizeProp = btnSize !== 'md' ? `\n  size="${btnSize}"` : '';
    const loadingProp = btnIsLoading ? `\n  isLoading={true}` : '';
    const disabledProp = btnIsDisabled ? `\n  disabled={true}` : '';
    return `import { Button } from './components/Button';

<Button
  label="${btnText}"
  variant="${btnVariant}"${sizeProp}${loadingProp}${disabledProp}
/>`;
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveAnchor(id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sticky Header with Backdrop Blur */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-600 rounded-lg text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-lg tracking-tight">UI/UX Showroom & Lab</span>
              <span className="text-[10px] text-slate-400 font-mono block -mt-1">Designed for Lucas Silva</span>
            </div>
          </div>

          {/* Quick Anchor Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            <button
              onClick={() => scrollToSection('hierarchy')}
              className={`text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeAnchor === 'hierarchy' ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Hierarchy Rhythm
            </button>
            <button
              onClick={() => scrollToSection('states')}
              className={`text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeAnchor === 'states' ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              5 UI States
            </button>
            <button
              onClick={() => scrollToSection('tactile')}
              className={`text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeAnchor === 'tactile' ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Tactile Feel
            </button>
            <button
              onClick={() => scrollToSection('fitts')}
              className={`text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeAnchor === 'fitts' ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Fitts's Law
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/aikiesan/frontend_fun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-250 px-3.5 py-2 rounded-lg transition-all shadow-sm"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              <span>GitHub Repository</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="max-w-[1440px] w-full mx-auto px-8 py-8 grid grid-cols-1 xl:grid-cols-12 gap-8 flex-1 items-start">
        
        {/* LEFT PANEL: Sticky Educational HUD & Button Sandbox (4 of 12 columns) */}
        <section className="xl:col-span-4 space-y-6 xl:sticky xl:top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
          
          {/* Welcome Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-lg">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              Educational Syllabus
            </h2>
            <p className="text-xs text-slate-350 leading-relaxed mt-2.5">
              Welcome to the Interactive Showroom, Lucas! This workspace translates abstract UI/UX theories directly into React and TypeScript variables. Observe how state management, styling rhythm, and physics rules dictate user comfort.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>Standard: Strict TS + Tailwind</span>
              <span className="text-emerald-400">Online & Ready</span>
            </div>
          </div>

          {/* Strict Type Button Customizer Sandbox */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="h-4 w-4 text-emerald-600" />
                Button Type-Safety Sandbox
              </span>
              <span title="TypeScript enforces valid prop values. Invalid properties generate compiler errors.">
                <HelpCircle className="h-4 w-4 text-slate-400 cursor-help" />
              </span>
            </div>

            {/* Rendered Live Component Preview */}
            <div className="h-28 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center p-4">
              <Button
                label={btnText}
                variant={btnVariant}
                size={btnSize}
                isLoading={btnIsLoading}
                disabled={btnIsDisabled}
                onClick={() => alert(`Active action triggered for: ${btnText}`)}
              />
            </div>

            {/* Customization Inputs */}
            <div className="space-y-3.5 text-xs text-slate-700">
              <div>
                <label className="block font-semibold mb-1">Button Label text</label>
                <input 
                  type="text" 
                  value={btnText}
                  onChange={(e) => setBtnText(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-250 rounded-lg text-xs focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <span className="block font-semibold mb-1">Variant (<code className="text-indigo-650 font-bold">variant</code> prop)</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['primary', 'secondary', 'danger', 'ghost'] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setBtnVariant(v)}
                      className={`py-1.5 px-2 rounded-md text-[11px] font-bold border transition-all cursor-pointer ${
                        btnVariant === v
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block font-semibold mb-1">Size (<code className="text-indigo-650 font-bold">size</code> prop)</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['sm', 'md', 'lg'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setBtnSize(s)}
                      className={`py-1.5 px-2 rounded-md text-[11px] font-bold border transition-all cursor-pointer uppercase ${
                        btnSize === s
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-4 pt-1 border-t border-slate-100">
                <label className="flex items-center gap-2 cursor-pointer font-semibold select-none">
                  <input
                    type="checkbox"
                    checked={btnIsLoading}
                    onChange={(e) => setBtnIsLoading(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                  />
                  <span>Loading</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-semibold select-none">
                  <input
                    type="checkbox"
                    checked={btnIsDisabled}
                    onChange={(e) => setBtnIsDisabled(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                  />
                  <span>Disabled</span>
                </label>
              </div>
            </div>

            {/* Code Generator Inspector */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
                Code Inspector
              </span>
              <CodeViewer 
                code={getButtonCodeSnippet()} 
                language="tsx"
                explanation="TypeScript ensures that spelling mistakes in variants (e.g. 'PRIME') fail compiling. Sizing and loading states are handled cleanly by the component layout class lookups."
              />
            </div>
          </div>
        </section>

        {/* RIGHT PANEL: Interactive Modules (8 of 12 columns) */}
        <section className="xl:col-span-8 space-y-8 pb-16">
          <div id="hierarchy" className="scroll-mt-24">
            <HierarchyMatrix />
          </div>

          <div id="states" className="scroll-mt-24">
            <StatesShowcase />
          </div>

          <div id="tactile" className="scroll-mt-24">
            <TactileCards />
          </div>

          <div id="fitts" className="scroll-mt-24">
            <FittsGame />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-900 border-t border-slate-800 text-slate-400 py-8">
        <div className="max-w-[1440px] mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-emerald-500" />
            <span>Interactive Frontend Design Showroom</span>
          </div>
          <div>
            <span>Target: Desktop Viewports (Width &ge; 1280px)</span>
          </div>
          <div>
            <span>Version 1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
