import React, { useEffect } from 'react';
import { X, HelpCircle } from 'lucide-react';
import { CodeViewer } from './CodeViewer';

interface CodeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  code: string;
  language: string;
  explanation: string;
}

export const CodeDrawer: React.FC<CodeDrawerProps> = ({
  isOpen,
  onClose,
  title,
  code,
  language,
  explanation,
}) => {
  // Listen for ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      // Prevent body scroll when drawer is open
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Dark backdrop blur overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Sliding Drawer Container */}
      <div
        className={`absolute top-0 right-0 h-full w-full max-w-[640px] bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out z-10 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800 text-white">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-100">
              Inspetor de Engenharia: {title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border border-transparent active:scale-95"
            title="Fechar Inspetor (ESC)"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 text-slate-300 text-xs leading-relaxed">
          {/* Conceptual Summary */}
          <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-200 flex items-center gap-1.5">
              <HelpCircle className="h-4 w-4 text-emerald-400" />
              Objetivo de Aprendizado
            </h4>
            <p className="text-slate-400 leading-relaxed font-sans">
              Este painel expõe a lógica interna do componente. Analisar como o código reage de forma parametrizada ajuda a entender a integração entre regras de negócio corporativas e a renderização rápida do React.
            </p>
          </div>

          {/* Interactive Code Viewer wrapper */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Estrutura de Implementação TSX / TypeScript
            </span>
            {code ? (
              <CodeViewer 
                code={code} 
                language={language} 
                explanation={explanation} 
              />
            ) : (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center text-slate-500 italic">
                Nenhum snippet foi carregado.
              </div>
            )}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 bg-slate-950/80 border-t border-slate-800 text-[10px] text-slate-500 font-mono flex items-center justify-between">
          <span>Lucas Boaro — Showroom de UI/UX</span>
          <span>Tecnologia: React + Strict TS</span>
        </div>
      </div>
    </div>
  );
};
