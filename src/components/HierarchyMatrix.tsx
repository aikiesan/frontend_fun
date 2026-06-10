import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const HierarchyMatrix: React.FC = () => {
  const [showHUD, setShowHUD] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Módulo 1: Hierarquia Visual & Ritmo Visual</h3>
          <p className="text-sm text-slate-500 mt-1">
            Compare como espaçamentos (padding/margin), pesos tipográficos, contrastes de cores e alvos de clique afetam a legibilidade.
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
              <span>Ocultar Guia HUD</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" />
              <span>Mostrar Guia HUD</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* COLUNA ESQUERDA: AMADOR */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-md w-fit">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Implementação Amadora (Carga Cognitiva Alta)</span>
          </div>

          <div 
            className={`bg-white text-gray-800 border border-gray-250 rounded-sm relative transition-all duration-300 ${
              showHUD ? 'outline-2 outline-dashed outline-rose-500/60 p-2' : 'p-2'
            }`}
            style={{ margin: '0px' }}
          >
            {/* HUD Overlay para padding */}
            {showHUD && (
              <div className="absolute top-0 left-0 bg-rose-500/20 w-full h-2 pointer-events-none flex items-center justify-center text-[9px] font-mono text-rose-700 font-bold border-b border-rose-400">
                p-2 (8px de padding) - limite apertado
              </div>
            )}

            <div className="text-gray-400 text-[11px] font-normal uppercase tracking-normal">
              Análise em Destaque
              {showHUD && <span className="ml-1 text-rose-600 font-bold text-[9px]">(Baixo contraste 1.8:1)</span>}
            </div>

            <h4 className="text-[15px] text-gray-900 font-normal m-0 mt-1 leading-none">
              RELATÓRIO DE DENSIDADE DE BIOMASSA EM COSTA RICA
              {showHUD && <span className="block text-rose-600 font-mono text-[9px]">(Letra maiúscula sem respiro, sem tracking)</span>}
            </h4>

            <p className="text-[12px] text-gray-450 font-light mt-1 mb-2 leading-tight">
              Usando métricas espaciais analisamos a distribuição do diâmetro das árvores em 150 parcelas em zonas de solo padrão. A análise detalhada mostra altas concentrações de cobertura de floresta secundária.
              {showHUD && <span className="block text-rose-600 font-mono text-[9px]">(Linhas espremidas, texto sem contraste)</span>}
            </p>

            <div className="flex items-center justify-between border-t border-gray-200 pt-1">
              <span className="text-[10px] text-gray-450">Autor: Lucas Boaro</span>
              <button 
                className="bg-emerald-500 text-white rounded text-[10px] font-bold p-0.5 cursor-pointer hover:bg-emerald-600"
                onClick={() => alert('Aviso da Lei de Fitts: O botão de clique é muito pequeno!')}
              >
                {showHUD ? 'Alvo 8px (FALHA)' : 'Ler'}
              </button>
            </div>

            {/* Anotações Gerais do HUD */}
            {showHUD && (
              <div className="mt-4 p-2 bg-rose-50 rounded border border-rose-200 text-xs text-rose-800 font-mono flex flex-col gap-1">
                <div>⚠️ Espaçamento: Sem consistência (pixels arbitrários)</div>
                <div>⚠️ Contraste: Cores violam limites de legibilidade WCAG AA</div>
                <div>⚠️ Alvo de Clique: O botão Ler falha na Lei de Fitts (muito pequeno)</div>
              </div>
            )}
          </div>
        </div>

        {/* COLUNA DIREITA: PROFISSIONAL */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-md w-fit">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Execução Profissional (Ritmo Visual)</span>
          </div>

          <div 
            className={`bg-white border border-slate-200 rounded-xl relative shadow-md transition-all duration-300 ${
              showHUD ? 'outline-2 outline-dashed outline-emerald-500/60 p-6' : 'p-6'
            }`}
          >
            {/* HUD Overlay para padding */}
            {showHUD && (
              <div className="absolute top-0 left-0 bg-emerald-500/10 w-full h-6 pointer-events-none flex items-center justify-center text-[10px] font-mono text-emerald-700 font-bold border-b border-emerald-300">
                p-6 (24px de padding) - Espaço de respiro generoso
              </div>
            )}

            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full">
                  Análise em Destaque
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {showHUD ? 'Contraste 7.2:1 (PASSA)' : 'Dados Espaciais'}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-slate-900 tracking-tight leading-snug">
                  Relatório de Densidade de Biomassa
                  <span className="block text-sm font-normal text-slate-500 mt-0.5">
                    Florestas Tropicais da Costa Rica
                  </span>
                </h4>
                {showHUD && (
                  <span className="block text-emerald-600 font-mono text-[9px]">
                    Hierarquia Clara: Título (20px bold) → Subtítulo (14px regular)
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-650 leading-relaxed">
                Usando métricas espaciais avançadas, nossa equipe analisou as distribuições de diâmetro de árvores em 150 parcelas experimentais. O modelo gerado destaca concentrações de floresta secundária e biomassa.
              </p>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-700">
                    L
                  </div>
                  <span className="text-xs font-semibold text-slate-700">Lucas Boaro</span>
                </div>
                <button 
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 hover:underline transition-all cursor-pointer min-h-[44px] px-3 rounded-lg hover:bg-emerald-50"
                  onClick={() => alert('Lei de Fitts: Alvo de clique confortável e acessível!')}
                >
                  <span>Ler Artigo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Anotações Gerais do HUD */}
            {showHUD && (
              <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-800 font-mono flex flex-col gap-1">
                <div>✅ Espaçamento: Escala baseada no Tailwind (space-y-4)</div>
                <div>✅ Contraste: Texto legível e confortável (Conforme padrão WCAG AAA)</div>
                <div>✅ Alvo de Clique: Encaixa no tamanho mínimo de 44px de Fitts</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 border border-slate-150 leading-relaxed font-mono">
        <strong className="text-slate-800 block mb-1">💡 Dica de Design System para o Lucas:</strong>
        Observe como o espaço em branco atua como uma força estrutural. A versão amadora tenta amontoar o máximo de informações em poucos pixels. A versão profissional agrupa os itens logicamente usando <code className="bg-slate-200 px-1 py-0.5 rounded text-xs text-slate-800 font-bold">space-y-4</code>, criando um fluxo natural de leitura rápida (F-Pattern) que reduz a fadiga mental.
      </div>
    </div>
  );
};
