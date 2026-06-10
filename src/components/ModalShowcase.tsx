import React, { useState, useEffect, useRef } from 'react';
import { X, ShieldAlert, Sparkles, CheckSquare } from 'lucide-react';
import { Button } from './Button';

export const ModalShowcase: React.FC = () => {
  const [openAmateur, setOpenAmateur] = useState(false);
  const [openPro, setOpenPro] = useState(false);
  
  const proModalRef = useRef<HTMLDivElement>(null);
  const proCloseBtnRef = useRef<HTMLButtonElement>(null);

  // Keyboard handler for Pro Modal (ESC key closes it)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openPro) {
          setOpenPro(false);
          logAction('ESC pressionada - Modal fechada via teclado');
        }
      }
    };

    if (openPro) {
      window.addEventListener('keydown', handleKeyDown);
      // Accessibility: Auto-focus the close button or first action when modal opens
      setTimeout(() => proCloseBtnRef.current?.focus(), 100);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPro]);

  const [modalLogs, setModalLogs] = useState<string[]>([]);

  const logAction = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setModalLogs((prev) => [`[${time}] ${msg}`, ...prev.slice(0, 3)]);
  };

  const handleOutsideClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setOpenPro(false);
      logAction('Clique externo - Modal fechada');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6 relative">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Módulo 6: Modais, Overlays & Acessibilidade</h3>
        <p className="text-sm text-slate-500 mt-1">
          Explore como modais, alertas e menus sobrepostos devem se comportar para manter a acessibilidade (a11y) e o conforto do usuário.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* AMATEUR BLOCK */}
        <div className="border border-slate-200 rounded-xl p-6 bg-slate-50/50 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-md w-fit">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Modal Amadora (Inacessível)</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Modais sem transições de abertura são agressivas aos olhos. Se não houver escurecimento correto do fundo ou atalhos de teclado (como a tecla <code className="bg-slate-200 px-1 py-0.5 rounded">ESC</code>), o usuário se sentirá preso.
            </p>
          </div>
          <button
            onClick={() => {
              setOpenAmateur(true);
              logAction('Modal Amadora Aberta (Sem transições)');
            }}
            className="w-full mt-6 bg-slate-700 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg text-xs cursor-pointer"
          >
            Abrir Modal Amadora
          </button>
        </div>

        {/* PRO BLOCK */}
        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-md flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-md w-fit">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Modal Profissional (Acessível)</span>
            </div>
            <p className="text-xs text-slate-650 leading-relaxed">
              Possui transição suave de fade-in no fundo escurecido, efeito de zoom elástico na caixa central, fecha ao pressionar <code className="bg-slate-150 px-1 py-0.5 rounded text-slate-800 font-bold">ESC</code>, ao clicar no fundo, ou no botão proeminente.
            </p>
          </div>
          <button
            onClick={() => {
              setOpenPro(true);
              logAction('Modal Profissional Aberta (Com Spring & Teclado)');
            }}
            className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-lg text-xs cursor-pointer shadow"
          >
            Abrir Modal Profissional
          </button>
        </div>

      </div>

      {/* Real-time a11y telemetry */}
      {modalLogs.length > 0 && (
        <div className="bg-slate-950 text-slate-300 font-mono text-[10px] p-4 rounded-xl border border-slate-900 mt-2">
          <span className="text-indigo-400 font-bold block mb-1">📟 Telêmetro de Acessibilidade:</span>
          {modalLogs.map((log, idx) => (
            <div key={idx} className="truncate">{log}</div>
          ))}
        </div>
      )}

      {/* ========================================================================= */}
      {/* AMATEUR MODAL OVERLAY */}
      {openAmateur && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30">
          {/* Box is placed instantly, no opacity transition */}
          <div className="bg-white border border-gray-300 p-4 max-w-sm w-full rounded-sm">
            <div className="flex justify-between items-center pb-2 border-b border-gray-200">
              <h4 className="text-sm font-bold text-gray-800">MODAL_WARN_SYSTEM</h4>
              <button 
                onClick={() => {
                  setOpenAmateur(false);
                  logAction('Modal Amadora Fechada');
                }}
                className="text-gray-400 text-xs font-bold hover:text-black cursor-pointer"
              >
                [X]
              </button>
            </div>
            <p className="text-xs text-gray-600 mt-3 leading-tight">
              Aviso técnico: Esta modal não captura o foco e não fecha com clique fora ou tecla ESC. O botão de fechar é um caractere bruto de texto "[X]".
            </p>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  setOpenAmateur(false);
                  logAction('Modal Amadora Fechada via OK');
                }}
                className="bg-slate-650 text-white px-3 py-1 text-xs rounded-sm cursor-pointer"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PROFESSIONAL MODAL OVERLAY (With transitions simulated via React classes) */}
      {openPro && (
        <div 
          onClick={handleOutsideClick}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 ease-out animate-fade-in"
        >
          {/* Styles injected to handle opening animation transitions */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes scaleUp {
              from { transform: scale(0.95); opacity: 0; }
              to { transform: scale(1); opacity: 1; }
            }
            .animate-fade-in {
              animation: fadeIn 0.2s ease-out forwards;
            }
            .animate-scale-up {
              animation: scaleUp 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            }
          `}} />

          {/* Modal Container Box */}
          <div 
            ref={proModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 max-w-md w-full mx-4 space-y-4 animate-scale-up"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-emerald-500" />
                <h4 id="modal-title" className="text-base font-bold text-slate-900">
                  Exportação Concluída
                </h4>
              </div>
              <button
                ref={proCloseBtnRef}
                onClick={() => {
                  setOpenPro(false);
                  logAction('Modal Profissional Fechada via Botão Fechar');
                }}
                aria-label="Fechar diálogo"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all focus:ring-2 focus:ring-slate-350 focus:outline-none cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Modal Body */}
            <p className="text-sm text-slate-600 leading-relaxed">
              O relatório espacial de biomassa florestal para <strong>Lucas Boaro</strong> foi processado e formatado no padrão geoJSON de alta resolução. Deseja efetuar o download dos assets agora?
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-3 border-t border-slate-100">
              <Button
                label="Efetuar Download"
                variant="primary"
                size="sm"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                onClick={() => {
                  alert('Download iniciado!');
                  setOpenPro(false);
                  logAction('Ação Confirmada: Download Iniciado');
                }}
              />
              <Button
                label="Cancelar"
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => {
                  setOpenPro(false);
                  logAction('Modal Profissional Cancelada');
                }}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
