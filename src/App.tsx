import { useState } from 'react';
import { Button } from './components/Button';
import { HierarchyMatrix } from './components/HierarchyMatrix';
import { StatesShowcase } from './components/StatesShowcase';
import { TactileCards } from './components/TactileCards';
import { FittsGame } from './components/FittsGame';
import { GestaltVisualizer } from './components/GestaltVisualizer';
import { FormUXShowcase } from './components/FormUXShowcase';
import { ModalShowcase } from './components/ModalShowcase';
import { ResourcesShowcase } from './components/ResourcesShowcase';
import { A11yShowcase } from './components/A11yShowcase';
import { LayoutSandbox } from './components/LayoutSandbox';
import { ResponsiveSimulator } from './components/ResponsiveSimulator';
import { PerformanceShowcase } from './components/PerformanceShowcase';
import { EventFlowShowcase } from './components/EventFlowShowcase';
import { CodeDrawer } from './components/CodeDrawer';
import { CodeViewer } from './components/CodeViewer';
import {
  GraduationCap,
  Sparkles,
  HelpCircle,
  Sliders,
  BookOpen
} from 'lucide-react';

type TabId =
  | 'fundamentos'
  | 'dinamicas'
  | 'leis'
  | 'avancado'
  | 'layout'
  | 'responsivo'
  | 'performance'
  | 'recursos'
  | 'acessibilidade'
  | 'eventos';

