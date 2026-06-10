import React, { useState } from 'react';
import { Smartphone, Tablet, Monitor, Info, Sparkles } from 'lucide-react';

type DeviceMode = 'mobile' | 'tablet' | 'laptop';

export const ResponsiveSimulator: React.FC = () => {
  const [device, setDevice] = useState<DeviceMode>('laptop');

  const widths = {
    mobile: '360px',
    tablet: '720px',
    laptop: '100%'
  };

  // Check which breakpoints are active based on the width
  const isSmActive = device === 'tablet' || device === 'laptop';
  const isMdActive = device === 'tablet' || device === 'laptop';
  const isLgActive = device === 'laptop';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-4 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Módulo 8: Design Responsivo & Breakpoints do Tailwind</h3>
          <p className="text-sm text-slate-500 mt-1">
            Altere a largura do simulador abaixo para observar as mudanças de layout e ver quais regras de mídia se tornam ativas.
          </p>
        </div>

        {/* Device select buttons */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 self-start gap-1">
          <button
            onClick={() => setDevice('mobile')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
              device === 'mobile' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>Celular (360px)</span>
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
              device === 'tablet' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Tablet className="h-3.5 w-3.5" />
            <span>Tablet (720px)</span>
          </button>
          <button
            onClick={() => setDevice('laptop')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
              device === 'laptop' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>Desktop (Laptop)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
        
        {/* VIEWPORT CONTROLLER FRAME (Left 8 Cols) */}
        <div className="xl:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
            <span>Largura Simulada: <strong className="text-slate-800">{widths[device]}</strong></span>
            <span className="text-indigo-600">Simulador Sandbox</span>
          </div>

          {/* Resizing frame box */}
          <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200 min-h-[300px] flex items-center justify-center overflow-x-auto shadow-inner">
            
            <div 
              style={{ width: widths[device] }}
              className="bg-white rounded-xl border border-slate-250 shadow-md p-6 transition-all duration-350 min-h-[200px] flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              {/* Responsive Layout inside Simulator */}
              <div className={`flex transition-all duration-350 gap-5 ${
                device === 'mobile' ? 'flex-col items-center text-center' : 'flex-row items-start'
              }`}>
                {/* Visual Avatar frame */}
                <div className={`h-12 w-12 bg-indigo-50 border border-indigo-150 rounded-full flex items-center justify-center shrink-0 ${
                  device === 'mobile' ? 'mx-auto' : ''
                }`}>
                  <Sparkles className="h-5 w-5 text-indigo-600" />
                </div>

                <div className="space-y-1.5 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-150">
                    Costa Rica Scanner
                  </span>
                  <h4 className={`text-slate-900 font-extrabold ${
                    device === 'mobile' ? 'text-base' : 'text-lg tracking-tight'
                  }`}>
                    Análise Biomassa da Costa Rica
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Nossa equipe mapeou a distribuição de biomassa secundária. A responsividade garante leitura legível em qualquer dispositivo de campo do pesquisador.
                  </p>
                </div>
              </div>

              {/* Responsive Metric row */}
              <div className={`grid gap-4 py-3 border-y border-slate-100 ${
                device === 'mobile' ? 'grid-cols-1 text-center' : 'grid-cols-3'
              }`}>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase font-sans">Cobertura</span>
                  <strong className="text-slate-850 text-base">76.4%</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase font-sans">Carbono</span>
                  <strong className="text-slate-850 text-base">12.8 t/ha</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase font-sans">Região</span>
                  <strong className="text-indigo-600 text-base font-semibold">Costa Rica 4</strong>
                </div>
              </div>

              {/* Responsive Footer Button */}
              <div className={`flex items-center gap-3 pt-1 ${
                device === 'mobile' ? 'flex-col w-full' : 'flex-row justify-between'
              }`}>
                <span className="text-[10px] text-slate-400">Leitor ativo em campo</span>
                <button className={`bg-emerald-650 hover:bg-emerald-750 text-white font-bold py-2 px-4 rounded-lg text-xs cursor-pointer shadow-sm ${
                  device === 'mobile' ? 'w-full' : ''
                }`}>
                  Exportar GeoJSON
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* BREAKPOINTS DETECTOR PANEL (Right 4 Cols) */}
        <div className="xl:col-span-4 border border-slate-200 rounded-xl p-6 bg-slate-50 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Telemetria de Mídia (Tailwind)
            </span>

            {/* Breakpoint HUD status list */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg border bg-white shadow-sm">
                <span>Padrão (mobile):</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150">
                  ATIVO (&ge; 0px)
                </span>
              </div>

              <div className={`flex items-center justify-between p-2 rounded-lg border transition-all ${
                isSmActive ? 'bg-emerald-50 border-emerald-200 text-emerald-950 font-bold' : 'bg-white border-slate-200 opacity-60'
              }`}>
                <span>sm: (celular paisagem)</span>
                <span className={`text-[10px] px-2 py-0.5 rounded border ${
                  isSmActive ? 'bg-emerald-100 border-emerald-300' : 'bg-slate-100 border-slate-200 text-slate-400'
                }`}>
                  {isSmActive ? 'ATIVO (>=640px)' : 'INATIVO'}
                </span>
              </div>

              <div className={`flex items-center justify-between p-2 rounded-lg border transition-all ${
                isMdActive ? 'bg-emerald-50 border-emerald-200 text-emerald-950 font-bold' : 'bg-white border-slate-200 opacity-60'
              }`}>
                <span>md: (tablets)</span>
                <span className={`text-[10px] px-2 py-0.5 rounded border ${
                  isMdActive ? 'bg-emerald-100 border-emerald-300' : 'bg-slate-100 border-slate-200 text-slate-400'
                }`}>
                  {isMdActive ? 'ATIVO (>=768px)' : 'INATIVO'}
                </span>
              </div>

              <div className={`flex items-center justify-between p-2 rounded-lg border transition-all ${
                isLgActive ? 'bg-emerald-50 border-emerald-200 text-emerald-950 font-bold' : 'bg-white border-slate-200 opacity-60'
              }`}>
                <span>lg: (desktops comuns)</span>
                <span className={`text-[10px] px-2 py-0.5 rounded border ${
                  isLgActive ? 'bg-emerald-100 border-emerald-300' : 'bg-slate-100 border-slate-200 text-slate-400'
                }`}>
                  {isLgActive ? 'ATIVO (>=1024px)' : 'INATIVO'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs leading-normal flex items-start gap-1.5 font-sans">
            <Info className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
            <span>
              <strong>Nota a11y:</strong> Design responsivo não serve apenas para "ficar bonito no celular", mas sim para garantir ergonomia de toque e leitura a pesquisadores operando em campo.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
