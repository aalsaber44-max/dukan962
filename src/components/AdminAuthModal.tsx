import React, { useState } from 'react';
import { signInWithEmailAndPassword, getIdTokenResult, signOut } from 'firebase/auth';
import { X, Lock, KeyRound, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { DukanLogo } from './DukanLogo';
import { auth } from '../firebase';
import { hasAdminRole } from '../utils/adminAuthorization.js';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const getAuthErrorMessage = (error: unknown): string => {
  const code = (error as { code?: string })?.code;
  if (code === 'auth/invalid-credential' || code === 'auth/user-not-found' || code === 'auth/wrong-password') {
    return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
  }
  if (code === 'auth/too-many-requests') return 'محاولات كثيرة. يرجى الانتظار ثم المحاولة مجدداً.';
  if (code === 'auth/network-request-failed') return 'تعذر الاتصال. تحقق من الإنترنت وحاول مجدداً.';
  return 'تعذر تسجيل الدخول حالياً. حاول مجدداً لاحقاً.';
};

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setEmail('');
    setPassword('');
    setError('');
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const token = await getIdTokenResult(credential.user, true);
      if (!hasAdminRole(token.claims)) {
        await signOut(auth);
        setError('هذا الحساب لا يملك صلاحية إدارة المتجر.');
        return;
      }

      setEmail('');
      setPassword('');
      onSuccess();
    } catch (authError) {
      setError(getAuthErrorMessage(authError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md bg-[#141210] rounded-3xl shadow-[0_0_80px_-20px_rgba(212,176,106,0.3)] border border-white/10 overflow-hidden p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="إغلاق"
          className="absolute top-4 left-4 p-2 rounded-full text-[#A39A8B] hover:text-[#F3EEE4] hover:bg-[#26211D] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="flex justify-center mb-3"><DukanLogo variant="light" className="h-10" /></div>
          <div className="w-12 h-12 rounded-2xl bg-[#1C1815] text-[#D4B06A] flex items-center justify-center mx-auto mb-3 border border-white/10 ring-1 ring-[#D4B06A]/20">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-[#F3EEE4] font-serif">لوحة إدارة وتحكم المتجر</h3>
          <p className="text-xs text-[#A39A8B] mt-1">دخول آمن عبر حساب الإدارة المعتمد</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold text-[#F3EEE4] mb-1.5 text-right">البريد الإلكتروني:</label>
            <div className="relative">
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(event) => { setEmail(event.target.value); setError(''); }}
                className="w-full py-2.5 px-4 bg-[#1C1815] border border-white/10 rounded-xl text-sm text-[#F3EEE4] placeholder-[#8A8173] focus:outline-none focus:border-[#D4B06A] transition-colors"
                dir="ltr"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold text-[#F3EEE4] mb-1.5 text-right">كلمة المرور:</label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => { setPassword(event.target.value); setError(''); }}
                className="w-full py-2.5 pr-10 pl-10 bg-[#1C1815] border border-white/10 rounded-xl text-sm font-mono text-[#F3EEE4] placeholder-[#8A8173] focus:outline-none focus:border-[#D4B06A] transition-colors"
              />
              <KeyRound className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8173]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setShowPassword((shown) => !shown)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8173] hover:text-[#F3EEE4] cursor-pointer transition-colors"
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && <p role="alert" className="text-[11px] text-rose-400 font-semibold mt-1.5 text-right bg-rose-500/10 border border-rose-500/30 rounded-lg px-2.5 py-1.5">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 text-xs font-bold text-[#0B0A09] bg-gradient-to-b from-[#E8CC8A] to-[#D4B06A] hover:from-[#E8CC8A] hover:to-[#E8CC8A] rounded-xl shadow-gold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{loading ? 'جارٍ التحقق...' : 'فتح لوحة التحكم'}</span>
          </button>
        </form>

        <p className="text-[10px] text-[#8A8173] mt-4 leading-relaxed flex items-center justify-center gap-1.5">
          <Lock className="w-3 h-3 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          صلاحية الإدارة تُمنح للحساب من جهة موثوقة.
        </p>
      </div>
    </div>
  );
};
