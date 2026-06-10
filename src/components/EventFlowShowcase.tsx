import React, { useState, useMemo, useRef } from 'react';
import { 
  Network, 
  MousePointer, 
  Keyboard, 
  Code,
  Zap, 
  Server, 
  Globe, 
  Cpu, 
  BookOpen, 
  Settings, 
  RefreshCw,
  Info
} from 'lucide-react';
import { Button } from './Button';

interface EventFlowShowcaseProps {
  onInspectCode?: (data: { title: string; code: string; language: string; explanation: string }) => void;
}

// Custom simple logger type
interface LogEntry {
  id: string;
  type: 'raw' | 'debounce' | 'throttle';
  label: string;
  timestamp: string;
}

// Pure vanilla implementations for educational show-off
const DEBOUNCE_CODE = `/**
 * Retorna uma função que, enquanto continuar sendo invocada,
 * não será executada. A execução ocorrerá após N milissegundos
 * de inatividade total da chamada anterior.
 */
export function debounce<T extends (...args: any[]) => void>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  
  return function (...args: Parameters<T>) {
    // Cancela o timer anterior se houver nova atividade antes do prazo
    if (timer) {
      clearTimeout(timer);
    }
    
    // Inicia um novo ciclo de espera
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}`;

const THROTTLE_CODE = `/**
 * Garante que a função original seja executada no máximo
 * uma vez a cada período de tempo especificado (limit).
 */
export function throttle<T extends (...args: any[]) => void>(fn: T, limit: number) {
  let inThrottle = false;
  
  return function (...args: Parameters<T>) {
    // Se estiver em período de bloqueio, ignora a chamada
    if (inThrottle) return;
    
    // Executa e inicia o bloqueio
    fn(...args);
    inThrottle = true;
    
    // Libera o bloqueio após o limite de tempo passar
    setTimeout(() => {
      inThrottle = false;
    }, limit);
  };
}`;

