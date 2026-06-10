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
      title: 'Estado Ideal (Dados Carregados)',
      desc: 'O componente carregou e renderizou com sucesso todos os dados necessários. Note os alinhamentos limpos, métricas fáceis de escanear e indicadores de status em destaque.',
      tip: 'Dica de UX: Priorize as informações principais. Não amontoe dados secundários. Use tamanhos e cores distintas para métricas principais.',
    },
    loading: {
      title: 'Estado de Carregamento (Skeleton UX)',
      desc: 'Em vez de usar spinners giratórios que geram ansiedade no usuário, blocos vazios simulam a estrutura da página. Isso diminui o tempo de espera percebido.',
      tip: 'Dica de UX: Configure as caixas de skeleton para terem exatamente o mesmo tamanho do componente final para evitar saltos de layout (CLS).',
    },
    empty: {
      title: 'Estado Vazio (Sem Resultados)',
      desc: 'O usuário aplicou filtros e retornou zero registros. Nunca exiba uma tela em branco ou simplesmente "0 resultados". Oriente o usuário sobre o que fazer a seguir.',
      tip: 'Dica de UX: Inclua um ícone explicativo amigável, um título direto e um botão de ação primário como "Redefinir Filtros".',
    },
    error: {
      title: 'Estado de Erro (Modo de Recuperação)',
      desc: 'A consulta ao banco falhou ou a internet caiu. Utilize tons suaves de vermelho. Explique claramente o ocorrido e disponibilize detalhes técnicos em colapsáveis.',
      tip: 'Dica de UX: Disponibilize sempre uma ação clara de recuperação, como um botão "Tentar Novamente". Nunca deixe o usuário num beco sem saída.',
    },
    success: {
      title: 'Estado de Sucesso (Ação Confirmada)',
      desc: 'Uma exportação ou análise de dados foi concluída com sucesso. Confirmar isso de forma positiva gera confiança e deixa claro que o processo acabou.',
      tip: 'Dica de UX: Use cores positivas (tons de esmeralda/verde) e movimentos sutis para destacar o sucesso, sugerindo passos futuros imediatamente.',
    },
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Módulo 2: Os 5 Estados Essenciais da UI</h3>
        <p className="text-sm text-slate-500 mt-1">
          Interfaces modernas precisam lidar de forma elegante com os ciclos de carregamento assíncronos de dados. Clique nas abas abaixo para ver as mudanças de estado.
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
            {state === 'ideal' ? 'Ideal' : state === 'loading' ? 'Carregamento' : state === 'empty' ? 'Vazio' : state === 'error' ? 'Erro' : 'Sucesso'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* RENDERED CARD PREVIEW (Left 7 Columns) */}
        <div className="lg:col-span-7 flex items-center justify-center p-6 bg-slate-550/5 rounded-xl border border-slate-100 min-h-[360px]">
          
          {/* 1. IDEAL STATE */}
          {activeState === 'ideal' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-md w-full max-w-md space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Sessão Ativa
                  </span>
                  <h4 className="text-base font-bold text-slate-800">Análise Espacial de Biomassa</h4>
                </div>
                <Layers className="h-5 w-5 text-slate-400" />
              </div>

              <div className="grid grid-cols-2 gap-4 py-2 border-y border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 block font-sans">Cobertura Florestal</span>
                  <span className="text-2xl font-black text-slate-800">76.4%</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-sans">Estoque de Carbono</span>
                  <span className="text-2xl font-black text-slate-800">12.8 t/ha</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Índice de Precisão</span>
                  <span>Alto (98.2%)</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '98.2%' }}></div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400">Última leitura: 2 minutos atrás</span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                  Conectado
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
              <div className="p-3 bg-slate-550/5 text-slate-400 rounded-full border border-slate-100">
                <Database className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-800">Nenhum Registro Encontrado</h4>
                <p className="text-xs text-slate-500 max-w-xs font-sans">
                  Não encontramos dados de biomassa para as coordenadas selecionadas. Tente ampliar os limites de filtragem geográfica.
                </p>
              </div>
              <Button
                label="Redefinir Filtros"
                variant="primary"
                size="sm"
                onClick={() => alert('Filtros redefinidos!')}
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
                  <h4 className="text-sm font-bold text-rose-950 font-sans">Falha de Conexão</h4>
                  <p className="text-xs text-rose-700 leading-relaxed font-sans">
                    O servidor da API de dados espaciais excedeu o tempo limite de 10000ms. Se estiver utilizando uma VPN, confira as permissões de proxy de rede.
                  </p>
                </div>
              </div>

              {/* Code Toggle */}
              <div className="rounded-lg overflow-hidden border border-rose-200 bg-white">
                <button
                  onClick={() => setShowErrorCode(!showErrorCode)}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-rose-800 bg-rose-100/50 hover:bg-rose-100/80 transition-all cursor-pointer"
                >
                  <span>Ver logs técnicos de depuração</span>
                  {showErrorCode ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {showErrorCode && (
                  <div className="p-3 bg-slate-900 text-slate-350 font-mono text-[10px] leading-relaxed border-t border-rose-200 overflow-x-auto">
                    <code>
                      Erro: TIMEOUT_DB_CONN (código: 504)
                      {"\n"}Em: src/api/spatialData.ts:42
                      {"\n"}Data: {new Date().toISOString()}
                    </code>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Button
                  label="Tentar Novamente"
                  variant="danger"
                  size="sm"
                  onClick={() => alert('Tentando reconectar...')}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white focus:ring-rose-500"
                >
                  <RefreshCw className="h-3 w-3 mr-2 animate-spin-slow" />
                  Tentar Novamente
                </Button>
              </div>
            </div>
          )}

          {/* 5. SUCCESS STATE */}
          {activeState === 'success' && (
            <div className="bg-emerald-550/5 rounded-xl border border-emerald-200 p-6 shadow-md w-full max-w-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-full shrink-0">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-base font-bold text-slate-800 font-sans">Sincronização Concluída!</h4>
                  <p className="text-xs text-slate-500 font-sans">
                    Modelo da Região 4 da Costa Rica exportado.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-white border border-emerald-100 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-700 font-mono">modelo_biomassa_cr4.json</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150 font-mono">
                  2.4 MB
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  label="Baixar Arquivo"
                  variant="primary"
                  size="sm"
                  onClick={() => alert('Baixando...')}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                />
                <Button
                  label="Ver Detalhes"
                  variant="secondary"
                  size="sm"
                  onClick={() => alert('Abrindo detalhes...')}
                  className="flex-1"
                />
              </div>
            </div>
          )}

        </div>

        {/* EDUCATIONAL DETAILS PANEL (Right 5 Columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-6">
          <div className="space-y-4">
            <span className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wide bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-md">
              DETALHES DO ESTADO
            </span>
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-slate-800">{stateExplanations[activeState].title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">{stateExplanations[activeState].desc}</p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200">
            <p className="text-xs text-emerald-805 font-semibold bg-emerald-50 border border-emerald-150 rounded-lg p-3 leading-relaxed">
              💡 {stateExplanations[activeState].tip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