function App() {
  // Button customizer state
  const [btnVariant, setBtnVariant] = useState<'primary' | 'secondary' | 'danger' | 'ghost'>('primary');
  const [btnSize, setBtnSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [btnIsLoading, setBtnIsLoading] = useState<boolean>(false);
  const [btnIsDisabled, setBtnIsDisabled] = useState<boolean>(false);
  const [btnText, setBtnText] = useState<string>('Executar Varredura');

  // Subpage Navigation State
  const [activeTab, setActiveTab] = useState<TabId>('fundamentos');

  // Global Code Inspect Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTitle, setDrawerTitle] = useState('');
  const [drawerCode, setDrawerCode] = useState('');
  const [drawerLanguage, setDrawerLanguage] = useState('');
  const [drawerExplanation, setDrawerExplanation] = useState('');

  const handleInspectCode = (data: { title: string; code: string; language: string; explanation: string }) => {
    setDrawerTitle(data.title);
    setDrawerCode(data.code);
    setDrawerLanguage(data.language);
    setDrawerExplanation(data.explanation);
    setDrawerOpen(true);
  };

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

  const tabs = [
    { id: 'fundamentos', label: '1. Fundamentos', desc: 'Espaçamento, Ritmo Visual e Rigidez Tipográfica' },
    { id: 'dinamicas', label: '2. Dinâmicas', desc: 'Os 5 Estados da UI e Física de Animações' },
    { id: 'leis', label: '3. Leis de UX', desc: 'Fitts\'s Law e Princípios de Gestalt' },
    { id: 'avancado', label: '4. Avançado', desc: 'Acessibilidade de Modais e Validações de Forms' },
    { id: 'layout', label: '5. Layouts', desc: 'Sandbox Interativo de Alinhamento Flexbox vs CSS Grid' },
    { id: 'responsivo', label: '6. Responsivo', desc: 'Simulador de Dispositivos e Breakpoints do Tailwind' },
    { id: 'performance', label: '7. Performance', desc: 'Benchmark de Rendimento React, Chaves e Imagens' },
    { id: 'recursos', label: '8. Inspirações', desc: 'Portais de Referência, Ferramentas Úteis e Livros de UI/UX' },
    { id: 'acessibilidade', label: '9. Acessibilidade', desc: 'Conceitos de WCAG 2.1, Métricas de Contraste e POUR' },
    { id: 'eventos', label: '10. Eventos & Redes', desc: 'Debounce vs. Throttle e Base de Conceitos Frontend' }
  ] as const;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sticky Header with Backdrop Blur */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-sm">
        {/* Top bar: Logo + Github */}
        <div className="border-b border-slate-100/80">
          <div className="max-w-[1440px] mx-auto px-8 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-600 rounded-lg text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <span className="font-extrabold text-slate-900 text-base tracking-tight block leading-none">Showroom & Lab de UI/UX</span>
                <span className="text-[9px] text-slate-450 font-mono block mt-1">Desenvolvido para Lucas Boaro</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/aikiesan/frontend_fun"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-250 px-3.5 py-1.5 rounded-lg transition-all shadow-sm"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                <span>Repositório GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: Horizontal scrollable navigation for all viewport sizes */}
        <div className="bg-slate-50/65 py-2 border-b border-slate-100">
          <div className="max-w-[1440px] mx-auto px-8">
            <nav className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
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
              Syllabus do Laboratório
            </h2>
            <p className="text-xs text-slate-350 leading-relaxed mt-2.5">
              Olá, Lucas Boaro! Este ambiente traduz teorias abstratas de UI/UX em código vivo de React e TypeScript. Navegue pelas abas no cabeçalho ou nas seções para estudar contrastes, estados, física mecânica de interações e cognição humana.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>Diretrizes: Strict TS + Tailwind</span>
              <span className="text-emerald-400">Pronto para Testes</span>
            </div>
          </div>

          {/* Strict Type Button Customizer Sandbox */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                <Sliders className="h-4 w-4 text-emerald-600" />
                Painel Sandbox do Botão
              </span>
              <span title="O TypeScript impede o uso de propriedades inválidas (como 'PRIME'), garantindo consistência visual.">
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
                onClick={() => alert(`Ação disparada para: ${btnText}`)}
              />
            </div>

            {/* Customization Inputs */}
            <div className="space-y-3.5 text-xs text-slate-700">
              <div>
                <label className="block font-semibold mb-1">Texto do Botão (label)</label>
                <input 
                  type="text" 
                  value={btnText}
                  onChange={(e) => setBtnText(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-250 rounded-lg text-xs focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <span className="block font-semibold mb-1">Variante (propriedade <code className="text-indigo-650 font-bold">variant</code>)</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['primary', 'secondary', 'danger', 'ghost'] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setBtnVariant(v)}
                      className={`py-1.5 px-2 rounded-md text-[11px] font-bold border transition-all cursor-pointer capitalize ${
                        btnVariant === v
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {v === 'primary' ? 'Primário' : v === 'secondary' ? 'Secundário' : v === 'danger' ? 'Perigo' : 'Ghost'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block font-semibold mb-1">Tamanho (propriedade <code className="text-indigo-650 font-bold">size</code>)</span>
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
                  <span>Loading (Carregando)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-semibold select-none">
                  <input
                    type="checkbox"
                    checked={btnIsDisabled}
                    onChange={(e) => setBtnIsDisabled(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                  />
                  <span>Desabilitado</span>
                </label>
              </div>
            </div>

            {/* Code Generator Inspector */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
                Inspetor de Instanciação TSX
              </span>
              <CodeViewer 
                code={getButtonCodeSnippet()} 
                language="tsx"
                explanation="O TypeScript valida os argumentos no momento da digitação. Erros de digitação geram falhas automáticas de build, mantendo a consistência do design system."
              />
            </div>
          </div>
        </section>

        {/* RIGHT PANEL: Interactive Subpage Modules (8 of 12 columns) */}
        <section className="xl:col-span-8 space-y-6 pb-16">
          {/* Header Info relative to active subpage/tab */}
          <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-800 shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <BookOpen className="h-4 w-4" />
              <span>Sessão de Aprendizado Selecionada</span>
            </div>
            <h2 className="text-xl font-bold font-sans">
              {tabs.find(t => t.id === activeTab)?.label} — {tabs.find(t => t.id === activeTab)?.desc}
            </h2>
          </div>

          {/* Render active subpage components */}
          {activeTab === 'fundamentos' && (
            <div className="space-y-6 animate-scale-in">
              <HierarchyMatrix />
            </div>
          )}

          {activeTab === 'dinamicas' && (
            <div className="space-y-6 animate-scale-in">
              <StatesShowcase />
              <TactileCards />
            </div>
          )}

          {activeTab === 'leis' && (
            <div className="space-y-6 animate-scale-in">
              <FittsGame />
              <GestaltVisualizer />
            </div>
          )}

          {activeTab === 'avancado' && (
            <div className="space-y-6 animate-scale-in">
              <FormUXShowcase />
              <ModalShowcase />
            </div>
          )}

          {activeTab === 'recursos' && (
            <ResourcesShowcase />
          )}

          {activeTab === 'acessibilidade' && (
            <A11yShowcase />
          )}

          {activeTab === 'layout' && (
            <LayoutSandbox onInspectCode={handleInspectCode} />
          )}

          {activeTab === 'responsivo' && (
            <ResponsiveSimulator />
          )}

          {activeTab === 'performance' && (
            <PerformanceShowcase onInspectCode={handleInspectCode} />
          )}

          {activeTab === 'eventos' && (
            <EventFlowShowcase onInspectCode={handleInspectCode} />
          )}
        </section>
      </main>

      {/* Global Code Inspect Drawer */}
      <CodeDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={drawerTitle}
        code={drawerCode}
        language={drawerLanguage}
        explanation={drawerExplanation}
      />

      {/* Footer */}
      <footer className="w-full bg-slate-900 border-t border-slate-800 text-slate-400 py-8">
        <div className="max-w-[1440px] mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-emerald-500" />
            <span>Laboratório de UI/UX — Material Didático para Lucas Boaro</span>
          </div>
          <div>
            <span>Desktop Viewports (Largura &ge; 1280px)</span>
          </div>
          <div>
            <span>Versão 5.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
