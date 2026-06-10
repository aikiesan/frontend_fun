import React, { useState } from 'react';

type GestaltPrinciple = 'proximidade' | 'similaridade' | 'fechamento';

export const GestaltVisualizer: React.FC = () => {
  const [activePrinciple, setActivePrinciple] = useState<GestaltPrinciple>('proximidade');
  
  // States for Proximity demo
  const [proximityGap, setProximityGap] = useState<number>(12); // in pixels

  // States for Similarity demo
  const [similarityActive, setSimilarityActive] = useState<boolean>(false);

  // States for Closure demo
  const [closurePercent, setClosurePercent] = useState<number>(30); // gap size

  const descriptions = {
    proximidade: {
      title: 'Lei da Proximidade',
      concept: 'Elementos próximos uns dos outros são percebidos pelo cérebro como parte de um mesmo grupo ou unidade visual.',
      uxTip: 'Dica de UX: Aumente o espaçamento (gap) entre grupos diferentes de informação e reduza o espaçamento entre itens do mesmo grupo (ex: título e seu parágrafo). Isso cria hierarquia sem precisar de linhas divisórias.',
    },
    similaridade: {
      title: 'Lei da Similaridade',
      concept: 'Elementos que compartilham características visuais (cor, forma, tamanho, textura ou direção) são percebidos como relacionados ou pertencentes ao mesmo grupo.',
      uxTip: 'Dica de UX: Mantenha links e botões de ação com a mesma cor padrão. Se o botão primário é esmeralda, o cérebro do usuário entenderá imediatamente que qualquer elemento esmeralda é clicável e realiza uma ação.',
    },
    fechamento: {
      title: 'Lei do Fechamento (Closure)',
      concept: 'O cérebro humano preenche lacunas visuais automaticamente para criar formas completas e familiares, mesmo quando parte da informação está faltando.',
      uxTip: 'Dica de UX: Skeletons de carregamento ou ícones estilizados aproveitam essa lei. Elementos parcialmente cortados na borda da tela sinalizam ao cérebro que há mais conteúdo se ele rolar a página.',
    },
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-4 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Módulo Gestalt: Psicologia Cognitiva na UI</h3>
          <p className="text-sm text-slate-500 mt-1">
            As Leis de Gestalt explicam como nossa mente organiza e agrupa estímulos visuais na tela de forma automática.
          </p>
        </div>

        {/* Principle Selector Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-250 self-start">
          {(['proximidade', 'similaridade', 'fechamento'] as GestaltPrinciple[]).map((principle) => (
            <button
              key={principle}
              onClick={() => setActivePrinciple(principle)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer capitalize ${
                activePrinciple === principle
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {principle === 'fechamento' ? 'Fechamento' : principle}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* INTERACTIVE PLAYGROUND (Left 7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl border border-slate-100 min-h-[300px]">
          
          {/* 1. PROXIMITY DEMO */}
          {activePrinciple === 'proximidade' && (
            <div className="flex flex-col items-center gap-6 w-full">
              {/* Grid Wrapper */}
              <div 
                className="grid grid-cols-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all"
                style={{ gap: `${proximityGap}px` }}
              >
                {/* 16 grid squares. The gap will group them into 4 blocks of 4 items visually when gap is large */}
                {Array.from({ length: 16 }).map((_, idx) => {
                  // Determine sub-grouping classes to simulate 4 columns/rows separation
                  const isColRight = idx % 4 >= 2;
                  const isRowBottom = idx >= 8;
                  
                  // Custom margins applied when gap is large to emphasize grouping
                  const marginStyle = {
                    marginRight: isColRight && idx % 2 === 0 ? `${proximityGap * 1.5}px` : '0px',
                    marginBottom: isRowBottom && idx < 8 ? `${proximityGap * 1.5}px` : '0px',
                  };

                  return (
                    <div 
                      key={idx} 
                      style={marginStyle}
                      className="h-10 w-10 rounded-md bg-emerald-600 border border-emerald-700 transition-all flex items-center justify-center text-[10px] font-bold text-white shadow-sm"
                    >
                      {idx + 1}
                    </div>
                  );
                })}
              </div>

              {/* Slider Controller */}
              <div className="w-full max-w-sm space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Espaçamento (Gap): <strong className="text-emerald-600">{proximityGap}px</strong></span>
                  <span>{proximityGap < 16 ? 'Grupo Único (16 itens)' : '4 Subgrupos (de 4 itens)'}</span>
                </div>
                <input 
                  type="range" 
                  min="4" 
                  max="40" 
                  value={proximityGap} 
                  onChange={(e) => setProximityGap(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>
            </div>
          )}

          {/* 2. SIMILARITY DEMO */}
          {activePrinciple === 'similaridade' && (
            <div className="flex flex-col items-center gap-6 w-full">
              {/* Grid Wrapper */}
              <div className="grid grid-cols-4 gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                {Array.from({ length: 16 }).map((_, idx) => {
                  // Alternate shape/color if similarity is active
                  const isEven = idx % 2 === 0;
                  const useAlternate = similarityActive && isEven;

                  return (
                    <div 
                      key={idx} 
                      className={`h-10 w-10 shadow-sm border transition-all duration-300 flex items-center justify-center text-[10px] font-bold ${
                        useAlternate 
                          ? 'rounded-full bg-indigo-600 border-indigo-700 text-white animate-scale-in' 
                          : 'rounded-md bg-slate-100 border-slate-350 text-slate-700'
                      }`}
                    >
                      {useAlternate ? 'A' : 'B'}
                    </div>
                  );
                })}
              </div>

              {/* Toggle Controller */}
              <button
                onClick={() => setSimilarityActive(!similarityActive)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border cursor-pointer ${
                  similarityActive
                    ? 'bg-indigo-650 border-indigo-650 text-white shadow-md'
                    : 'bg-white border-slate-250 text-slate-700 hover:bg-slate-50 shadow-sm'
                }`}
              >
                {similarityActive ? 'Remover Similaridade (Tudo igual)' : 'Ativar Similaridade (Formas Alternadas)'}
              </button>
            </div>
          )}

          {/* 3. CLOSURE DEMO */}
          {activePrinciple === 'fechamento' && (
            <div className="flex flex-col items-center gap-6 w-full">
              {/* SVG drawing an incomplete circle or triangle */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center h-44 w-44">
                <svg className="w-32 h-32 text-indigo-650 transition-all duration-300" viewBox="0 0 100 100">
                  {/* We draw a circle with stroke-dasharray. Large closurePercent means wider gaps */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${251 * (1 - closurePercent / 100)} 40`}
                    className="transition-all duration-350"
                  />
                  {/* Central question mark indicating completion in mind */}
                  <text 
                    x="50" 
                    y="55" 
                    textAnchor="middle" 
                    className="font-mono text-lg font-bold fill-slate-400"
                  >
                    {closurePercent > 50 ? 'Círculo?' : 'Círculo!'}
                  </text>
                </svg>
              </div>

              {/* Slider Controller */}
              <div className="w-full max-w-sm space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Lacuna Visual (Incompletude): <strong className="text-indigo-600">{closurePercent}%</strong></span>
                  <span>{closurePercent > 45 ? 'Muito quebrado' : 'Fácil de preencher'}</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="75" 
                  value={closurePercent} 
                  onChange={(e) => setClosurePercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>
          )}

        </div>

        {/* EDUCATIONAL DETAILS PANEL (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-6">
          <div className="space-y-4">
            <span className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wide bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-md">
              RELATÓRIO DE COGNIÇÃO
            </span>
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-slate-800">{descriptions[activePrinciple].title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">{descriptions[activePrinciple].concept}</p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200">
            <p className="text-xs text-emerald-800 font-semibold bg-emerald-50 border border-emerald-150 rounded-lg p-3 leading-relaxed">
              💡 {descriptions[activePrinciple].uxTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