export const EventFlowShowcase: React.FC<EventFlowShowcaseProps> = ({ onInspectCode }) => {
  const [activeSim, setActiveSim] = useState<'keyboard' | 'mouse'>('keyboard');
  
  // Input states
  const [query, setQuery] = useState('');
  
  // Telemetry Counters
  const [rawCount, setRawCount] = useState(0);
  const [debounceCount, setDebounceCount] = useState(0);
  const [throttleCount, setThrottleCount] = useState(0);
  
  // Real-time logs
  const [logs, setLogs] = useState<LogEntry[]>([]);
  
  // Glossary Expanded states
  const [expandedConcept, setExpandedConcept] = useState<string | null>(null);

  // Helper to add logs safely
  const addLog = (type: 'raw' | 'debounce' | 'throttle', label: string) => {
    const newEntry: LogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      label,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour12: false }) + '.' + String(new Date().getMilliseconds()).padStart(3, '0')
    };
    setLogs(prev => [newEntry, ...prev.slice(0, 24)]);
  };

  // Reset metrics
  const handleReset = () => {
    setRawCount(0);
    setDebounceCount(0);
    setThrottleCount(0);
    setLogs([]);
    setQuery('');
  };

  // Custom hook-like behavior for keyboard input
  const debouncedSearch = useMemo(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    return (val: string) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setDebounceCount(prev => prev + 1);
        addLog('debounce', `Chamada API por busca: "${val}"`);
      }, 500);
    };
  }, []);

  const throttledSearch = useMemo(() => {
    let inThrottle = false;
    return (val: string) => {
      if (inThrottle) return;
      setThrottleCount(prev => prev + 1);
      addLog('throttle', `Chamada API por busca: "${val}"`);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, 500);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    
    // 1. Raw
    setRawCount(prev => prev + 1);
    addLog('raw', `Digitação: "${val}"`);
    
    // 2. Debounced
    debouncedSearch(val);
    
    // 3. Throttled
    throttledSearch(val);
  };

  // Custom hook-like behavior for mouse move
  const lastMousePos = useRef({ x: 0, y: 0 });
  
  const debouncedMouse = useMemo(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    return (x: number, y: number) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setDebounceCount(prev => prev + 1);
        addLog('debounce', `Mapeamento Mouse: X=${x}, Y=${y}`);
      }, 500);
    };
  }, []);

  const throttledMouse = useMemo(() => {
    let inThrottle = false;
    return (x: number, y: number) => {
      if (inThrottle) return;
      setThrottleCount(prev => prev + 1);
      addLog('throttle', `Mapeamento Mouse: X=${x}, Y=${y}`);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, 500);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeSim !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    
    // Avoid running if coordinates didn't change
    if (lastMousePos.current.x === x && lastMousePos.current.y === y) return;
    lastMousePos.current = { x, y };

    // 1. Raw
    setRawCount(prev => prev + 1);
    addLog('raw', `Movimento: X=${x}, Y=${y}`);

    // 2. Debounced
    debouncedMouse(x, y);

    // 3. Throttled
    throttledMouse(x, y);
  };

  // Calculate efficiency percentages
  const debounceSavings = rawCount > 0 ? Math.round((1 - (debounceCount / rawCount)) * 100) : 0;
  const throttleSavings = rawCount > 0 ? Math.round((1 - (throttleCount / rawCount)) * 100) : 0;

  // Inspect code triggers
  const handleInspectDebounce = () => {
    if (onInspectCode) {
      onInspectCode({
        title: 'Debounce (TypeScript Pura)',
        code: DEBOUNCE_CODE,
        language: 'typescript',
        explanation: 'O Debounce acumula múltiplas execuções rápidas e as adia para um único disparo final. É excelente para otimizar pesquisas em tempo real de inputs onde não queremos gastar recursos a cada tecla digitada.'
      });
    }
  };

  const handleInspectThrottle = () => {
    if (onInspectCode) {
      onInspectCode({
        title: 'Throttle (TypeScript Pura)',
        code: THROTTLE_CODE,
        language: 'typescript',
        explanation: 'O Throttle força uma taxa de execução máxima constante ao longo do tempo. Impede que eventos contínuos pesados (como scroll da página ou redimensionamento de janela) sobrecarreguem o navegador.'
      });
    }
  };

  // Concepts list
  const concepts = [
    {
      id: 'vdom',
      title: 'Virtual DOM vs. Real DOM',
      icon: Cpu,
      tech: 'React Reconciler',
      desc: 'Como o React decide quais partes da tela atualizar sem recriar o DOM inteiro.',
      full: `O DOM (Document Object Model) real do navegador é lento para manipular diretamente em larga escala. O React resolve isso usando uma representação leve na memória chamada **Virtual DOM**.\n\nQuando o estado muda, o React gera uma nova árvore de Virtual DOM e a compara com a versão anterior (processo conhecido como **Diffing** / **Reconciliação**). Ele encontra a diferença mínima necessária e aplica apenas essas alterações pontuais ao DOM real.\n\n**Pontos Chave:**\n- Frameworks como Svelte e Solid eliminam o Virtual DOM usando compiladores para gerar mutações cirúrgicas diretas ao DOM real no momento da compilação, o que oferece reatividade mais granular (Fine-grained reactivity) e menor consumo de memória.\n- Usar chaves estáveis (\`key\`) no React é fundamental para que o algoritmo de reconciliação identifique quais nós do DOM mudaram de posição, evitando re-gerações caras.`
    },
    {
      id: 'ssr',
      title: 'Estratégias de Renderização: CSR vs. SSR vs. SSG',
      icon: Globe,
      tech: 'Web Architecture',
      desc: 'Os caminhos de montagem da UI: Client-Side, Server-Side ou Geração Estática.',
      full: `A escolha de onde a página é transformada em HTML afeta diretamente o SEO e a velocidade de carregamento:\n\n1. **CSR (Client-Side Rendering):** O servidor envia um HTML vazio e um script Javascript gigante. O navegador faz todo o trabalho de baixar o JS, montar a tela e buscar dados de APIs. (ex: React puro - Vite).\n   - *Pró:* Navegação interna ultra rápida (SPA).\n   - *Contra:* Pior SEO inicial e maior tempo até a interatividade (FID).\n\n2. **SSR (Server-Side Rendering):** A página é renderizada em HTML no servidor a cada requisição e enviada pronta para o navegador. (ex: Next.js SSR).\n   - *Pró:* Excelente SEO e visualização rápida.\n   - *Contra:* Servidor precisa processar a cada requisição (menor escalabilidade e maior TTFB).\n\n3. **SSG (Static Site Generation):** As páginas são pré-compiladas em HTML estático no momento do build. (ex: Astro, Gatsby).\n   - *Pró:* Performance extrema e custos baixíssimos (arquivos estáticos servidos via CDN).\n   - *Contra:* Ruim para dados dinâmicos em tempo real.`
    },
    {
      id: 'state',
      title: 'Gerenciamento de Estado (Local vs. Global vs. Server)',
      icon: Settings,
      tech: 'State Management',
      desc: 'Quando utilizar useState, fluxos unidirecionais globais (Zustand) ou cache de rede.',
      full: `Organizar dados de forma escalável é uma das principais tarefas na arquitetura frontend. Dividimos o estado em 3 categorias:\n\n- **Estado Local (\`useState\`/ \`useReducer\`):** Mantido dentro de um único componente. Deve ser o padrão. Evite elevar o estado a componentes pais a menos que seja estritamente compartilhado.\n- **Estado Global (Context API, Zustand, Redux):** Compartilhado entre múltiplos componentes sem relação direta. O Zustand utiliza padrões de pub-sub fora da árvore do React, minimizando re-renderizações desnecessárias em comparação com a Context API tradicional.\n- **Estado do Servidor (TanStack/React Query):** Dados obtidos via requisições de rede. Possui desafios únicos como sincronização, invalidação de cache, tentativas de re-fetch automáticas e otimização offline.`
    },
    {
      id: 'vitals',
      title: 'Core Web Vitals & Otimizações de UX',
      icon: Zap,
      tech: 'Performance Metrics',
      desc: 'As três principais métricas de performance do Google que impactam diretamente o SEO e a conversão.',
      full: `Criadas pelo Google, estas métricas medem a experiência real de navegação do usuário:\n\n1. **LCP (Largest Contentful Paint):** Mede a velocidade de carregamento do conteúdo principal (ex: a imagem principal da página). Meta ideal: menos de 2.5 segundos.\n2. **INP (Interaction to Next Paint):** Substitui o antigo FID. Mede o atraso visual após o usuário clicar ou interagir com a página. Meta ideal: menos de 200 milissegundos.\n3. **CLS (Cumulative Layout Shift):** Mede a instabilidade visual causada por elementos que se movem de lugar sozinhos durante o carregamento (como anúncios ou imagens sem dimensões definidas). Meta ideal: menos de 0.1.\n\n**Otimizações:**\n- Usar \`loading="lazy"\` para imagens abaixo da dobra.\n- Definir tamanhos fixos (\`width\` e \`height\`) nas tags de imagens para evitar CLS.\n- Executar debounces e throttles em interações pesadas para manter o INP baixo.`
    },
    {
      id: 'bundling',
      title: 'Bundlers: O Salto Tecnológico de Vite vs. Webpack',
      icon: RefreshCw,
      tech: 'Build Pipelines',
      desc: 'Como o Hot Module Replacement via ESM Nativo no Vite mudou a velocidade de desenvolvimento.',
      full: `O ecossistema JavaScript precisa processar código moderno (TS, JSX, CSS) em arquivos finais compatíveis com o navegador. \n\n- **Webpack (Era Antiga):** Analisa e constrói todo o grafo de dependências da aplicação antes de subir o servidor local. À medida que o projeto cresce, o reinício e o Hot Module Replacement (HMR) ficam lentos (levando segundos).\n- **Vite (Era Moderna):** Revolucionou o mercado dividindo o código em duas partes:\n  1. *Dependências estáticas:* Pré-compiladas uma única vez com a ferramenta ultra rápida \`esbuild\` (escrita em Go).\n  2. *Código Fonte:* Servido utilizando suporte nativo do navegador para Módulos ES (ESM). O Vite carrega apenas os arquivos que estão sendo visualizados na tela no momento. Se um arquivo é alterado, apenas ele é re-solicitado pelo browser, tornando o HMR instantâneo independente do tamanho do projeto.`
    }
  ];

  return (
    <div className="space-y-6">
      {/* Component Header / Card wrapper */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Network className="h-5 w-5 text-emerald-600 animate-pulse" />
              Simulador de Rate Limiting (Debounce vs. Throttle)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Experimente a diferença de desempenho e requisições simuladas de rede ao limitar a frequência de eventos.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              label="Resetar Métricas"
              variant="secondary"
              size="sm"
              onClick={handleReset}
            />
          </div>
        </div>

        {/* Simulator Type Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-xl max-w-sm mb-6 border border-slate-200">
          <button
            onClick={() => { setActiveSim('keyboard'); handleReset(); }}
            className={`flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
              activeSim === 'keyboard'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Keyboard className="h-4 w-4" />
            Digitação em Busca
          </button>
          <button
            onClick={() => { setActiveSim('mouse'); handleReset(); }}
            className={`flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
              activeSim === 'mouse'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <MousePointer className="h-4 w-4" />
            Movimento do Mouse
          </button>
        </div>

        {/* Interactive Testing Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: Trigger Area (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Settings className="h-3.5 w-3.5 text-slate-400" />
                Área de Interação Ativa
              </span>

              {activeSim === 'keyboard' ? (
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Digite rapidamente para simular uma busca em API:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Pesquisar usuários, produtos..."
                      value={query}
                      onChange={handleInputChange}
                      className="w-full pl-3 pr-10 py-2.5 bg-white border border-slate-250 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-sans"
                    />
                    <kbd className="absolute right-3 top-2.5 text-[10px] bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-400 font-mono select-none">
                      500ms
                    </kbd>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    * Digite continuamente. O Debounce aguardará 500ms após você parar. O Throttle disparará no máximo a cada 500ms de digitação ativa.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <span className="block text-xs font-semibold text-slate-700">
                    Mova o cursor continuamente sobre a área cinza:
                  </span>
                  <div
                    onMouseMove={handleMouseMove}
                    className="h-32 bg-slate-200 hover:bg-slate-250 rounded-xl border border-dashed border-slate-350 flex flex-col items-center justify-center cursor-crosshair transition-colors p-4 group select-none relative overflow-hidden"
                  >
                    <MousePointer className="h-6 w-6 text-slate-400 group-hover:scale-110 transition-transform mb-1.5" />
                    <span className="text-xs font-bold text-slate-500">Mapeador de Coordenadas</span>
                    <span className="text-[9px] font-mono text-slate-400 block mt-0.5">Dispara eventos MouseMove</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Action Code inspection */}
            <div className="border border-slate-150 rounded-xl p-4 bg-slate-50/50 space-y-3.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide block">
                Algoritmos Puros (Estudo)
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={handleInspectDebounce}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer border border-slate-950 active:scale-95"
                >
                  <Code className="h-3.5 w-3.5 text-emerald-400" />
                  Ver Debounce TS
                </button>
                <button
                  onClick={handleInspectThrottle}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer border border-slate-950 active:scale-95"
                >
                  <Code className="h-3.5 w-3.5 text-emerald-400" />
                  Ver Throttle TS
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Telemetry and Visual Timelines (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Columns structure for event trackers */}
            <div className="grid grid-cols-3 gap-3">
              
              {/* RAW */}
              <div className="bg-rose-50/40 border border-rose-100 rounded-xl p-3.5 flex flex-col justify-between h-[120px]">
                <div>
                  <span className="text-[10px] font-extrabold text-rose-500 uppercase tracking-wider block">
                    Sem Controle
                  </span>
                  <span className="text-[10px] text-slate-400">Total de Eventos</span>
                </div>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-black text-rose-600 font-mono">{rawCount}</span>
                  <span className="text-[10px] text-slate-400">reqs</span>
                </div>
                <div className="text-[9px] text-rose-500 font-semibold mt-1">
                  Carga Total (100%)
                </div>
              </div>

              {/* DEBOUNCED */}
              <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-3.5 flex flex-col justify-between h-[120px]">
                <div>
                  <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider block">
                    Debounce (500ms)
                  </span>
                  <span className="text-[10px] text-slate-400">Filtragem Inativa</span>
                </div>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-black text-emerald-600 font-mono">{debounceCount}</span>
                  <span className="text-[10px] text-slate-400">reqs</span>
                </div>
                <div className="text-[9px] text-emerald-600 font-semibold mt-1 flex items-center gap-0.5">
                  <Zap className="h-3 w-3 text-emerald-500 fill-emerald-500" />
                  Economia: {debounceSavings}%
                </div>
              </div>

              {/* THROTTLED */}
              <div className="bg-indigo-50/40 border border-indigo-100 rounded-xl p-3.5 flex flex-col justify-between h-[120px]">
                <div>
                  <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block">
                    Throttle (500ms)
                  </span>
                  <span className="text-[10px] text-slate-400">Intervalo Fixo</span>
                </div>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-black text-indigo-600 font-mono">{throttleCount}</span>
                  <span className="text-[10px] text-slate-400">reqs</span>
                </div>
                <div className="text-[9px] text-indigo-600 font-semibold mt-1 flex items-center gap-0.5">
                  <Server className="h-3 w-3 text-indigo-500" />
                  Economia: {throttleSavings}%
                </div>
              </div>
            </div>

            {/* Live Feed Event Timeline Visualizer */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-900 text-slate-250 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Server className="h-3.5 w-3.5 text-emerald-500" />
                  Fluxo de Rede do Servidor (Últimos Eventos)
                </span>
                <span className="text-[10px] text-slate-500">
                  Total de Logs: {logs.length}
                </span>
              </div>

              <div className="h-[140px] overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-slate-850 pr-1 text-[11px]">
                {logs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500 text-[10px] italic">
                    <span>Aguardando interações na área de controle...</span>
                    <span>Digite no campo ou mova o mouse para disparar requisições.</span>
                  </div>
                ) : (
                  logs.map((log) => (
                    <div 
                      key={log.id} 
                      className={`flex items-center justify-between py-1 px-2.5 rounded border ${
                        log.type === 'raw' 
                          ? 'bg-rose-950/45 border-rose-900/50 text-rose-300' 
                          : log.type === 'debounce' 
                          ? 'bg-emerald-950/45 border-emerald-900/50 text-emerald-350' 
                          : 'bg-indigo-950/45 border-indigo-900/50 text-indigo-300'
                      } animate-scale-in`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          log.type === 'raw' ? 'bg-rose-500' : log.type === 'debounce' ? 'bg-emerald-500' : 'bg-indigo-500'
                        }`} />
                        <span className="font-extrabold uppercase text-[9px]">{log.type}</span>
                        <span className="text-slate-400">|</span>
                        <span className="truncate max-w-[280px]">{log.label}</span>
                      </span>
                      <span className="text-slate-500 text-[10px] font-mono">{log.timestamp}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* CORE CONCEPTS BASE GLOSSARY */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-lg space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <BookOpen className="h-5 w-5 text-emerald-400" />
          <div>
            <h3 className="text-lg font-bold">Base de Conceitos de Engenharia Frontend</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Tópicos de arquitetura de software cobrindo padrões plenos e sêniores de desenvolvimento web.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {concepts.map((concept) => {
            const isExpanded = expandedConcept === concept.id;
            const IconComponent = concept.icon;
            
            return (
              <div 
                key={concept.id}
                className={`border rounded-xl transition-all overflow-hidden ${
                  isExpanded 
                    ? 'border-emerald-500/50 bg-slate-950' 
                    : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                }`}
              >
                {/* Header card triggers expander */}
                <button
                  onClick={() => setExpandedConcept(isExpanded ? null : concept.id)}
                  className="w-full text-left p-4 flex items-center justify-between cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2 rounded-lg ${isExpanded ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                      <IconComponent className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-100">{concept.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{concept.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <span className="text-[10px] font-mono bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-400 hidden sm:inline">
                      {concept.tech}
                    </span>
                    <span className={`text-xs font-bold transition-transform duration-300 ${isExpanded ? 'rotate-180 text-emerald-400' : 'text-slate-500'}`}>
                      ▼
                    </span>
                  </div>
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-800/80 animate-fade-in text-xs text-slate-300 leading-relaxed space-y-4">
                    <div className="whitespace-pre-line text-slate-300">
                      {concept.full}
                    </div>
                    
                    {/* Embedded UX Insight box inside concept */}
                    <div className="flex gap-2.5 bg-slate-900 p-3 rounded-lg border border-slate-800/70 text-slate-400">
                      <Info className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-200 block">Conexão com UI/UX:</span>
                        <p className="mt-0.5 leading-relaxed">
                          {concept.id === 'vdom' && "Manter reconciliações leves garante taxas de atualização fluidas em 60fps (ou 120fps), evitando travamentos em páginas complexas."}
                          {concept.id === 'ssr' && "Estratégias híbridas reduzem o First Contentful Paint (FCP). Usuários abandonam sites que levam mais de 3 segundos para carregar."}
                          {concept.id === 'state' && "Gerenciar estados de carregamento de forma local evita a temida cintilação (layout shifts/flicker) e melhora a percepção de velocidade da aplicação."}
                          {concept.id === 'vitals' && "Garantir bons resultados de Core Web Vitals diminui a taxa de rejeição da página e aumenta significativamente o engajamento geral."}
                          {concept.id === 'bundling' && "Um pipeline rápido permite iterações de UX e correção de bugs ágeis. CSS modularizado evita vazamentos de estilo inesperados na interface."}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
