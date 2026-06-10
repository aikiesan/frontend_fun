import React, { useState } from 'react';
import { Grid, Layers, Sparkles } from 'lucide-react';
import { CodeViewer } from './CodeViewer';

type LayoutMode = 'flex' | 'grid';

interface LayoutSandboxProps {
  onInspectCode?: (data: { title: string; code: string; language: string; explanation: string }) => void;
}

export const LayoutSandbox: React.FC<LayoutSandboxProps> = ({ onInspectCode }) => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('flex');

  // Flexbox states
  const [flexDirection, setFlexDirection] = useState<'row' | 'col'>('row');
  const [justifyContent, setJustifyContent] = useState<'start' | 'center' | 'end' | 'between' | 'around'>('between');
  const [alignItems, setAlignItems] = useState<'start' | 'center' | 'end' | 'stretch'>('center');
  const [flexGap, setFlexGap] = useState<number>(4); // Tailwind gap sizes (1=4px, 2=8px, etc)

  // Grid states
  const [gridCols, setGridCols] = useState<number>(3);
  const [gridGap, setGridGap] = useState<number>(4);

  const getFlexCodeSnippet = () => {
    return `<div className="flex flex-${flexDirection} justify-${justifyContent} items-${alignItems} gap-${flexGap}">
  <div className="bg-emerald-600 text-white p-4">Item 1</div>
  <div className="bg-indigo-650 text-white p-4">Item 2</div>
  <div className="bg-rose-600 text-white p-4">Item 3</div>
</div>`;
  };

  const getGridCodeSnippet = () => {
    return `<div className="grid grid-cols-${gridCols} gap-${gridGap}">
  <div className="bg-emerald-600 text-white p-4">Item 1</div>
  <div className="bg-indigo-650 text-white p-4">Item 2</div>
  <div className="bg-rose-600 text-white p-4">Item 3</div>
  <div className="bg-slate-700 text-white p-4">Item 4</div>
  <div className="bg-slate-700 text-white p-4">Item 5</div>
  <div className="bg-slate-700 text-white p-4">Item 6</div>
</div>`;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-4 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Módulo 7: Estruturação de Layouts — Flexbox vs. Grid</h3>
          <p className="text-sm text-slate-500 mt-1">
            Aprenda a estruturar páginas. Use Flexbox para fluxos unidimensionais (linhas/colunas) e Grid para grades bidimensionais complexas.
          </p>
        </div>

        {/* Layout Mode Selector with global code drawer trigger */}
        <div className="flex items-center gap-3 self-start">
          {onInspectCode && (
            <button
              onClick={() => onInspectCode({
                title: layoutMode === 'flex' ? 'Flexbox Layout' : 'CSS Grid Layout',
                code: layoutMode === 'flex' ? getFlexCodeSnippet() : getGridCodeSnippet(),
                language: 'html',
                explanation: layoutMode === 'flex'
                  ? 'O Flexbox gerencia o fluxo de elementos em uma única dimensão (linha ou coluna). Perfeito para alinhamentos simples, componentes de cabeçalho, barras de navegação ou centrar conteúdos.'
                  : 'O CSS Grid estrutura elementos em uma grade bidimensional de linhas e colunas. Excelente para a estrutura macro de páginas, painéis de controle complexos (dashboards) e matrizes de conteúdo.'
              })}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-all cursor-pointer border border-slate-950 active:scale-95 shadow-sm"
              title="Visualizar classes e conceitos CSS correspondentes"
            >
              <span className="flex items-center gap-1 text-emerald-400 font-mono text-[10px] font-extrabold">
                &lt;/&gt;
              </span>
              <span>Ver Código & Conceito</span>
            </button>
          )}

          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button
              onClick={() => setLayoutMode('flex')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
                layoutMode === 'flex'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Flexbox</span>
            </button>
            <button
              onClick={() => setLayoutMode('grid')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
                layoutMode === 'grid'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>CSS Grid</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* INTERACTIVE CONTROLLER MATRIX (Left 5 Cols) */}
        <div className="lg:col-span-5 bg-slate-50 p-6 rounded-xl border border-slate-200 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wide block">
              Configurações do CSS {layoutMode === 'flex' ? 'Flexbox' : 'Grid'}
            </span>

            {layoutMode === 'flex' ? (
              // FLEXBOX CONTROLS
              <div className="space-y-3.5 text-xs text-slate-700">
                <div>
                  <span className="block font-semibold mb-1">Direção (<code className="text-indigo-650 font-bold">flex-direction</code>)</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['row', 'col'] as const).map((dir) => (
                      <button
                        key={dir}
                        onClick={() => setFlexDirection(dir)}
                        className={`py-1.5 px-2 rounded-md text-[11px] font-bold border transition-all cursor-pointer ${
                          flexDirection === dir ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {dir === 'row' ? 'Linha (row)' : 'Coluna (col)'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-semibold mb-1">Alinhamento Principal (<code className="text-indigo-650 font-bold">justify-content</code>)</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['start', 'center', 'end', 'between', 'around'] as const).map((j) => (
                      <button
                        key={j}
                        onClick={() => setJustifyContent(j)}
                        className={`py-1.5 px-2 rounded-md text-[11px] font-bold border transition-all cursor-pointer capitalize ${
                          justifyContent === j ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {j === 'start' ? 'início' : j === 'end' ? 'fim' : j === 'between' ? 'between (espaçado)' : j}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-semibold mb-1">Alinhamento Cruzado (<code className="text-indigo-650 font-bold">align-items</code>)</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['start', 'center', 'end', 'stretch'] as const).map((a) => (
                      <button
                        key={a}
                        onClick={() => setAlignItems(a)}
                        className={`py-1.5 px-2 rounded-md text-[11px] font-bold border transition-all cursor-pointer capitalize ${
                          alignItems === a ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {a === 'start' ? 'início' : a === 'end' ? 'fim' : a === 'stretch' ? 'esticar (stretch)' : a}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-semibold mb-1">Espaçamento Interno (<code className="text-indigo-650 font-bold">gap</code>)</span>
                  <div className="grid grid-cols-5 gap-1">
                    {([1, 2, 4, 6, 8] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setFlexGap(g)}
                        className={`py-1 px-1.5 rounded-md text-[11px] font-bold border transition-all cursor-pointer ${
                          flexGap === g ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {g * 4}px
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // CSS GRID CONTROLS
              <div className="space-y-4 text-xs text-slate-700">
                <div>
                  <span className="block font-semibold mb-1">Número de Colunas (<code className="text-indigo-650 font-bold">grid-cols-*</code>)</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {([1, 2, 3, 4] as const).map((cols) => (
                      <button
                        key={cols}
                        onClick={() => setGridCols(cols)}
                        className={`py-1.5 px-2 rounded-md text-[11px] font-bold border transition-all cursor-pointer ${
                          gridCols === cols ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {cols} {cols === 1 ? 'Col' : 'Cols'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-semibold mb-1">Espaçamento da Grade (<code className="text-indigo-650 font-bold">gap</code>)</span>
                  <div className="grid grid-cols-5 gap-1">
                    {([1, 2, 4, 6, 8] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGridGap(g)}
                        className={`py-1 px-1.5 rounded-md text-[11px] font-bold border transition-all cursor-pointer ${
                          gridGap === g ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {g * 4}px
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Real-time Code Viewer */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">
              Classes CSS Equivalentes
            </span>
            <CodeViewer 
              code={layoutMode === 'flex' ? getFlexCodeSnippet() : getGridCodeSnippet()} 
              language="html"
            />
          </div>
        </div>

        {/* LAYOUT LIVE RENDERING AREA (Right 7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-slate-50 rounded-xl border border-slate-100 p-6 min-h-[380px]">
          
          {/* Main Visual container rendering the active Tailwind classes */}
          <div className="flex-1 flex items-stretch justify-center">
            
            {layoutMode === 'flex' ? (
              <div 
                className={`w-full flex transition-all duration-300 min-h-[220px] max-w-lg mx-auto bg-slate-200/50 p-6 rounded-xl border border-dashed border-slate-300`}
                style={{
                  flexDirection: flexDirection === 'row' ? 'row' : 'column',
                  justifyContent: 
                    justifyContent === 'start' ? 'flex-start' : 
                    justifyContent === 'end' ? 'flex-end' : 
                    justifyContent === 'center' ? 'center' : 
                    justifyContent === 'between' ? 'space-between' : 'space-around',
                  alignItems: 
                    alignItems === 'start' ? 'flex-start' : 
                    alignItems === 'end' ? 'flex-end' : 
                    alignItems === 'center' ? 'center' : 'stretch',
                  gap: `${flexGap * 4}px`
                }}
              >
                <div className="bg-emerald-600 text-white font-bold px-5 py-4 rounded-lg shadow-sm border border-emerald-700 min-w-[80px] text-center flex items-center justify-center select-none hover:scale-105 transition-transform">
                  Item 1
                </div>
                <div className="bg-indigo-600 text-white font-bold px-5 py-6 rounded-lg shadow-sm border border-indigo-700 min-w-[80px] text-center flex items-center justify-center select-none hover:scale-105 transition-transform">
                  Item 2
                </div>
                <div className="bg-rose-600 text-white font-bold px-5 py-3 rounded-lg shadow-sm border border-rose-700 min-w-[80px] text-center flex items-center justify-center select-none hover:scale-105 transition-transform">
                  Item 3
                </div>
              </div>
            ) : (
              <div 
                className="w-full grid transition-all duration-300 min-h-[220px] max-w-lg mx-auto bg-slate-200/50 p-6 rounded-xl border border-dashed border-slate-300"
                style={{
                  gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
                  gap: `${gridGap * 4}px`
                }}
              >
                {Array.from({ length: 6 }).map((_, idx) => {
                  const colors = [
                    'bg-emerald-600 border-emerald-700',
                    'bg-indigo-600 border-indigo-700',
                    'bg-rose-600 border-rose-700',
                    'bg-slate-700 border-slate-800',
                    'bg-slate-700 border-slate-800',
                    'bg-slate-700 border-slate-800'
                  ];
                  return (
                    <div 
                      key={idx} 
                      className={`${colors[idx] || 'bg-slate-600'} text-white font-bold p-4 rounded-lg shadow-sm border text-center flex items-center justify-center select-none hover:scale-105 transition-transform`}
                    >
                      Item {idx + 1}
                    </div>
                  );
                })}
              </div>
            )}

          </div>

          {/* Educational overlay insight */}
          <div className="mt-6 pt-4 border-t border-slate-250 text-xs text-slate-600 leading-relaxed font-sans flex items-start gap-2 bg-white p-3 rounded-lg border">
            <Sparkles className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              {layoutMode === 'flex' ? (
                <span>
                  <strong>Insight Flexbox:</strong> Ideal para criar headers, alinhar itens em botões (ícone + texto), ou alinhar barras de navegação. A propriedade de alinhamento é dinâmica e unidimensional.
                </span>
              ) : (
                <span>
                  <strong>Insight Grid:</strong> Excelente para construir painéis administrativos (dashboards), galerias de fotos ou matrizes complexas de tabelas onde a estrutura precisa se manter estável tanto na horizontal quanto na vertical.
                </span>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
