import React, { useState } from 'react';
import { Shield, AlertCircle, CheckCircle, Scale, FileCode } from 'lucide-react';

export const A11yShowcase: React.FC = () => {
  const [textColor, setTextColor] = useState('#0f172a'); // slate-900
  const [bgColor, setBgColor] = useState('#f8fafc'); // slate-50

  // 1. Math formulas for relative luminance and contrast ratio (WCAG 2.1 specification)
  const hexToRgb = (hex: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const getChannelLuminance = (val: number) => {
    const s = val / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };

  const getLuminance = (hex: string) => {
    const rgb = hexToRgb(hex);
    const r = getChannelLuminance(rgb.r);
    const g = getChannelLuminance(rgb.g);
    const b = getChannelLuminance(rgb.b);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const getContrastRatio = (color1: string, color2: string) => {
    const l1 = getLuminance(color1);
    const l2 = getLuminance(color2);
    const brightest = Math.max(l1, l2);
    const darkest = Math.min(l1, l2);
    return (brightest + 0.05) / (darkest + 0.05);
  };

  const contrast = getContrastRatio(textColor, bgColor);

  // WCAG thresholds
  const passesAANormal = contrast >= 4.5;
  const passesAALarge = contrast >= 3.0;
  const passesAAANormal = contrast >= 7.0;
  const passesAAALarge = contrast >= 4.5;

  const pourPrinciples = [
    {
      title: '1. Percebível (Perceivable)',
      desc: 'Toda informação apresentada não pode ser invisível para todos os sentidos do usuário. Exemplo: Imagens devem possuir texto alternativo (alt), vídeos devem ter legendas, e textos devem possuir contraste adequado contra o fundo.'
    },
    {
      title: '2. Operável (Operable)',
      desc: 'Os componentes da interface de usuário e a navegação devem ser operáveis física e mentalmente. O site deve funcionar 100% via teclado (tecla Tab, Enter, Space), sem armadilhas de foco, e não deve conter gatilhos visuais para convulsões.'
    },
    {
      title: '3. Compreensível (Understandable)',
      desc: 'A operação e o texto da interface devem ser compreensíveis. A linguagem do site deve ser declarada no código (ex: lang="pt-BR"), o comportamento dos componentes deve ser previsível, e mensagens de ajuda no input devem evitar erros.'
    },
    {
      title: '4. Robusto (Robust)',
      desc: 'O conteúdo deve ser robusto o bastante para que possa ser decodificado de forma confiável por uma grande variedade de navegadores e tecnologias assistivas (como leitores de tela NVDA, JAWS ou VoiceOver), utilizando tags HTML semânticas.'
    }
  ];

  return (
    <div className="space-y-8 animate-scale-in">
      
      {/* SECTION 1: POUR PRINCIPLES */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-sans">
            <Shield className="h-5 w-5 text-indigo-650" />
            Princípios WCAG 2.1 — Diretrizes POUR
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            As Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.1) são estruturadas sobre quatro pilares básicos para garantir o acesso universal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pourPrinciples.map((item) => (
            <div key={item.title} className="border border-slate-200 rounded-xl p-5 bg-slate-550/5 space-y-2">
              <h4 className="text-sm font-bold text-slate-800 font-sans">{item.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: CONTRAST MATRIX (INTERACTIVE MATH) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-sans">
            <Scale className="h-5 w-5 text-emerald-650" />
            Analisador de Contraste WCAG 2.1
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Escolha as cores de fundo e do texto. Nosso algoritmo calculará a luminância relativa sRGB sintonizada com os requisitos de conformidade AA e AAA da WCAG.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* CONTROLLER SWITCHERS (Left 4 Cols) */}
          <div className="lg:col-span-4 bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Seletor de Cores
            </span>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Cor do Texto</label>
                <div className="flex gap-2">
                  <input 
                    type="color" 
                    value={textColor} 
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-10 h-10 border border-slate-300 rounded cursor-pointer"
                  />
                  <input 
                    type="text" 
                    value={textColor} 
                    onChange={(e) => setTextColor(e.target.value)}
                    className="flex-1 px-3 py-1 border border-slate-250 rounded-lg text-xs font-mono text-slate-700 uppercase focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Cor do Fundo</label>
                <div className="flex gap-2">
                  <input 
                    type="color" 
                    value={bgColor} 
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-10 h-10 border border-slate-300 rounded cursor-pointer"
                  />
                  <input 
                    type="text" 
                    value={bgColor} 
                    onChange={(e) => setBgColor(e.target.value)}
                    className="flex-1 px-3 py-1 border border-slate-250 rounded-lg text-xs font-mono text-slate-700 uppercase focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 font-mono leading-normal pt-2 border-t border-slate-200">
              Fórmula de Luminância:
              <br />
              <code>L = 0.2126*R + 0.7152*G + 0.0722*B</code>
            </div>
          </div>

          {/* DYNAMIC RENDERING PAD (Middle 4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between p-6 rounded-xl border border-slate-200 shadow-inner relative overflow-hidden"
               style={{ backgroundColor: bgColor }}
          >
            <div className="space-y-2">
              <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded border border-slate-300"
                    style={{ color: textColor, borderColor: `${textColor}40` }}
              >
                Renderizador de UI
              </span>
              <h4 className="text-base font-extrabold" style={{ color: textColor }}>
                Texto de Teste
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: textColor }}>
                Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.
              </p>
            </div>

            <div className="text-[10px] font-mono pt-4 border-t" style={{ color: textColor, borderColor: `${textColor}20` }}>
              Taxa de Contraste: <strong>{contrast.toFixed(2)}:1</strong>
            </div>
          </div>

          {/* ACCESSIBILITY REPORT (Right 4 Cols) */}
          <div className="lg:col-span-4 border border-slate-200 rounded-xl p-6 bg-slate-50 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Relatório de Acessibilidade
              </span>

              {/* AA Level */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-1.5">
                  <span className="font-semibold text-slate-650">Nível AA (Legibilidade Padrão)</span>
                  <span className="text-[10px] font-mono text-slate-400">Min 4.5:1</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>Texto Comum:</span>
                  {passesAANormal ? (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" /> PASSA
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-150 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> FALHA
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>Texto Grande (&ge;18pt):</span>
                  {passesAALarge ? (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" /> PASSA
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-150 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> FALHA
                    </span>
                  )}
                </div>
              </div>

              {/* AAA Level */}
              <div className="space-y-2.5 pt-2 border-t border-slate-200">
                <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-1.5">
                  <span className="font-semibold text-slate-650">Nível AAA (Alta Legibilidade)</span>
                  <span className="text-[10px] font-mono text-slate-400">Min 7.0:1</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>Texto Comum:</span>
                  {passesAAANormal ? (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" /> PASSA
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-150 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> FALHA
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>Texto Grande (&ge;18pt):</span>
                  {passesAAALarge ? (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" /> PASSA
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-150 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> FALHA
                    </span>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* SECTION 3: SEMANTIC HTML VS DIV SOUP */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-sans">
            <FileCode className="h-5 w-5 text-indigo-650" />
            HTML Semântico vs. Div Soup (Acessibilidade Prática)
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Mapear botões e links com elementos semânticos adequados é crítico para a robustez e leitura por leitores de tela de tecnologias assistivas.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 font-mono text-xs">
          
          {/* BAD EXECUTION: DIV SOUP */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 space-y-3">
            <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded border border-rose-150">
              ⚠️ Div Soup (Incorreto)
            </span>
            <pre className="text-slate-600 overflow-x-auto whitespace-pre p-3 bg-white border border-slate-200 rounded-lg leading-relaxed">
{`/* CSS */
.btn {
  padding: 8px 16px;
  background-color: #059669;
  color: white;
  cursor: pointer;
}

/* React Component */
<div 
  onClick={handleBtnClick} 
  className="btn"
>
  Confirmar Transação
</div>`}
            </pre>
            <div className="text-[11px] font-sans text-slate-500 leading-normal">
              <strong>Problemas gerados:</strong> Leitores de tela ignoram o elemento (não anunciam como botão). Usuários de teclado não conseguem navegar via tecla <code className="bg-slate-200 px-0.5 rounded">Tab</code> ou acionar via <code className="bg-slate-200 px-0.5 rounded">Space/Enter</code>.
            </div>
          </div>

          {/* GOOD EXECUTION: SEMANTIC HTML */}
          <div className="border border-slate-200 rounded-xl p-5 bg-white shadow-md space-y-3">
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-150">
              ✅ HTML Semântico (Correto)
            </span>
            <pre className="text-emerald-800 overflow-x-auto whitespace-pre p-3 bg-emerald-50/10 border border-emerald-150 rounded-lg leading-relaxed">
{`/* React Component */
<button 
  type="button" 
  onClick={handleBtnClick}
  className="px-4 py-2 bg-emerald-650 text-white rounded font-bold cursor-pointer hover:bg-emerald-750 transition-all focus:ring-2 focus:ring-emerald-500 focus:outline-none"
>
  Confirmar Transação
</button>`}
            </pre>
            <div className="text-[11px] font-sans text-slate-600 leading-normal">
              <strong>Benefícios gerados:</strong> Acessível por teclado por padrão (nativamente inserido no fluxo de foco). Leitores anunciam como "Botão de clique, Confirmar Transação". Suporte nativo aos gatilhos de clique de teclado.
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
};
