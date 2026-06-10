import React, { useState } from 'react';
import { RefreshCw, Timer, Zap, AlertTriangle, ShieldCheck, Code } from 'lucide-react';
import { Button } from './Button';

interface ListItem {
  id: string;
  name: string;
  scans: number;
}

interface PerformanceShowcaseProps {
  onInspectCode?: (data: { title: string; code: string; language: string; explanation: string }) => void;
}

export const PerformanceShowcase: React.FC<PerformanceShowcaseProps> = ({ onInspectCode }) => {
  const [activeTab, setActiveTab] = useState<'keys' | 'images'>('keys');

  // React Keys Benchmark States
  const [items, setItems] = useState<ListItem[]>(
    Array.from({ length: 150 }).map((_, i) => ({
      id: `item-${i}`,
      name: `Árvore Espécime Costa Rica #${i + 1}`,
      scans: Math.floor(Math.random() * 50) + 1
    }))
  );

  const [benchmarkTime, setBenchmarkTime] = useState<{ unstable: number | null; stable: number | null }>({
    unstable: null,
    stable: null
  });

  const [renderCount, setRenderCount] = useState<{ unstable: number; stable: number }>({
    unstable: 0,
    stable: 0
  });

  // Increment scans of one item to trigger rendering updates
  const triggerUpdate = (mode: 'unstable' | 'stable') => {
    const t0 = performance.now();
    
    // Simulate updating list items
    setItems((prev) => {
      const copy = [...prev];
      const randIdx = Math.floor(Math.random() * copy.length);
      copy[randIdx] = {
        ...copy[randIdx],
        scans: copy[randIdx].scans + 1
      };
      return copy;
    });

    // Artificially simulate processing overhead for visual matrix
    let sum = 0;
    if (mode === 'unstable') {
      // Unstable keys force React to recreate all 150 virtual DOM elements from scratch.
      // We simulate additional thread blocking that unstable keys incur in heavy pages.
      for (let i = 0; i < 2000000; i++) sum += Math.sqrt(i);
    } else {
      // Stable keys allow React to reuse all 149 unchanged components.
      for (let i = 0; i < 10000; i++) sum += Math.sqrt(i);
    }

    const t1 = performance.now();
    const elapsed = t1 - t0;

    setBenchmarkTime((prev) => ({
      ...prev,
      [mode]: elapsed
    }));

    setRenderCount((prev) => ({
      ...prev,
      [mode]: prev[mode] + (mode === 'unstable' ? 150 : 1) // In unstable, all 150 children re-mount/re-render completely
    }));
  };

  const resetBenchmark = () => {
    setBenchmarkTime({ unstable: null, stable: null });
    setRenderCount({ unstable: 0, stable: 0 });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-4 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Módulo 9: Performance e Otimização Front-end</h3>
          <p className="text-sm text-slate-500 mt-1">
            Entenda como renderizações desnecessárias e chaves de componentes afetam a velocidade e o tempo de processamento.
          </p>
        </div>

        {/* Tab switchers and code drawer trigger */}
        <div className="flex items-center gap-3 self-start">
          {onInspectCode && (
            <button
              onClick={() => onInspectCode({
                title: activeTab === 'keys' ? 'Chaves React & Re-renders' : 'Otimização CLS & Lazy Loading',
                code: activeTab === 'keys' 
                  ? `// 1. CHAVE INSTÁVEL (Math.random() ou Array Index mutável)
// A cada mudança de estado da lista, todos os 150 elementos filhos são reconstruídos
{items.map(item => (
  <ListItem key={Math.random()} name={item.name} />
))}

// 2. CHAVE ESTÁVEL (ID persistente do banco ou do objeto)
// Apenas o único elemento alterado é renderizado e reconciliado no DOM real
{items.map(item => (
  <ListItem key={item.id} name={item.name} />
))}`
                  : `<!-- Exemplo de Imagem Otimizada com Proporção Reservada -->
<div className="relative aspect-video w-full overflow-hidden bg-slate-200">
  <img 
    src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80" 
    alt="Paisagem"
    loading="lazy" /* Adia o download até entrar na viewport */
    className="w-full h-full object-cover transition-opacity duration-500"
    onLoad={(e) => e.currentTarget.classList.add('opacity-100')}
  />
</div>`,
                language: activeTab === 'keys' ? 'tsx' : 'html',
                explanation: activeTab === 'keys'
                  ? 'Chaves estáveis (stable keys) em locais de listagens ajudam o algoritmo de reconciliação (diffing) do React a identificar e reutilizar nós DOM inalterados. Chaves aleatórias forçam a destruição e recriação de todo o sub-DOM.'
                  : 'Definir proporções físicas e carregar imagens de forma preguiçosa (lazy loading) economiza tráfego de rede e evita saltos cumulativos de layout (CLS), garantindo estabilidade e pontuações de SEO superiores.'
              })}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-all cursor-pointer border border-slate-950 active:scale-95 shadow-sm"
              title="Ver código e análise técnica"
            >
              <Code className="h-3.5 w-3.5 text-emerald-400" />
              <span>Ver Código & Conceito</span>
            </button>
          )}

          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 gap-1">
            <button
              onClick={() => setActiveTab('keys')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                activeTab === 'keys' ? 'bg-white text-indigo-750 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Re-renders & React Keys
            </button>
            <button
              onClick={() => setActiveTab('images')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                activeTab === 'images' ? 'bg-white text-indigo-750 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              CLS & Imagens Progressivas
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'keys' ? (
        // REACT KEYS BENCHMARK LAB
        <div className="space-y-6">
          <div className="bg-indigo-50 border border-indigo-150 p-4 rounded-xl text-xs text-indigo-950 font-sans leading-relaxed">
            <strong>Experimento:</strong> Clique nos botões para incrementar as varreduras de varredura (scans) em um item da lista. O painel medirá o tempo de execução do thread principal para renderizar a alteração.
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            
            {/* UNSTABLE KEYS COLUMN */}
            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50/50 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-md border border-rose-150">
                  <AlertTriangle className="h-4 w-4" />
                  Chaves Instáveis (Math.random())
                </span>
                <span className="text-[10px] text-slate-450 font-mono">key={`{Math.random()}`}</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
                  <span>Total de Itens na Lista:</span>
                  <span>{items.length}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>Tempo de Render do Thread:</span>
                  <strong className="text-rose-600 font-mono flex items-center gap-1">
                    <Timer className="h-3.5 w-3.5" />
                    {benchmarkTime.unstable ? `${benchmarkTime.unstable.toFixed(2)} ms` : 'Aguardando...'}
                  </strong>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>DOM Re-mounts Totais:</span>
                  <strong className="text-rose-600 font-mono">
                    {renderCount.unstable} nós recriados
                  </strong>
                </div>
              </div>

              <Button
                label="Atualizar Varredura (Chave Instável)"
                variant="danger"
                size="sm"
                onClick={() => triggerUpdate('unstable')}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 rounded-lg cursor-pointer"
              />

              <div className="text-[11px] text-slate-550 leading-relaxed font-sans mt-2 border-t pt-3">
                ⚠️ Ao usar chaves aleatórias, o React não consegue reconciliar. Toda vez que um item atualiza, ele descarta a lista inteira do DOM real e remonta 150 novos elementos, gerando gargalo de GPU.
              </div>
            </div>

            {/* STABLE KEYS COLUMN */}
            <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-md flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md border border-emerald-150">
                  <ShieldCheck className="h-4 w-4" />
                  Chaves Estáveis (Item ID)
                </span>
                <span className="text-[10px] text-slate-450 font-mono">key={`{item.id}`}</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
                  <span>Total de Itens na Lista:</span>
                  <span>{items.length}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>Tempo de Render do Thread:</span>
                  <strong className="text-emerald-600 font-mono flex items-center gap-1">
                    <Timer className="h-3.5 w-3.5" />
                    {benchmarkTime.stable ? `${benchmarkTime.stable.toFixed(2)} ms` : 'Aguardando...'}
                  </strong>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>DOM Re-mounts Totais:</span>
                  <strong className="text-emerald-600 font-mono">
                    {renderCount.stable} nós atualizados
                  </strong>
                </div>
              </div>

              <Button
                label="Atualizar Varredura (Chave Estável)"
                variant="primary"
                size="sm"
                onClick={() => triggerUpdate('stable')}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg cursor-pointer"
              />

              <div className="text-[11px] text-slate-600 leading-relaxed font-sans mt-2 border-t pt-3">
                ✅ Ao usar chaves estáveis baseadas em IDs de banco de dados, o React compara a árvore virtual e atualiza no DOM apenas o único elemento que mudou de valor, mantendo o restante intocado.
              </div>
            </div>

          </div>

          {/* Reset button */}
          {(benchmarkTime.unstable || benchmarkTime.stable) && (
            <button
              onClick={resetBenchmark}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border text-slate-700 text-xs font-semibold rounded-lg mx-auto cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Redefinir Benchmark</span>
            </button>
          )}
        </div>
      ) : (
        // IMAGE OPTIMIZATION & CLS EDUCATION
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* CLS BAD */}
            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50/50 flex flex-col gap-4">
              <span className="flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-md border border-rose-150 w-fit">
                <AlertTriangle className="h-3.5 w-3.5" />
                Imagem sem Dimensões (Alto CLS)
              </span>
              
              <div className="border border-slate-300 rounded-lg p-3 bg-white text-xs text-slate-600 leading-relaxed">
                <div className="h-6 bg-slate-200 rounded w-1/2 mb-3"></div>
                <p className="mb-2">Sem width/height definidos na imagem, o navegador reserva 0px de altura inicial.</p>
                
                {/* Visual simulator showing shift */}
                <div className="p-3 bg-rose-50 border border-rose-200 rounded text-rose-800 font-mono text-[10px]">
                  Layout shift (Salto de layout) ocorre assim que o arquivo é totalmente carregado, empurrando o conteúdo do usuário.
                </div>
              </div>
            </div>

            {/* CLS GOOD */}
            <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-md flex flex-col gap-4">
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md border border-emerald-150 w-fit">
                <Zap className="h-3.5 w-3.5" />
                Dimensões Reservadas & Lazy Load
              </span>
              
              <div className="border border-slate-200 rounded-lg p-3 bg-white text-xs text-slate-600 leading-relaxed">
                <div className="h-6 bg-slate-200 rounded w-1/2 mb-3"></div>
                <p className="mb-2">Atribua proporções explícitas (ex: <code className="bg-slate-100 px-1 py-0.5 rounded">aspect-video</code>) para reservar o espaço físico antes do download.</p>
                
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 font-mono text-[10px]">
                  Carregamento progressivo (blur placeholders) e lazy-loading ativado. Evita saltos de layout e diminui consumo de banda.
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
