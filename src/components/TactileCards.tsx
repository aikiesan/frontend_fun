import React, { useState } from 'react';
import { Sparkles, Terminal, Activity, RefreshCw } from 'lucide-react';

interface ClickLog {
  id: string;
  time: string;
  card: string;
  event: string;
}

export const TactileCards: React.FC = () => {
  const [logs, setLogs] = useState<ClickLog[]>([]);
  const [customDuration, setCustomDuration] = useState<number>(200);
  const [customCurve, setCustomCurve] = useState<string>('spring'); // 'linear' | 'ease' | 'spring'
  const [activePlaygroundIndex, setActivePlaygroundIndex] = useState<number | null>(null);

  const logClick = (cardName: string, eventName: string) => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${(now.getMilliseconds() / 10).toFixed(0).padStart(2, '0')}`;
    const newLog: ClickLog = {
      id: Math.random().toString(),
      time: timeStr,
      card: cardName,
      event: eventName,
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 4)]);
  };

  const getCurveClass = () => {
    if (customCurve === 'linear') return 'transition-all ease-linear';
    if (customCurve === 'ease') return 'transition-all ease-in-out';
    return 'transition-all cubic-bezier-spring';
  };

  const getPlaygroundStyle = () => {
    const timing = customCurve === 'spring' ? 'cubic-bezier(0.175, 0.885, 0.32, 1.275)' : undefined;
    return {
      transitionDuration: `${customDuration}ms`,
      transitionTimingFunction: timing,
    };
  };

  const clearLogs = () => setLogs([]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-8">
      <style dangerouslySetInnerHTML={{__html: `
        .cubic-bezier-spring {
          transition-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}} />

      <div>
        <h3 className="text-xl font-bold text-slate-900">Módulo 3: Micro-Interações & Sensibilidade Tátil</h3>
        <p className="text-sm text-slate-500 mt-1">
          Explore o feedback físico. Transições suaves e respostas elásticas satisfazem a expectativa motora do usuário, tornando a interface orgânica.
        </p>
      </div>

      {/* Row of Three Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* CARD A: STATIC */}
        <div 
          onClick={() => logClick('Card A (Estático)', 'Clique registrado (Transição Rígida)')}
          className="border border-slate-250 bg-slate-550/5 p-6 rounded-xl hover:bg-slate-100 hover:border-slate-400 cursor-pointer"
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-bold">
              Card A: Estático
            </span>
          </div>
          <h4 className="text-base font-bold text-slate-800 mt-4">Sem Transição</h4>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Muda de estado instantaneamente quando o mouse entra. Parece rígido, abrupto e sem refinamento visual. Não acompanha o movimento ocular.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-mono text-slate-400">
            CSS: no-transition
          </div>
        </div>

        {/* CARD B: HOVER ELEVATION */}
        <div 
          onClick={() => logClick('Card B (Elevação)', 'Clique registrado (Transição Suave)')}
          className="border border-slate-200 bg-white p-6 rounded-xl shadow-sm hover:shadow-lg hover:border-emerald-500 transition-all duration-300 ease-in-out cursor-pointer"
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-150 font-bold">
              Card B: Suave
            </span>
          </div>
          <h4 className="text-base font-bold text-slate-800 mt-4">Elevação & Sombra</h4>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Interpola suavemente a sombra e a cor da borda ao longo de 300ms. Evita mudanças bruscas de contraste e relaxa a percepção visual do usuário.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-400">
            CSS: transition-all duration-300
          </div>
        </div>

        {/* CARD C: CLICK PRESSURE / SPRING SCALE */}
        <div 
          onClick={() => logClick('Card C (Elástico)', 'Clique registrado (Efeito Mola)')}
          className="border border-slate-200 bg-white p-6 rounded-xl shadow-sm hover:border-indigo-500 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-150 cursor-pointer"
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-150 font-bold">
              Card C: Elástico
            </span>
          </div>
          <h4 className="text-base font-bold text-slate-800 mt-4">Pressão Física de Clique</h4>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Expande levemente no hover e se contrai no clique. Simula a resistência física de botões reais, oferecendo validação tátil imediata.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-400">
            CSS: hover:scale-[1.02] active:scale-[0.98]
          </div>
        </div>

      </div>

      {/* Physics Sandbox Control Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-slate-150">
        
        {/* Controller Panel (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-5 bg-slate-50 p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 font-sans">
              <Activity className="h-4 w-4 text-indigo-600" />
              Controlador de Física Tátil
            </span>
            <div className="text-[10px] text-slate-400 font-mono">Configure as curvas de transição</div>
          </div>

          <div className="space-y-4">
            {/* Timing Slider */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span>Duração da Animação: <strong className="text-indigo-600">{customDuration}ms</strong></span>
                <span>(Tempo de resposta visual)</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="1000" 
                step="50"
                value={customDuration} 
                onChange={(e) => setCustomDuration(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            {/* Curve Select */}
            <div>
              <span className="text-xs font-semibold text-slate-700 block mb-1.5">Função de Easing (Aceleração)</span>
              <div className="grid grid-cols-3 gap-2">
                {(['linear', 'ease', 'spring'] as const).map((curve) => (
                  <button
                    key={curve}
                    onClick={() => setCustomCurve(curve)}
                    className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer capitalize ${
                      customCurve === curve
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                        : 'bg-white border-slate-250 text-slate-700 hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    {curve === 'spring' ? 'Mola (Spring)' : curve === 'ease' ? 'Suave (Ease)' : 'Linear'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Test Sandbox Trigger Card */}
          <div className="pt-2">
            <div 
              style={getPlaygroundStyle()}
              onMouseDown={() => setActivePlaygroundIndex(1)}
              onMouseUp={() => {
                setActivePlaygroundIndex(null);
                logClick('Painel Sandbox Personalizado', `Clique (Curva: ${customCurve === 'spring' ? 'Mola' : customCurve === 'ease' ? 'Suave' : 'Linear'}, Dur: ${customDuration}ms)`);
              }}
              className={`p-6 rounded-xl border-2 text-center select-none cursor-pointer bg-white ${getCurveClass()} ${
                activePlaygroundIndex === 1
                  ? 'border-indigo-600 shadow-inner scale-[0.94] bg-indigo-50/20' 
                  : 'border-slate-300 shadow-md hover:border-indigo-500 hover:scale-[1.04]'
              }`}
            >
              <Sparkles className="h-6 w-6 text-indigo-500 mx-auto animate-pulse" />
              <h4 className="text-sm font-bold text-slate-800 mt-2">Alvo de Testes Personalizável</h4>
              <p className="text-xs text-slate-500 mt-1">Passe o mouse e clique para sentir a configuração de física atual</p>
            </div>
          </div>
        </div>

        {/* Real-time Click Event Console Logger (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-slate-200 rounded-xl overflow-hidden bg-slate-950 text-slate-300 font-mono text-xs shadow-inner animate-scale-in">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wide">
              <Terminal className="h-3.5 w-3.5 text-indigo-400" />
              Console de Logs Táteis
            </span>
            {logs.length > 0 && (
              <button
                onClick={clearLogs}
                className="hover:text-rose-450 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="h-2.5 w-2.5" />
                Limpar
              </button>
            )}
          </div>

          <div className="p-4 flex-1 space-y-2.5 overflow-y-auto max-h-[220px]">
            {logs.length === 0 ? (
              <div className="text-slate-500 italic text-[11px] h-full flex items-center justify-center text-center leading-relaxed">
                Sistema ocioso...
                <br />
                Interaja com os painéis acima para gerar eventos
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex flex-col gap-0.5 border-b border-slate-900 pb-2">
                  <div className="flex justify-between text-[10px] text-slate-550">
                    <span>{log.time}</span>
                    <span className="text-indigo-450 font-semibold">{log.card}</span>
                  </div>
                  <div className="text-emerald-400 text-[11px]">{log.event}</div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 bg-slate-900/40 text-[10px] text-slate-400 leading-relaxed border-t border-slate-900 font-mono">
            {customCurve === 'spring' ? (
              <span>Física: O efeito mola utiliza a curva cubic-bezier (0.175, 0.885, 0.32, 1.275), gerando um leve efeito de rebote elástico.</span>
            ) : (
              <span>Física: O cálculo de aceleração utiliza modelos matemáticos planos e lineares sem efeito elástico.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
