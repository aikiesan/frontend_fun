import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ShieldAlert, Sparkles, Send } from 'lucide-react';
import { Button } from './Button';

export const FormUXShowcase: React.FC = () => {
  // Common states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Amateur validation states
  const [showAmateurAlert, setShowAmateurAlert] = useState(false);
  const [amateurError, setAmateurError] = useState('');

  // Pro validation states
  const [isEmailDirty, setIsEmailDirty] = useState(false);
  const [isPasswordDirty, setIsPasswordDirty] = useState(false);
  const [proSubmitted, setProSubmitted] = useState(false);
  const [isProLoading, setIsProLoading] = useState(false);
  const [shakeEmail, setShakeEmail] = useState(false);
  const [shakePassword, setShakePassword] = useState(false);

  // Validation logic
  const isEmailValid = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const getPasswordStrength = (val: string) => {
    if (!val) return { label: 'Vazio', color: 'bg-slate-200', text: 'text-slate-400', width: 'w-0' };
    if (val.length < 6) return { label: 'Fraca', color: 'bg-rose-500', text: 'text-rose-600', width: 'w-1/3' };
    if (val.length < 10) return { label: 'Média', color: 'bg-amber-500', text: 'text-amber-600', width: 'w-2/3' };
    return { label: 'Forte', color: 'bg-emerald-500', text: 'text-emerald-600', width: 'w-full' };
  };

  const passStrength = getPasswordStrength(password);

  const handleAmateurSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setAmateurError('Erro: input_email_undefined (Regexp failed ^.+@.+\\..+$)');
      setShowAmateurAlert(true);
      return;
    }
    if (!isEmailValid(email)) {
      setAmateurError('Regexp check failed on index 12. Email string matches invalid characters.');
      setShowAmateurAlert(true);
      return;
    }
    if (password.length < 6) {
      setAmateurError('PASSWORD_LENGTH_ERR: LENGTH IS LESS THAN LIMIT [6]');
      setShowAmateurAlert(true);
      return;
    }
    alert('Formulário enviado! (Mas a UX foi péssima)');
    setShowAmateurAlert(false);
  };

  const triggerShake = (type: 'email' | 'password') => {
    if (type === 'email') {
      setShakeEmail(true);
      setTimeout(() => setShakeEmail(false), 500);
    } else {
      setShakePassword(true);
      setTimeout(() => setShakePassword(false), 500);
    }
  };

  const handleProSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEmailDirty(true);
    setIsPasswordDirty(true);

    const emailOk = isEmailValid(email);
    const passOk = password.length >= 6;

    if (!emailOk) triggerShake('email');
    if (!passOk) triggerShake('password');

    if (emailOk && passOk) {
      setIsProLoading(true);
      setTimeout(() => {
        setIsProLoading(false);
        setProSubmitted(true);
      }, 1500);
    }
  };

  const resetProForm = () => {
    setEmail('');
    setPassword('');
    setIsEmailDirty(false);
    setIsPasswordDirty(false);
    setProSubmitted(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      {/* CSS custom keyframe animation for shaking invalid fields */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-4px); }
          40%, 80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}} />

      <div>
        <h3 className="text-xl font-bold text-slate-900">Módulo 5: Validação de Formulários & Feedbacks</h3>
        <p className="text-sm text-slate-500 mt-1">
          Comparação entre validações frustrantes pós-envio e feedbacks de validação fluida em tempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* LEFT COLUMN: AMATEUR FORM */}
        <div className="flex flex-col gap-4 border border-slate-200 rounded-xl p-6 bg-slate-50/50">
          <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-md w-fit">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Validação Amadora (Frustrante)</span>
          </div>

          <form onSubmit={handleAmateurSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Email</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Insira o email..."
                className="w-full px-3 py-2 border border-gray-300 rounded text-xs bg-white focus:outline-none"
              />
              <span className="text-[10px] text-gray-400 block mt-0.5">Sem validação inline ou dicas de formato.</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Insira a senha..."
                className="w-full px-3 py-2 border border-gray-300 rounded text-xs bg-white focus:outline-none"
              />
            </div>

            {showAmateurAlert && (
              <div className="p-3 bg-red-100 border border-red-300 text-red-700 rounded text-xs font-mono space-y-1">
                <div className="font-bold flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Erro no Servidor / Validação:</span>
                </div>
                <p>{amateurError}</p>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-slate-700 hover:bg-slate-800 text-white font-bold py-2 rounded text-xs cursor-pointer shadow-sm"
            >
              Enviar Dados
            </button>
          </form>

          <div className="text-[11px] text-slate-500 font-mono leading-relaxed mt-2 border-t border-slate-200 pt-3">
            ⚠️ <strong>Por que falha?</strong> O usuário só sabe que errou ao clicar no botão de enviar. Os erros mostram códigos internos que assustam e geram bloqueio cognitivo.
          </div>
        </div>

        {/* RIGHT COLUMN: PROFESSIONAL FORM */}
        <div className="flex flex-col gap-4 border border-slate-200 rounded-xl p-6 bg-white shadow-md relative overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-md w-fit">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Validação Profissional (Fluida)</span>
          </div>

          {proSubmitted ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4 min-h-[200px] animate-scale-in">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-150">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-800">Acesso Confirmado!</h4>
                <p className="text-xs text-slate-500 max-w-xs">
                  Os dados foram validados localmente sem nenhum atraso e o payload de conexão foi autenticado com sucesso.
                </p>
              </div>
              <Button
                label="Voltar ao formulário"
                variant="secondary"
                size="sm"
                onClick={resetProForm}
              />
            </div>
          ) : (
            <form onSubmit={handleProSubmit} className="space-y-4">
              {/* Email Field with validation states */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Endereço de E-mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (!isEmailDirty) setIsEmailDirty(true);
                  }}
                  onBlur={() => setIsEmailDirty(true)}
                  placeholder="exemplo@dominio.com"
                  className={`w-full px-3.5 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all ${
                    shakeEmail ? 'animate-shake' : ''
                  } ${
                    !isEmailDirty
                      ? 'border-slate-250 focus:border-indigo-500 focus:ring-indigo-200/50'
                      : isEmailValid(email)
                      ? 'border-emerald-500 focus:border-emerald-500 focus:ring-emerald-200/50 bg-emerald-50/10'
                      : 'border-rose-500 focus:border-rose-500 focus:ring-rose-200/50 bg-rose-50/10'
                  }`}
                />
                
                {/* Email Helper Text */}
                {isEmailDirty && !isEmailValid(email) && (
                  <span className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1 animate-slide-up">
                    <AlertCircle className="h-3 w-3" />
                    Insira um formato válido (ex: nome@provedor.com)
                  </span>
                )}
              </div>

              {/* Password Field with validation & strength bars */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-600">Senha de Acesso</label>
                  {password && (
                    <span className={`text-[10px] font-bold uppercase ${passStrength.text}`}>
                      Força: {passStrength.label}
                    </span>
                  )}
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (!isPasswordDirty) setIsPasswordDirty(true);
                  }}
                  onBlur={() => setIsPasswordDirty(true)}
                  placeholder="Mínimo de 6 caracteres..."
                  className={`w-full px-3.5 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all ${
                    shakePassword ? 'animate-shake' : ''
                  } ${
                    !isPasswordDirty
                      ? 'border-slate-250 focus:border-indigo-500 focus:ring-indigo-200/50'
                      : password.length >= 6
                      ? 'border-emerald-500 focus:border-emerald-500 focus:ring-emerald-200/50 bg-emerald-50/10'
                      : 'border-rose-500 focus:border-rose-500 focus:ring-rose-200/50 bg-rose-50/10'
                  }`}
                />

                {/* Password strength visual meter */}
                {password && (
                  <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden transition-all duration-300">
                    <div className={`${passStrength.color} h-1 rounded-full ${passStrength.width} transition-all duration-300`} />
                  </div>
                )}

                {/* Password Helper Text */}
                {isPasswordDirty && password.length < 6 && (
                  <span className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1 animate-slide-up">
                    <AlertCircle className="h-3 w-3" />
                    A senha deve conter pelo menos 6 caracteres
                  </span>
                )}
              </div>

              <Button
                type="submit"
                label="Registrar Conta"
                variant="primary"
                isLoading={isProLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg cursor-pointer"
              >
                <Send className="h-4 w-4 mr-2" />
                Registrar Conta
              </Button>
            </form>
          )}

          <div className="text-[11px] text-slate-500 font-mono leading-relaxed mt-2 border-t border-slate-100 pt-3">
            ✅ <strong>Por que melhora?</strong> A validação inline previne erros antes do clique final. O feedback visual da força da senha ajuda na tomada de decisão sem travar a navegação.
          </div>
        </div>

      </div>
    </div>
  );
};
